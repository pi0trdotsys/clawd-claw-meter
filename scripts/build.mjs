// Builds dist/: the four files attached to every release, and the unpacked browser extension.
// Node only, no packages: `node scripts/build.mjs`
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const at = (...p) => path.join(root, ...p)

// Content scripts cannot be ES modules, so join a file and everything it imports into one function scope.
export const bundle = entry => {
  const seen = new Set()
  const parts = []
  const add = file => {
    if (seen.has(file)) return
    seen.add(file)
    const source = fs.readFileSync(file, 'utf8')

    for (const [, rel] of source.matchAll(/^import .* from '(\..+)'$/gm)) add(path.resolve(path.dirname(file), rel))
    parts.push(source.replace(/^import .*\n/gm, '').replace(/^export (?=const )/gm, ''))
  }

  add(entry)
  const code = `(() => {\n'use strict'\n${parts.join('\n')}\n})()\n`

  if (/^(import|export)\b/m.test(code)) throw new Error(`${entry}: an import or export this build does not handle`)

  return code
}

// A plain zip with a fixed date, so the same sources always give the same file.
// Each file is [name, data] or [name, data, mode]; the mode keeps a script runnable after unpacking on macOS.
export const zip = files => {
  const locals = []
  const central = []
  let offset = 0

  for (const [name, data, mode = 0o644] of files) {
    const title = Buffer.from(name)
    const packed = zlib.deflateRawSync(data)
    const head = Buffer.alloc(26)

    head.writeUInt16LE(20, 0)
    head.writeUInt16LE(0x0800, 2)
    head.writeUInt16LE(8, 4)
    head.writeUInt16LE(0x21, 8)
    head.writeUInt32LE(zlib.crc32(data), 10)
    head.writeUInt32LE(packed.length, 14)
    head.writeUInt32LE(data.length, 18)
    head.writeUInt16LE(title.length, 22)
    const place = Buffer.alloc(14)

    place.writeUInt32LE(((0o100000 | mode) << 16) >>> 0, 6)
    place.writeUInt32LE(offset, 10)
    locals.push(Buffer.from('PK\x03\x04', 'latin1'), head, title, packed)
    central.push(Buffer.from('PK\x01\x02\x14\x03', 'latin1'), head, place, title)
    offset += 30 + title.length + packed.length
  }
  const directory = Buffer.concat(central)
  const end = Buffer.alloc(22)

  end.write('PK\x05\x06', 'latin1')
  end.writeUInt16LE(files.length, 8)
  end.writeUInt16LE(files.length, 10)
  end.writeUInt32LE(directory.length, 12)
  end.writeUInt32LE(offset, 16)

  return Buffer.concat([...locals, directory, end])
}

export const extensionFiles = () => [
  ...['manifest.json', 'content.css', 'popup.html'].map(f => [f, fs.readFileSync(at('browser', f))]),
  ['content.js', Buffer.from(bundle(at('browser/content.js')))],
  ['popup.js', Buffer.from(bundle(at('browser/popup.js')))],
  ['icon.png', fs.readFileSync(at('icon.png'))],
  ['LICENSE', fs.readFileSync(at('LICENSE'))],
  ...['orange', 'green', 'purple', 'cyan'].flatMap(accent =>
    ['calm', 'working', 'happy', 'worried', 'panic', 'sleep'].map(mood => {
      const file = `crabs/${accent}-${mood}.svg`

      return [file, fs.readFileSync(at('docs', file))]
    })),
]

// Windows needs CRLF in a .cmd file and macOS needs LF in a shell script, whatever the checkout has.
const installer = (name, eol) => Buffer.from(fs.readFileSync(at('installer', name), 'utf8').replace(/\r?\n/g, eol))

export const releaseFiles = () => [
  ['claw-meter-browser.zip', zip(extensionFiles())],
  ['claw-meter-skill.zip', zip([['claw-meter/SKILL.md', fs.readFileSync(at('chat/claw-meter/SKILL.md'))]])],
  ['Install-ClawMeter.cmd', installer('Install-ClawMeter.cmd', '\r\n')],
  ['Install-ClawMeter-macOS.zip', zip([['Install-ClawMeter.command', installer('Install-ClawMeter.command', '\n'), 0o755]])],
]

// The changelog entry of one version, used as the release notes.
export const notesFor = version => {
  const entry = fs.readFileSync(at('CHANGELOG.md'), 'utf8').split(/^## /m).find(part => part.split(/\r?\n/)[0].trim() === version)

  if (entry === undefined) throw new Error(`CHANGELOG.md has no entry for ${version}`)

  return `${entry.slice(entry.indexOf('\n') + 1).trim()}\n`
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const files = extensionFiles()

  fs.rmSync(at('dist/browser'), { recursive: true, force: true })
  for (const [name, data] of files) {
    fs.mkdirSync(path.dirname(at('dist/browser', name)), { recursive: true })
    fs.writeFileSync(at('dist/browser', name), data)
  }
  for (const [name, data] of releaseFiles()) {
    fs.writeFileSync(at('dist', name), data)
    console.log(`dist/${name}`)
  }
  const { version } = JSON.parse(fs.readFileSync(at('.claude-plugin/plugin.json'), 'utf8'))

  fs.writeFileSync(at('dist/notes.md'), notesFor(version))
}
