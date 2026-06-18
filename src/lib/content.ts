/** Static content: affirmations, quotes, coping tools, recovery stages. */

export interface Quote {
  text: string
  author: string
}

export const QUOTES: Quote[] = [
  { text: 'You did not lose them. You found yourself.', author: 'No Contact' },
  { text: 'The pain you feel today is the strength you feel tomorrow.', author: 'Unknown' },
  { text: 'Closure is something you give yourself. It does not require their participation.', author: 'Unknown' },
  { text: 'You can be the most loving, caring person and still walk away. Self-respect is not selfish.', author: 'Unknown' },
  { text: 'Healing is not linear. A bad day is not a relapse.', author: 'Unknown' },
  { text: 'Silence is the most powerful response to someone who keeps hurting you.', author: 'Unknown' },
  { text: 'One day you will tell your story of how you overcame what you went through.', author: 'Unknown' },
  { text: 'No contact is not punishment. It is protection.', author: 'No Contact' },
  { text: 'You are allowed to outgrow people who no longer fit your life.', author: 'Unknown' },
  { text: 'Missing them is normal. Going back is optional.', author: 'No Contact' },
  { text: 'The grass is greener where you water it — and right now, you water you.', author: 'Unknown' },
  { text: 'Every time you do not reach out, you choose your future self.', author: 'No Contact' },
  { text: 'Grief is the price of love. Pay it, do not refund it by going back.', author: 'Unknown' },
  { text: 'Some chapters end so that better ones can begin.', author: 'Unknown' },
  { text: 'You will look back and be grateful for the closed door.', author: 'Unknown' },
  { text: 'Be patient with yourself. Nothing in nature blooms all year.', author: 'Unknown' },
  { text: 'They are a chapter, not your whole story.', author: 'No Contact' },
  { text: 'The right person will never make you fight for the bare minimum.', author: 'Unknown' },
]

export const AFFIRMATIONS: string[] = [
  'I am worthy of a love that does not hurt.',
  'I release what is no longer mine to carry.',
  'My peace is more important than their explanation.',
  'I am becoming someone I am proud of.',
  'I do not need closure from them to move forward.',
  'Every quiet day makes me stronger.',
  'I choose my future over my past.',
  'I am healing at exactly the right pace.',
  'I deserve relationships that feel safe.',
  'I am the calm I was looking for in them.',
  'Letting go is an act of self-love.',
  'I trust myself to keep going.',
]

/** quick distractions on the panic screen */
export const DISTRACTIONS: { emoji: string; label: string; detail: string }[] = [
  { emoji: '🚶', label: 'Walk it off', detail: 'Put on shoes, walk for 10 minutes. Movement metabolizes the urge.' },
  { emoji: '🚿', label: 'Cold water', detail: 'Splash cold water on your face or take a cold shower. It resets your nervous system.' },
  { emoji: '📞', label: 'Call a friend', detail: 'Text or call someone who is on your side. Say it out loud.' },
  { emoji: '✍️', label: 'Write it down', detail: 'Write the message you want to send — then do not send it. Save it here instead.' },
  { emoji: '🎧', label: 'Loud music', detail: 'Put on the song that makes you feel powerful. Move your body.' },
  { emoji: '🧹', label: 'Clean a space', detail: 'Tidy one small area. Control your environment, control the moment.' },
]

/** what to read in a panic moment */
export const PANIC_REMINDERS: string[] = [
  'This urge will peak and pass in about 20 minutes. You only have to outlast it.',
  'If you text them, you reset everything you have built — and you already know how the reply feels.',
  'You are not missing them. You are missing the version of them that does not exist.',
  'Future you is begging present you to put the phone down. Listen to them.',
  'Nothing has changed since the day you decided to leave. The reasons are still true.',
]

export interface Stage {
  key: string
  range: string
  title: string
  emoji: string
  body: string
  minDay: number
}

/** The emotional recovery arc, mapped roughly to time. */
export const STAGES: Stage[] = [
  {
    key: 'shock', range: 'Day 0–3', title: 'Shock & Withdrawal', emoji: '🌑', minDay: 0,
    body: 'Your brain is in literal withdrawal. Cravings are chemical, not signs you should go back. Be gentle and just survive the day.',
  },
  {
    key: 'grief', range: 'Day 4–14', title: 'The Grief', emoji: '🌫️', minDay: 4,
    body: 'The numbness fades and the sadness lands. This is the work. Feel it, name it, journal it. You are processing, not failing.',
  },
  {
    key: 'anger', range: 'Day 15–30', title: 'Clarity & Anger', emoji: '⚡', minDay: 15,
    body: 'You start to see things clearly. Anger is healthy here — it is your self-respect coming back online. Use it as fuel.',
  },
  {
    key: 'rebuild', range: 'Day 31–90', title: 'Rebuilding', emoji: '🛠️', minDay: 31,
    body: 'You reinvest in yourself — habits, friends, goals. The urges get quieter. You are becoming the person you want to be.',
  },
  {
    key: 'free', range: 'Day 90+', title: 'Freedom', emoji: '🦋', minDay: 90,
    body: 'They cross your mind less and less. You feel like yourself again — calmer, wiser, free. This is who you were healing toward.',
  },
]

export function stageForDay(totalDays: number): Stage {
  let current = STAGES[0]
  for (const s of STAGES) {
    if (totalDays >= s.minDay) current = s
  }
  return current
}

/** deterministic daily pick so the affirmation/quote is stable per day */
export function dailyIndex(arrLength: number, daySeed: number): number {
  return ((daySeed % arrLength) + arrLength) % arrLength
}

export const REASON_SUGGESTIONS: string[] = [
  'They did not respect my boundaries',
  'I felt anxious more than I felt loved',
  'The relationship was one-sided',
  'There was dishonesty',
  'I lost myself in it',
  'We wanted different things',
  'I deserve better',
  'It hurt my mental health',
]

export const TRIGGER_OPTIONS: string[] = [
  'Saw a photo', 'A song', 'A place', 'Loneliness', 'Late night', 'Stress',
  'Saw them online', 'A memory', 'Boredom', 'Good news to share', 'Alcohol', 'A notification',
]
