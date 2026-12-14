// The manifests must parse, agree with each other, and match the code and the changelog.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8')
const json = rel => JSON.parse(read(rel))

test('plugin.json and hooks.json parse', () => {
  const plugin = json('.claude-plugin/plugin.json')

  assert.equal(plugin.name, 'clawd-claw-meter')
  assert.match(plugin.version, /^\d+\.\d+\.\d+$/)
  assert.deepEqual(json('hooks/hooks.json').modules, ['./register.tsx'])
})

test('marketplace.json lists the plugin', () => {
  const market = json('.claude-plugin/marketplace.json')

  assert.ok(market.plugins.some(p => p.name === 'clawd-claw-meter'))
})

test('the newest changelog entry matches the plugin version', () => {
  const version = json('.claude-plugin/plugin.json').version
  const top = read('CHANGELOG.md').match(/^## (\d+\.\d+\.\d+)/m)

  assert.equal(top?.[1], version)
})

test('every colour option has a palette in register.tsx', () => {
  const options = json('.claude-plugin/plugin.json').userConfig.accent.options
  const code = read('hooks/register.tsx')

  for (const name of options) {
    assert.match(code, new RegExp(`\\b${name}: \\{\\s*label: 'Pixel`), `no palette for ${name}`)
  }
})

test('the language and break options match the code', () => {
  const config = json('.claude-plugin/plugin.json').userConfig

  assert.deepEqual(config.language.options, ['auto', 'en', 'pl'])
  assert.deepEqual(config.breakEvery.options, ['off', '30', '45', '60', '90'])
})

test('no attribution marks creep in', () => {
  const walk = dir => fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap(e => {
    if (e.name === '.git' || e.name === 'node_modules') return []
    const rel = path.join(dir, e.name)

    return e.isDirectory() ? walk(rel) : [rel]
  })

  for (const rel of walk('.').filter(f => /\.(md|json|js|tsx|ts|html|yml|svg)$/.test(f))) {
    // This very file mentions the words, so skip it.
    if (rel.endsWith('manifest.test.mjs')) continue
    assert.doesNotMatch(read(rel), /Co-Authored-By|Generated with \[?Claude Code/i, rel)
  }
})
