import puppeteer from 'puppeteer-core'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const BASE = process.env.BASE || 'http://localhost:4174'

const routes = [
  { name: 'welcome', hash: '#/', reset: true },
  { name: 'home', hash: '#/home', seed: true },
  { name: 'panic', hash: '#/panic', seed: true },
  { name: 'journal', hash: '#/journal', seed: true },
  { name: 'progress', hash: '#/progress', seed: true },
  { name: 'milestones', hash: '#/milestones', seed: true },
  { name: 'affirmations', hash: '#/affirmations', seed: true },
  { name: 'settings', hash: '#/settings', seed: true },
]

// seed an onboarded state with some history so screens are populated
const now = Date.now()
const DAY = 86400000
const seedState = {
  onboarded: true,
  userName: 'Alex',
  exName: 'Jordan',
  startDate: now - (8 * DAY + 5 * 3600000 + 12 * 60000),
  goalDays: 30,
  reasons: ['I deserve better', 'It hurt my mental health', 'The relationship was one-sided'],
  journal: [
    { id: 'a', date: now - 1 * DAY, mood: 4, text: 'Felt lighter today. Went for a run and did not think about them once until the evening.', triggers: ['Late night'] },
    { id: 'b', date: now - 2 * DAY, mood: 2, text: 'Hard day. Saw an old photo.', triggers: ['Saw a photo', 'Loneliness'] },
    { id: 'c', date: now - 3 * DAY, mood: 3, text: 'Okay. Just okay.', triggers: [] },
    { id: 'd', date: now - 5 * DAY, mood: 5, text: 'Best day in a while!', triggers: [] },
    { id: 'e', date: now - 7 * DAY, mood: 1, text: 'Rough start.', triggers: ['Stress'] },
  ],
  relapses: [{ id: 'r', date: now - 9 * DAY, note: 'Texted at 2am', lostMs: 3 * DAY }],
  cravings: [
    { id: 'c1', date: now - 1 * DAY, resisted: true },
    { id: 'c2', date: now - 2 * DAY, resisted: true },
    { id: 'c3', date: now - 4 * DAY, resisted: true },
  ],
  longestStreakMs: 12 * DAY,
  settings: { notifications: true, haptics: true, dailyReminderHour: 20 },
  lastCheckIn: now - 1 * DAY,
  createdAt: now - 9 * DAY,
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--hide-scrollbars'],
})

const page = await browser.newPage()
await page.setViewport({ width: 402, height: 874, deviceScaleFactor: 2, isMobile: true })

let worstOverflow = 0
for (const r of routes) {
  // ensure the origin is available, then seed storage + hash and RELOAD so
  // the app boots fresh with the seeded state on the requested route.
  await page.goto(BASE, { waitUntil: 'domcontentloaded' })
  await page.evaluate(
    (s, seed, hash) => {
      if (seed) localStorage.setItem('nocontact.state.v1', JSON.stringify(s))
      else localStorage.removeItem('nocontact.state.v1')
      window.location.hash = hash
    },
    seedState,
    r.seed,
    r.hash,
  )
  await page.reload({ waitUntil: 'networkidle0' })
  await new Promise((res) => setTimeout(res, 800))

  // measure horizontal overflow
  const info = await page.evaluate(() => {
    const docW = document.documentElement.clientWidth
    let worst = null
    let maxRight = 0
    document.querySelectorAll('*').forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.right > maxRight) {
        maxRight = rect.right
        worst = el.className && typeof el.className === 'string' ? el.className : el.tagName
      }
    })
    return { docW, maxRight: Math.round(maxRight), worst }
  })
  const overflow = info.maxRight - info.docW
  if (overflow > worstOverflow) worstOverflow = overflow
  console.log(
    `${r.name.padEnd(13)} viewport=${info.docW} maxRight=${info.maxRight} overflow=${overflow}px  widest="${String(info.worst).slice(0, 40)}"`,
  )

  await page.screenshot({ path: `shots/${r.name}.png` })
}

console.log('\nWorst overflow across screens:', worstOverflow, 'px')
await browser.close()
