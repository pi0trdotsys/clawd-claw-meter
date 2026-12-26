// The terminal crab: every mood draws at the same size, and the gauges agree with the warnings.
import test from 'node:test'
import assert from 'node:assert/strict'
import { LANGS } from '../hooks/messages.js'
import { bar, crabFace, crabLines, gauges, pixelsFor, terminalMode, TERMINAL_MODES } from '../hooks/terminal.js'

const colors = { X: '#d97757', S: '#a8492e', E: '#14100c' }
const moods = Object.keys(LANGS.en.ui.moods)
const labels = LANGS.en.ui.gauges

test('every mood draws four lines of eleven cells', () => {
  for (const mood of [...moods, 'unknown']) {
    const lines = crabLines(mood, colors)

    assert.equal(lines.length, 4, mood)
    for (const line of lines) assert.equal(line.map(r => r.text).join('').length, 11, mood)
    assert.ok(crabFace(mood).length <= 10, mood)
  }
})

test('the crab closes its eyes to sleep', () => {
  assert.ok(pixelsFor('calm').join('').includes('E'))
  assert.ok(!pixelsFor('sleep').join('').includes('E'))
})

test('bars stay within their width', () => {
  for (const pct of [-5, 0, 42, 100, 140]) {
    const b = bar(pct, 8)

    assert.equal(b.full.length + b.rest.length, 8, String(pct))
  }
})

test('gauges skip missing figures and use the warning thresholds', () => {
  assert.deepEqual(gauges(null, labels), [])
  assert.deepEqual(
    gauges({ ctx: 70, five: 74, seven: null }, labels).map(g => [g.id, g.level]),
    [['ctx', 'warn'], ['five', 'ok']],
  )
  assert.deepEqual(gauges({ ctx: 85, five: 90, seven: 0 }, labels).map(g => g.level), ['high', 'high', 'ok'])
})

test('a small window gets the one-line crab', () => {
  assert.deepEqual(TERMINAL_MODES, ['full', 'compact', 'off'])
  assert.equal(terminalMode(undefined, 100, 20), 'full')
  assert.equal(terminalMode('full', 50, 20), 'compact')
  assert.equal(terminalMode('full', 100, 4), 'compact')
  assert.equal(terminalMode('off', 50, 4), 'off')
})
