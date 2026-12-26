// The browser extension: its rules, its texts and the files the build puts together.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import { WEB } from '../browser/web-messages.js'
import { WEB_DEFAULTS, currentRates, parseUsage, pickOrg, webLang, webMood } from '../browser/web-logic.js'
import { extensionFiles, zip } from '../scripts/build-browser.mjs'

const json = rel => JSON.parse(fs.readFileSync(new URL(`../${rel}`, import.meta.url), 'utf8'))

test('usage is read, rounded, and never guessed', () => {
  assert.deepEqual(parseUsage({ five_hour: { utilization: 41.6, resets_at: '2026-01-01T10:00:00Z' }, seven_day: null }), [
    { kind: 'five_hour', percentUsed: 42, resetsAt: '2026-01-01T10:00:00Z' },
  ])
  assert.deepEqual(parseUsage({ seven_day: { utilization: 7, resets_at: 'soon' } }), [{ kind: 'seven_day', percentUsed: 7, resetsAt: undefined }])
  for (const odd of [null, undefined, [], 'x', { five_hour: { utilization: '40' } }]) assert.deepEqual(parseUsage(odd), [])
})

test('a limit that has reset is dropped', () => {
  const rates = parseUsage({ five_hour: { utilization: 95, resets_at: '2026-01-01T10:00:00Z' } })

  assert.equal(currentRates(rates, Date.parse('2026-01-01T09:00:00Z')).length, 1)
  assert.equal(currentRates(rates, Date.parse('2026-01-01T11:00:00Z')).length, 0)
})

test('the organisation is the active one, else one with chat', () => {
  const orgs = [{ uuid: 'a', capabilities: ['api'] }, { uuid: 'b', capabilities: ['chat'] }]

  assert.equal(pickOrg(orgs, 'a'), 'a')
  assert.equal(pickOrg(orgs, 'gone'), 'b')
  assert.equal(pickOrg([], 'a'), undefined)
  assert.equal(pickOrg({ error: true }, 'a'), undefined)
})

test('mood and language', () => {
  assert.equal(webMood([]), 'calm')
  assert.equal(webMood([{ percentUsed: 75 }]), 'worried')
  assert.equal(webMood([{ percentUsed: 10 }, { percentUsed: 90 }]), 'panic')
  assert.equal(webLang('auto', 'pl-PL'), 'pl')
  assert.equal(webLang('auto', undefined), 'en')
  assert.equal(webLang('en', 'pl'), 'en')
})

test('both languages say the same number of things, briefly', () => {
  assert.deepEqual(Object.keys(WEB.pl), Object.keys(WEB.en))
  assert.equal(WEB.pl.tips.length, WEB.en.tips.length)
  for (const { tips, noLimits, longChat, today } of Object.values(WEB)) {
    assert.equal(new Set(tips).size, tips.length)
    for (const line of [...tips, noLimits, longChat(30), today(1)]) assert.ok(line.length > 0 && line.length <= 140, line)
  }
})

test('the manifest matches the plugin and names only files that ship', () => {
  const manifest = json('browser/manifest.json')
  const files = new Map(extensionFiles())

  assert.equal(manifest.version, json('.claude-plugin/plugin.json').version)
  assert.deepEqual(manifest.permissions, ['storage'])
  for (const f of [...manifest.content_scripts[0].js, ...manifest.content_scripts[0].css, manifest.action.default_popup, ...Object.values(manifest.icons)]) {
    assert.ok(files.has(f), f)
  }
})

test('the joined scripts parse, and the settings page has every setting', () => {
  const files = new Map(extensionFiles())

  for (const f of ['content.js', 'popup.js']) assert.doesNotThrow(() => new vm.Script(files.get(f).toString()), f)
  for (const key of Object.keys(WEB_DEFAULTS)) assert.match(files.get('popup.html').toString(), new RegExp(`id="${key}"`))
})

test('the zip is well formed', () => {
  const z = zip([['a/b.txt', Buffer.from('hello')]])

  assert.equal(z.readUInt32LE(0), 0x04034b50)
  assert.equal(z.readUInt32LE(z.length - 22), 0x06054b50)
  assert.equal(z.readUInt32LE(z.readUInt32LE(z.length - 6)), 0x02014b50)
})
