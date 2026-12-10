// The small rules behind the crab: work-type detection, the day history, and the break setting.
import test from 'node:test'
import assert from 'node:assert/strict'
import { ACHIEVEMENTS, archiveDay, averages, breakMs, classifyWork, dayKey, earned, HISTORY_DAYS, streakDays } from '../hooks/logic.js'

test('classifyWork needs a few calls before it guesses', () => {
  assert.equal(classifyWork(['edit', 'edit', 'edit']), undefined)
})

test('classifyWork recognises each kind of work', () => {
  assert.equal(classifyWork(['test', 'error', 'edit', 'error']), 'debug')
  assert.equal(classifyWork(['test', 'test', 'test', 'other']), 'testing')
  assert.equal(classifyWork(['git', 'git', 'git', 'other']), 'git')
  assert.equal(classifyWork(['web', 'web', 'web', 'read']), 'research')
  assert.equal(classifyWork(['edit', 'edit', 'edit', 'edit']), 'refactor')
  assert.equal(classifyWork(['read', 'read', 'read', 'read', 'read', 'other']), 'explore')
})

test('classifyWork prefers debugging when errors repeat', () => {
  assert.equal(classifyWork(['edit', 'edit', 'edit', 'edit', 'error', 'error']), 'debug')
})

test('classifyWork stays quiet on mixed work', () => {
  assert.equal(classifyWork(['read', 'edit', 'other', 'read', 'other']), undefined)
})

test('dayKey formats a local date', () => {
  assert.equal(dayKey(new Date(2026, 0, 5, 23, 59)), '2026-01-05')
  assert.equal(dayKey(new Date(2026, 11, 31, 0, 1)), '2026-12-31')
})

test('archiveDay skips empty days and keeps one entry per date', () => {
  assert.deepEqual(archiveDay([], { date: '2026-01-01', turns: 0, usd: 0 }), [])
  const once = archiveDay([], { date: '2026-01-01', turns: 4, usd: 1 })
  const twice = archiveDay(once, { date: '2026-01-01', turns: 9, usd: 2 })

  assert.deepEqual(twice, [{ date: '2026-01-01', turns: 9, usd: 2 }])
})

test('archiveDay keeps only the newest days, in order', () => {
  let past = []

  for (let d = 1; d <= 10; d += 1) {
    past = archiveDay(past, { date: `2026-02-${String(d).padStart(2, '0')}`, turns: d, usd: d })
  }
  assert.equal(past.length, HISTORY_DAYS)
  assert.equal(past[0].date, '2026-02-04')
  assert.equal(past.at(-1).date, '2026-02-10')
})

test('averages', () => {
  assert.equal(averages([]), undefined)
  assert.deepEqual(averages([{ date: 'a', turns: 10, usd: 1 }, { date: 'b', turns: 20, usd: 3 }]), { days: 2, turns: 15, usd: 2 })
})

test('breakMs reads the setting', () => {
  assert.equal(breakMs('off'), 0)
  assert.equal(breakMs('30'), 30 * 60 * 1000)
  assert.equal(breakMs('90'), 90 * 60 * 1000)
  assert.equal(breakMs(undefined), 45 * 60 * 1000)
  assert.equal(breakMs('banana'), 45 * 60 * 1000)
})

const calm = { turnsToday: 1, streak: 1, hour: 14, green: false, commit: false, recovered: false, compacted: false }

test('earned: nothing happens on an ordinary reply', () => {
  assert.deepEqual(earned(calm, new Set()), [])
})

test('earned: each trigger unlocks its achievement', () => {
  assert.deepEqual(earned({ ...calm, green: true }, new Set()), ['green'])
  assert.deepEqual(earned({ ...calm, recovered: true }, new Set()), ['fixer'])
  assert.deepEqual(earned({ ...calm, commit: true }, new Set()), ['commit'])
  assert.deepEqual(earned({ ...calm, compacted: true }, new Set()), ['compact'])
  assert.deepEqual(earned({ ...calm, hour: 2 }, new Set()), ['night'])
  assert.deepEqual(earned({ ...calm, hour: 6 }, new Set()), ['early'])
  assert.deepEqual(earned({ ...calm, hour: 4 }, new Set()), [])
  assert.deepEqual(earned({ ...calm, turnsToday: 25 }, new Set()), ['busy'])
  assert.deepEqual(earned({ ...calm, turnsToday: 100 }, new Set()), ['busy', 'hundred'])
  assert.deepEqual(earned({ ...calm, streak: 7 }, new Set()), ['streak3', 'streak7'])
})

test('earned: an unlocked achievement is not granted twice', () => {
  assert.deepEqual(earned({ ...calm, green: true }, new Set(['green'])), [])
})

test('every achievement can be earned', () => {
  const all = { turnsToday: 100, streak: 7, hour: 2, green: true, commit: true, recovered: true, compacted: true }
  const night = earned(all, new Set())
  const early = earned({ ...all, hour: 6 }, new Set())

  assert.deepEqual([...new Set([...night, ...early])].sort(), [...ACHIEVEMENTS].sort())
})

test('streakDays counts consecutive active days', () => {
  const past = [
    { date: '2026-03-08', turns: 5, usd: 1 },
    { date: '2026-03-09', turns: 5, usd: 1 },
    { date: '2026-03-10', turns: 5, usd: 1 },
  ]

  assert.equal(streakDays(past, { date: '2026-03-11', turns: 2 }), 4)
  assert.equal(streakDays(past, { date: '2026-03-11', turns: 0 }), 3)
  assert.equal(streakDays(past, { date: '2026-03-13', turns: 1 }), 1)
  assert.equal(streakDays([], { date: '2026-03-11', turns: 0 }), 0)
})

test('streakDays crosses month and year ends', () => {
  const past = [{ date: '2025-12-31', turns: 3, usd: 0 }, { date: '2025-12-30', turns: 3, usd: 0 }]

  assert.equal(streakDays(past, { date: '2026-01-01', turns: 1 }), 3)
})
