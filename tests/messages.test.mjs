// Keeps the English and Polish libraries in step and catches careless edits.
import test from 'node:test'
import assert from 'node:assert/strict'
import { LANGS } from '../hooks/messages.js'
import { ACHIEVEMENTS } from '../hooks/logic.js'

const { en, pl } = LANGS

// Shape of the English object is the reference.
const shape = (value, path = '') => {
  if (Array.isArray(value)) return [`${path}[]`]
  if (typeof value === 'function') return [`${path}()`]
  if (value !== null && typeof value === 'object') {
    return Object.keys(value).sort().flatMap(k => shape(value[k], path === '' ? k : `${path}.${k}`))
  }

  return [path]
}

const arrays = (value, path = '') => {
  if (Array.isArray(value)) return [[path, value]]
  if (value !== null && typeof value === 'object') {
    return Object.keys(value).flatMap(k => arrays(value[k], path === '' ? k : `${path}.${k}`))
  }

  return []
}

test('English and Polish have the same keys', () => {
  assert.deepEqual(shape(pl), shape(en))
})

test('every list has the same length in both languages', () => {
  const polish = new Map(arrays(pl))

  for (const [path, list] of arrays(en)) {
    assert.equal(polish.get(path)?.length, list.length, `list "${path}" differs in length`)
  }
})

test('lines are non-empty, trimmed strings', () => {
  for (const [name, lang] of Object.entries(LANGS)) {
    for (const [path, list] of arrays(lang)) {
      for (const line of list) {
        assert.equal(typeof line, 'string', `${name}.${path}`)
        assert.ok(line.length > 0, `${name}.${path} has an empty line`)
        assert.equal(line, line.trim(), `${name}.${path}: "${line}" has stray whitespace`)
      }
    }
  }
})

test('no line is repeated within a list', () => {
  for (const [name, lang] of Object.entries(LANGS)) {
    for (const [path, list] of arrays(lang)) {
      assert.equal(new Set(list).size, list.length, `${name}.${path} has a duplicate line`)
    }
  }
})

test('bubble lines stay short enough for the bubble', () => {
  for (const [name, lang] of Object.entries(LANGS)) {
    for (const [path, list] of arrays(lang)) {
      if (path.startsWith('ui.')) continue
      for (const line of list) {
        assert.ok(line.length <= 140, `${name}.${path}: "${line}" is ${line.length} characters`)
      }
    }
  }
})

test('formatters return text', () => {
  for (const [name, lang] of Object.entries(LANGS)) {
    const f = lang.fmt

    assert.match(f.ctxLine(42, 84, 200), /42/, name)
    assert.match(f.costLine(1.5), /1\.50/, name)
    assert.match(f.dayLine(3, 1, 0.5), /0\.50/, name)
    assert.match(f.weekLine(3, 10, 2), /2\.00/, name)
    assert.equal(typeof f.resetIn(30), 'string', name)
  }
})

test('every achievement has a name and a hint in both languages', () => {
  for (const [name, lang] of Object.entries(LANGS)) {
    assert.deepEqual(Object.keys(lang.achievements).sort(), [...ACHIEVEMENTS].sort(), name)
    for (const id of ACHIEVEMENTS) {
      const { name: title, desc } = lang.achievements[id]

      assert.ok(title.length > 0 && title.length <= 40, `${name}.${id} name`)
      assert.ok(desc.length > 0 && desc.length <= 80, `${name}.${id} desc`)
    }
    assert.match(lang.fmt.achUnlocked('X'), /X/, name)
    assert.match(lang.fmt.achCount(3, 10), /3/, name)
    assert.match(lang.fmt.achHint('Y'), /Y/, name)
  }
})

test('no line appears in two different lists of the same language', () => {
  for (const [name, lang] of Object.entries(LANGS)) {
    const seen = new Map()

    for (const [path, list] of arrays(lang)) {
      for (const line of list) {
        assert.ok(!seen.has(line), `${name}: "${line}" is in both ${seen.get(line)} and ${path}`)
        seen.set(line, path)
      }
    }
  }
})
