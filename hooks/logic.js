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

// ---------- achievements ----------

export const ACHIEVEMENTS = ['green', 'fixer', 'commit', 'busy', 'hundred', 'streak3', 'streak7', 'night', 'early', 'compact']

// Consecutive days with at least one reply, counting back from today. An idle today does not break
// a streak that ran up to yesterday.
export const streakDays = (past, day) => {
  const active = new Set(past.filter(p => p.turns > 0).map(p => p.date))
  const [y, m, d] = day.date.split('-').map(Number)
  const cursor = new Date(y, m - 1, d)
  let streak = 0

  if (day.turns > 0) streak += 1
  for (;;) {
    cursor.setDate(cursor.getDate() - 1)
    if (!active.has(dayKey(cursor))) break
    streak += 1
  }

  return streak
}

// Which achievements this moment earns that are not unlocked yet. `ctx` carries:
// turnsToday, streak, hour (0-23), green, commit, recovered, compacted (all booleans except the numbers).
export const earned = (ctx, unlocked) => {
  const rules = {
    green: ctx.green,
    fixer: ctx.recovered,
    commit: ctx.commit,
    busy: ctx.turnsToday >= 25,
    hundred: ctx.turnsToday >= 100,
    streak3: ctx.streak >= 3,
    streak7: ctx.streak >= 7,
    night: ctx.hour >= 0 && ctx.hour < 4,
    early: ctx.hour >= 5 && ctx.hour < 7,
    compact: ctx.compacted,
  }

  return ACHIEVEMENTS.filter(id => rules[id] === true && !unlocked.has(id))
}
