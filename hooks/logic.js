// logic.js: the small pure rules behind the crab, kept apart from the UI so they can be tested.

// Local calendar day as YYYY-MM-DD.
export const dayKey = (d = new Date()) => {
  const two = v => String(v).padStart(2, '0')

  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`
}

// What kind of work the last tool calls look like. `recent` holds kinds such as
// 'edit', 'read', 'web', 'git', 'test', 'error', 'other'; undefined means "no clear kind".
export const classifyWork = recent => {
  if (recent.length < 4) return undefined
  const count = kind => recent.filter(k => k === kind).length

  if (count('error') >= 2) return 'debug'
  if (count('test') >= 3) return 'testing'
  if (count('git') >= 3) return 'git'
  if (count('web') >= 3) return 'research'
  if (count('edit') >= 4) return 'refactor'
  if (count('read') >= 5 && count('edit') <= 1) return 'explore'

  return undefined
}

export const HISTORY_DAYS = 7

// Adds a finished day to the history: skips empty days, replaces the same date, keeps the newest seven.
export const archiveDay = (past, day) => {
  if (day.turns <= 0) return past
  const kept = past.filter(p => p.date !== day.date)
  kept.push({ date: day.date, turns: day.turns, usd: day.usd })
  kept.sort((a, b) => (a.date < b.date ? -1 : 1))

  return kept.slice(-HISTORY_DAYS)
}

// Average replies and cost per day over the history, or undefined when there is none.
export const averages = past => {
  if (past.length === 0) return undefined
  const turns = past.reduce((sum, p) => sum + p.turns, 0) / past.length
  const usd = past.reduce((sum, p) => sum + p.usd, 0) / past.length

  return { days: past.length, turns: Math.round(turns), usd }
}

export const BREAK_CHOICES = ['off', '30', '45', '60', '90']

// The break interval setting as milliseconds; 0 means no reminders. Anything unknown means 45 minutes.
export const breakMs = value => {
  const v = String(value ?? '45')

  if (v === 'off') return 0

  return (BREAK_CHOICES.includes(v) ? Number(v) : 45) * 60 * 1000
}
