// The files attached to a release: all there, runnable, and pointing at the right plugin.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { notesFor, releaseFiles } from '../scripts/build.mjs'

const read = rel => fs.readFileSync(new URL(`../${rel}`, import.meta.url), 'utf8')
const { name, version } = JSON.parse(read('.claude-plugin/plugin.json'))
const files = new Map(releaseFiles())

test('every download link in the docs has a file, and the workflow uploads each one', () => {
  const linked = ['README.md', 'README.pl.md', 'installer/README.md', 'docs/index.html']
    .flatMap(f => [...read(f).matchAll(/releases\/latest\/download\/([\w.-]+)/g)].map(m => m[1]))

  assert.deepEqual([...new Set(linked)].sort(), [...files.keys()].sort())
  for (const f of files.keys()) assert.ok(read('.github/workflows/release.yml').includes(`dist/${f}`), f)
})

test('both installers install this plugin', () => {
  assert.ok(read('installer/Install-ClawMeter.cmd').includes(`$Plugin = '${name}'`))
  assert.ok(read('installer/Install-ClawMeter.command').includes(`PLUGIN="${name}"`))
})

test('the Windows installer has only CRLF line ends', () => {
  assert.doesNotMatch(files.get('Install-ClawMeter.cmd').toString('utf8'), /(?<!\r)\n/)
})

test('the macOS installer stays runnable after unpacking', () => {
  const z = files.get('Install-ClawMeter-macOS.zip')
  const entry = z.readUInt32LE(z.length - 6)

  assert.equal(z[entry + 5], 3, 'made on Unix')
  assert.equal(z.readUInt32LE(entry + 38) >>> 16, 0o100755)
})

test('release notes come from the changelog', () => {
  assert.ok(notesFor(version).startsWith('- '))
  assert.ok(!notesFor(version).includes('\n## '))
  assert.throws(() => notesFor('99.0.0'))
})
