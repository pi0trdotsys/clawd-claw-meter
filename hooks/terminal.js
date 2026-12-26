// terminal.js: how the crab looks in a terminal, where there is no SVG. Pure functions, tested without Claude.

const BODY = [
  'XXXXXXXXXXX',
  '.XXXXXXXXX.',
  '.XEXXXXXEX.',
  '.XXXXXXXXX.',
  '..SSSSSSS..',
  '.S.S...S.S.',
]

// The two claw rows above the body, by pose.
const CLAWS = {
  up: ['XX.......XX', 'XX.......XX'],
  wave: ['XX.........', 'XX.......XX'],
  half: ['...........', 'XX.......XX'],
  down: ['...........', '...........'],
}

const POSE = {
  calm: 'half', working: 'wave', reading: 'half', git: 'wave', testing: 'wave',
  happy: 'up', panic: 'up', worried: 'down', error: 'down', sleep: 'down',
}

export const pixelsFor = mood => {
  const rows = [...CLAWS[POSE[mood] ?? 'half'], ...BODY]

  return mood === 'sleep' ? rows.map(r => r.replaceAll('E', 'S')) : rows
}

// Two pixel rows fit in one line of text with half blocks. Returns four lines, each a list of runs
// { text, color?, backgroundColor? }; empty pixels stay transparent.
export const crabLines = (mood, colors) => {
  const px = pixelsFor(mood)
  const lines = []

  for (let y = 0; y < px.length; y += 2) {
    const runs = []

    for (let x = 0; x < px[y].length; x += 1) {
      const top = colors[px[y][x]]
      const low = colors[px[y + 1][x]]
      let cell = { text: ' ' }

      if (top !== undefined && low !== undefined) cell = top === low ? { text: '█', color: top } : { text: '▀', color: top, backgroundColor: low }
      else if (top !== undefined) cell = { text: '▀', color: top }
      else if (low !== undefined) cell = { text: '▄', color: low }

      const last = runs[runs.length - 1]

      if (last !== undefined && last.color === cell.color && last.backgroundColor === cell.backgroundColor) last.text += cell.text
      else runs.push(cell)
    }
    lines.push(runs)
  }

  return lines
}

const FACES = {
  calm: '(\\/)°°(\\/)', working: '(\\/)°°(|)', reading: '(\\/)oo(\\/)', git: '(\\/)°°(|)', testing: '(\\/)°°(|)',
  happy: '(\\/)^^(\\/)', worried: '(\\/)..(\\/)', panic: '(\\/)OO(\\/)', error: '(\\/)xx(\\/)', sleep: '(\\/)--(\\/)',
}

// A one-line crab for small windows.
export const crabFace = mood => FACES[mood] ?? FACES.calm

export const bar = (pct, cells = 8) => {
  const full = Math.max(0, Math.min(cells, Math.round((pct / 100) * cells)))

  return { full: '█'.repeat(full), rest: '░'.repeat(cells - full) }
}

const level = (pct, warn, high) => (pct >= high ? 'high' : pct >= warn ? 'warn' : 'ok')

// The gauges to draw, using the same thresholds as the warnings. Figures nobody reported are left out.
export const gauges = (meter, labels) =>
  [
    ['ctx', meter?.ctx, 70, 85],
    ['five', meter?.five, 75, 90],
    ['seven', meter?.seven, 75, 90],
  ]
    .filter(([, pct]) => typeof pct === 'number')
    .map(([id, pct, warn, high]) => ({ id, label: labels[id], pct: Math.round(pct), level: level(pct, warn, high) }))

export const TERMINAL_MODES = ['full', 'compact', 'off']

// The setting, narrowed by the room there is: a small window always gets the one-line crab.
export const terminalMode = (setting, columns, rows) => {
  const mode = TERMINAL_MODES.includes(setting) ? setting : 'full'

  return mode === 'full' && (columns < 64 || rows < 7) ? 'compact' : mode
}
