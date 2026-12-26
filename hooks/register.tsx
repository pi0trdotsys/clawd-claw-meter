import { atom, read, update } from 'claude-code'
import type { Register, SessionRateLimit, ThemeSetArgs, TurnUsage } from 'claude-code'

import { makeColors } from './make-colors.js'
import { LANGS } from './messages.js'
import type { Lang } from './messages.js'
import { ACHIEVEMENTS, archiveDay, averages, breakMs, classifyWork, dayKey, earned, streakDays } from './logic.js'
import type { PastDay } from './logic.js'
import { bar, crabFace, crabLines, gauges, terminalMode } from './terminal.js'
import type { Gauge } from './terminal.js'

// Phosphor colours on a dark tinted background, with a little pixel crab that talks.
type AccentName = 'orange' | 'green' | 'purple' | 'cyan'

type Pal = {
  label: string
  accent: string
  body: string
  shade: string
  light: string
  back: string
  s0: string
  s1: string
  s2: string
  s3: string
  t1: string
  t2: string
  t3: string
}

const PALS: Record<AccentName, Pal> = {
  orange: {
    label: 'Pixel Orange', accent: '#ff8a2b', body: '#d97757', shade: '#a8492e', light: '#ffb066', back: '#0b0805',
    s0: '#14100c', s1: '#1c1611', s2: '#251d16', s3: '#2e241b', t1: '#fbe9d6', t2: '#d9bfa5', t3: '#b09879',
  },
  green: {
    label: 'Pixel Green', accent: '#5fd35f', body: '#4fb86a', shade: '#2e7d46', light: '#9be8a8', back: '#060b07',
    s0: '#0c140e', s1: '#111c13', s2: '#17261a', s3: '#1e3022', t1: '#e3f7e6', t2: '#b8d9bd', t3: '#8fb096',
  },
  purple: {
    label: 'Pixel Purple', accent: '#b78cff', body: '#9a6fe0', shade: '#6a44ab', light: '#d2b8ff', back: '#08060d',
    s0: '#110d18', s1: '#17121f', s2: '#201929', s3: '#292035', t1: '#efe6fb', t2: '#cdbfe3', t3: '#a597bd',
  },
  cyan: {
    label: 'Pixel Cyan', accent: '#3fd0e0', body: '#2fb3c4', shade: '#1d7886', light: '#8aeaf5', back: '#050a0c',
    s0: '#0a1316', s1: '#0f1b1f', s2: '#152529', s3: '#1c3035', t1: '#e0f6f9', t2: '#b3d8de', t3: '#8ab0b7',
  },
}

const buildTheme = (P: Pal) =>
  makeColors({
    label: P.label,
    only: 'dark',
    roles: { accent: P.accent, danger: '#ff5252', success: '#7ed957', warning: '#ffc233', pro: '#c08bff' },
    codeTheme: { dark: 'gruvbox-dark-medium' },
    dark: {
      gray: {
        anchors: {
          'surface-0': P.s0,
          'surface-1': P.s1,
          'surface-2': P.s2,
          'surface-3': P.s3,
          'text-primary': P.t1,
          'text-secondary': P.t2,
          'text-muted': P.t3,
        },
      },
    },
  })

// ---------- sprite ----------

// X body, S shade, E eye, . empty.
const SPRITE = [
  'XX.......XX',
  'XX.......XX',
  'XXXXXXXXXXX',
  '.XXXXXXXXX.',
  '.XEXXXXXEX.',
  '.XXXXXXXXX.',
  '..SSSSSSS..',
  '.S.S...S.S.',
]
const paletteOf = (P: Pal): Record<string, string> => ({ X: P.body, S: P.shade, E: P.s0 })

const cls = (c: string, x: number, y: number): string => {
  if (c === 'E') return ' class="eye"'
  if (y <= 1 && x <= 1) return ' class="clawL"'
  if (y <= 1 && x >= 9) return ' class="clawR"'
  if (y === 7) return x % 4 === 1 ? ' class="legA"' : ' class="legB"'
  return ''
}

const sprite = (isClosed: boolean, P: Pal): string => {
  const PALETTE = paletteOf(P)

  return SPRITE.flatMap((row, y) =>
    [...row].flatMap((c, x) => {
      if (c === '.') return []
      if (c === 'E' && isClosed) {
        return [
          `<rect x="${x}" y="${y}" width="1" height="1" fill="${PALETTE.X}"/>`,
          `<rect x="${x}" y="${y + 0.5}" width="1" height=".35" fill="${PALETTE.E}"/>`,
        ]
      }

      return [`<rect x="${x}" y="${y}" width="1" height="1" fill="${PALETTE[c]}"${cls(c, x, y)}/>`]
    }),
  ).join('')
}

// ---------- moods ----------

type Mood = 'calm' | 'working' | 'happy' | 'worried' | 'panic' | 'sleep' | 'reading' | 'git' | 'testing' | 'error'

const ALL_CLASSES = '.hop,.side,.crab,.clawL,.clawR,.legA,.legB,.eye,.b1,.b2,.dots,.zz,.drop,.sp,.bang,.lens,.branch,.chk,.xx'

const COMMON_CSS = `
.legA{animation:la .25s steps(1) infinite}
.legB{animation:lb .25s steps(1) infinite}
@keyframes la{50%{opacity:0}}
@keyframes lb{0%{opacity:0}50%{opacity:1}}
.clawL{animation:wl .5s steps(1) infinite}
.clawR{animation:wr .5s steps(1) infinite}
@keyframes wl{50%{transform:translateY(-1px)}}
@keyframes wr{0%{transform:translateY(-1px)}50%{transform:translateY(0)}}
.crab{animation:bob .4s steps(1) infinite}
@keyframes bob{50%{transform:translateY(.5px)}}
.eye{animation:blink 3s steps(1) infinite}
@keyframes blink{90%{opacity:0}95%{opacity:1}}
@keyframes rise{0%{transform:translateY(0);opacity:0}20%{opacity:.8}100%{transform:translateY(-4px);opacity:0}}
@keyframes tw{50%{opacity:.1}}
@media (prefers-reduced-motion:reduce){${ALL_CLASSES}{animation:none}}`

const MOOD_CSS: Record<Mood, string> = {
  calm: `
.hop{animation:hop 3s steps(1) infinite}
@keyframes hop{0%{transform:translateY(0)}8%{transform:translateY(-2px)}16%{transform:translateY(-3px)}24%{transform:translateY(-2px)}32%{transform:translateY(0)}100%{transform:translateY(0)}}
.side{animation:side 1.6s steps(1) infinite}
@keyframes side{0%{transform:translateX(0)}25%{transform:translateX(-.5px)}50%{transform:translateX(0)}75%{transform:translateX(.5px)}}
.b1{animation:rise 2.4s steps(6) infinite}
.b2{animation:rise 2.4s steps(6) 1.2s infinite}`,
  working: `
.crab{animation:bob .2s steps(1) infinite}
.clawL{animation:wl .2s steps(1) infinite}
.clawR{animation:wr .2s steps(1) infinite}
.legA{animation:la .15s steps(1) infinite}
.legB{animation:lb .15s steps(1) infinite}
.dots{animation:tw .9s steps(1) infinite}`,
  happy: `
.hop{animation:hop2 .8s steps(1) infinite}
@keyframes hop2{0%{transform:translateY(0)}25%{transform:translateY(-2px)}50%{transform:translateY(-3px)}75%{transform:translateY(-1px)}}
.clawL{animation:wl .25s steps(1) infinite}
.clawR{animation:wr .25s steps(1) infinite}
.sp{animation:tw .5s steps(1) infinite}`,
  worried: `
.side{animation:shake .6s steps(1) infinite}
@keyframes shake{0%{transform:translateX(0)}50%{transform:translateX(-.3px)}}
.clawL,.clawR{animation:none}
.drop{animation:fall 1.2s steps(4) infinite}
@keyframes fall{0%{transform:translateY(0);opacity:1}100%{transform:translateY(3px);opacity:0}}`,
  panic: `
.side{animation:shake2 .15s steps(1) infinite}
@keyframes shake2{0%{transform:translateX(-.5px)}50%{transform:translateX(.5px)}}
.clawL{animation:wl .15s steps(1) infinite}
.clawR{animation:wr .15s steps(1) infinite}
.legA{animation:la .1s steps(1) infinite}
.legB{animation:lb .1s steps(1) infinite}
.bang{animation:tw .4s steps(1) infinite}`,
  sleep: `
.legA,.legB,.clawL,.clawR,.eye{animation:none}
.crab{animation:bob 2s steps(1) infinite}
.zz{animation:rise 3s steps(6) infinite}`,
  reading: `
.crab{animation:bob .6s steps(1) infinite}
.lens{animation:scan 1.6s steps(4) infinite alternate}
@keyframes scan{from{transform:translateX(0)}to{transform:translateX(-5px)}}`,
  git: `
.crab{animation:bob .3s steps(1) infinite}
.branch{animation:tw .7s steps(1) infinite}`,
  testing: `
.crab{animation:bob .25s steps(1) infinite}
.chk{animation:tw .6s steps(1) infinite}`,
  error: `
.side{animation:shake2 .2s steps(1) infinite}
@keyframes shake2{0%{transform:translateX(-.4px)}50%{transform:translateX(.4px)}}
.clawL,.clawR{animation:none}
.xx{animation:tw .5s steps(1) infinite}
.drop{animation:fall 1s steps(4) infinite}
@keyframes fall{0%{transform:translateY(0);opacity:1}100%{transform:translateY(3px);opacity:0}}`,
}

const MOOD_SHAPES: Record<Mood, string> = {
  calm: `<rect class="b1" x="11" y="1" width="1" height="1" fill="{L}"/><rect class="b2" x="-1" y="2" width="1" height="1" fill="{L}"/>`,
  working: `<g class="dots" fill="{L}"><rect x="7" y="-2" width="1" height="1"/><rect x="9" y="-2" width="1" height="1"/><rect x="11" y="-2" width="1" height="1"/></g>`,
  happy: `<g class="sp" fill="#ffd166"><rect x="-1" y="-1" width="1" height="1"/><rect x="11" y="-2" width="1" height="1"/><rect x="5" y="-3" width="1" height="1"/></g>`,
  worried: `<rect class="drop" x="10" y="3" width="1" height="1" fill="#6ec1ff"/>`,
  panic: `<g class="bang" fill="#ff5252"><rect x="5" y="-3" width="1" height="2"/><rect x="5" y="0" width="1" height="1"/></g>`,
  sleep: `<g class="zz" fill="#9db4ff"><rect x="9" y="-2" width="3" height="1"/><rect x="10" y="-1" width="1" height="1"/><rect x="9" y="0" width="3" height="1"/></g>`,
  reading: `<g class="lens"><rect x="9" y="-2" width="2" height="2" fill="none" stroke="#ffd166" stroke-width=".5"/><rect x="11" y="0" width="1" height="1" fill="#ffd166"/></g>`,
  git: `<g class="branch" fill="#7ed957"><rect x="8" y="-3" width="1" height="1"/><rect x="8" y="-1" width="1" height="1"/><rect x="10" y="-2" width="1" height="1"/><rect x="8" y="-2" width="1" height="1"/><rect x="9" y="-2" width="1" height="1"/></g>`,
  testing: `<g class="chk" fill="#7ed957"><rect x="8" y="-1" width="1" height="1"/><rect x="9" y="0" width="1" height="1"/><rect x="10" y="-1" width="1" height="1"/><rect x="11" y="-2" width="1" height="1"/></g>`,
  error: `<g class="xx" fill="#ff5252"><rect x="9" y="-3" width="1" height="1"/><rect x="11" y="-3" width="1" height="1"/><rect x="10" y="-2" width="1" height="1"/><rect x="9" y="-1" width="1" height="1"/><rect x="11" y="-1" width="1" height="1"/></g><rect class="drop" x="10" y="3" width="1" height="1" fill="#6ec1ff"/>`,
}

// 8. A nightcap and a dimmer crab late in the evening.
const NIGHTCAP = `<g fill="#5b6ee1"><rect x="3" y="1" width="4" height="1"/><rect x="4" y="0" width="3" height="1"/><rect x="6" y="-1" width="1" height="1" fill="#e8ecff"/></g>`

const isNight = (): boolean => {
  const h = new Date().getHours()

  return h >= 22 || h < 6
}

const crabCache = new Map<string, string>()

const crabSvg = (mood: Mood, night: boolean, accent: AccentName): string => {
  const P = PALS[accent]
  const key = `${accent}-${mood}${night ? '-night' : ''}`
  const cached = crabCache.get(key)

  if (cached !== undefined) return cached
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -3 13 12" shape-rendering="crispEdges"${night ? ' opacity=".8"' : ''}><style>${COMMON_CSS}${MOOD_CSS[mood]}</style>${MOOD_SHAPES[mood].replaceAll('{L}', P.light)}<g transform="translate(0,1)"><g class="hop"><g class="side"><g class="crab">${sprite(mood === 'sleep', P)}${night ? NIGHTCAP : ''}</g></g></g></g></svg>`
  crabCache.set(key, svg)

  return svg
}

// ---------- backdrop ----------

type Background = 'crab' | 'stars' | 'dark'

const starsFor = (P: Pal): string =>
  [
    [12, 10], [40, 22], [76, 8], [104, 30], [138, 14], [150, 44], [22, 58], [60, 70], [118, 62], [90, 48],
  ]
    .map(([x, y], i) => `<rect x="${x}" y="${y}" width="1" height="1" fill="${P.light}" opacity=".5" class="s s${i % 3}"/>`)
    .join('')

const sceneFor = (bg: Background, P: Pal): string => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges">
<style>
.s{opacity:.3;animation:tw 6s steps(2) infinite}
.s1{animation-delay:1.3s}
.s2{animation-delay:2.6s}
@keyframes tw{50%{opacity:.15}}
.walk{animation:walk 8s steps(16) infinite alternate}
@keyframes walk{from{transform:translateX(-16px)}to{transform:translateX(0)}}
.crab{animation:bob .8s steps(1) infinite}
@keyframes bob{50%{transform:translateY(.6px)}}
.clawL{animation:wl .8s steps(1) infinite}
.clawR{animation:wr .8s steps(1) infinite}
@keyframes wl{50%{transform:translateY(-1px)}}
@keyframes wr{0%{transform:translateY(-1px)}50%{transform:translateY(0)}}
.legA{animation:la .4s steps(1) infinite}
.legB{animation:lb .4s steps(1) infinite}
@keyframes la{50%{opacity:0}}
@keyframes lb{0%{opacity:0}50%{opacity:1}}
.eye{animation:blink 5s steps(1) infinite}
@keyframes blink{94%{opacity:0}97%{opacity:1}}
@media (prefers-reduced-motion:reduce){.s,.walk,.crab,.clawL,.clawR,.legA,.legB,.eye{animation:none}}
</style>
<rect width="160" height="90" fill="${P.s0}"/>
${starsFor(P)}
<rect x="0" y="86" width="160" height="4" fill="${P.s1}"/>
${bg === 'crab' ? `<g class="walk" opacity=".3"><svg x="126" y="4" width="28" height="20" viewBox="0 0 11 8" preserveAspectRatio="xMaxYMin meet" overflow="visible"><g class="crab">${sprite(false, P)}</g></svg></g>` : ''}
</svg>`

// ---------- state ----------

const tip = atom({ plugin: 'clawd-claw-meter', key: 'tip' } as const, LANGS.en.ui.initial)
const isHidden = atom({ plugin: 'clawd-claw-meter', key: 'isHidden' } as const, false)
const moodAtom = atom({ plugin: 'clawd-claw-meter', key: 'mood' } as const, 'calm')
const meterAtom = atom({ plugin: 'clawd-claw-meter', key: 'meter' } as const, null)

const GAUGE_COLORS: Record<Gauge['level'], string> = { ok: '#7ed957', warn: '#ffc233', high: '#ff5252' }

const styleFor = (bg: Background, P: Pal, theme: ThemeSetArgs['colors']): ThemeSetArgs => ({
  colors: theme,
  overrideColorScheme: 'dark',
  backdrop: bg === 'dark' ? { color: P.back } : { scene: 'pixel-crab', glass: { blur: 0, tint: P.s0, opacity: 0.6 } },
  style: {
    Text: { fontFamily: ['mono'], fontSize: 14, lineHeight: 22 },
    Heading: { fontFamily: ['mono'], color: P.accent },
    UserMessage: { backgroundColor: P.s2, borderColor: P.accent, borderWidth: 2, radius: 0, padding: 12 },
    AssistantMessage: { radius: 0 },
    ToolUse: { fontFamily: ['mono'] },
  },
})

// Words that only Polish text carries, for the "auto" language setting.
const PL_WORDS = new Set(['tak', 'nie', 'jak', 'czy', 'dla', 'jest', 'prosze', 'zrob', 'dodaj', 'mozesz', 'sie', 'gdzie', 'teraz', 'wszystko', 'dziekuje'])

const detect = (text: string): Lang | undefined => {
  if (/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/.test(text)) return 'pl'
  const words = text.toLowerCase().match(/[a-z]+/g) ?? []

  if (words.length < 4) return undefined

  return words.some(w => PL_WORDS.has(w)) ? 'pl' : 'en'
}


// Today's totals, kept on this machine only (plugin store), reset when the date changes.
type Day = { date: string; turns: number; sessions: number; usd: number; sid: string; sidUsd: number }

const todayKey = (): string => dayKey()

const blankDay = (): Day => ({ date: todayKey(), turns: 0, sessions: 0, usd: 0, sid: '', sidUsd: 0 })

const isPast = (v: unknown): v is PastDay => {
  const d = v as PastDay | undefined

  return d !== undefined && d !== null && typeof d.date === 'string' && typeof d.turns === 'number' && typeof d.usd === 'number'
}

const isDay = (v: unknown): v is Day => {
  const d = v as Day | undefined

  return d !== undefined && d !== null && typeof d.date === 'string' && typeof d.turns === 'number' && typeof d.usd === 'number' && typeof d.sessions === 'number'
}

export const register: Register = (on, options) => {
  const rawBg = String(options.background ?? 'crab')
  const bg: Background = rawBg === 'stars' || rawBg === 'dark' ? rawBg : 'crab'
  const rawLang = String(options.language ?? 'auto')
  const langMode: 'auto' | Lang = rawLang === 'en' || rawLang === 'pl' ? rawLang : 'auto'
  const wellbeing = options.wellbeing !== false
  const breakEveryMs = breakMs(options.breakEvery)
  const rawAccent = String(options.accent ?? 'orange')
  const accent: AccentName = rawAccent === 'green' || rawAccent === 'purple' || rawAccent === 'cyan' ? rawAccent : 'orange'
  const P = PALS[accent]
  const { theme, problems } = buildTheme(P)
  const scene = sceneFor(bg, P)

  let lang: Lang = langMode === 'auto' ? 'en' : langMode
  const L = () => LANGS[lang]

  // What the last measurement said, kept so no hook has to ask again.
  let pct: number | undefined
  let tokens: number | undefined
  let windowSize = 0
  let rates: readonly SessionRateLimit[] = []
  let usd = 0
  let isCacheWarm: boolean | undefined
  let startedAt = Date.now()
  let lastTurn: { inK: number; out: number } | undefined
  let tools = 0
  let n = 0
  let infoIdx = 0
  let shown = ''
  const history: number[] = []
  const warned = new Set<string>()
  let override: Mood | null = null
  let cancelIdle: (() => void) | undefined
  let cancelHappy: (() => void) | undefined
  let cancelToolMood: (() => void) | undefined
  let sessionId = ''
  let lastBreak = Date.now()
  let day: Day = blankDay()
  let past: PastDay[] = []
  const unlocked = new Set<string>()
  // Things that happened since the last finished reply; the achievements check reads and clears them.
  const flags = { green: false, commit: false, recovered: false, compacted: false }
  let peaked = false
  const recent: string[] = []

  const rollover = () => {
    if (day.date !== todayKey()) {
      past = archiveDay(past, day)
      day = { ...blankDay(), sessions: 1, sid: sessionId, sidUsd: usd }
    }
  }

  // What kind of work the last dozen tool calls look like.
  const record = (kind: string) => {
    recent.push(kind)
    if (recent.length > 12) recent.shift()
  }

  const workKind = () => classifyWork(recent)

  // A shuffle bag: every line once before any repeats.
  let bag: string[] = []
  let bagLang: Lang | '' = ''

  const shuffle = (list: string[]): string[] => {
    for (let i = list.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1))
      const tmp = list[i]!
      list[i] = list[j]!
      list[j] = tmp
    }

    return list
  }

  const nextLine = (): string => {
    if (bagLang !== lang || bag.length === 0) {
      const m = L()
      bag = shuffle([...m.tips, ...m.facts, ...m.it, ...m.fun, ...m.prompting, ...m.commands, ...m.security, ...(wellbeing ? m.wellbeing : [])])
      bagLang = lang
    }

    return bag.pop()!
  }

  const oneOf = (list: string[]): string => list[Math.floor(Math.random() * list.length)]!
  const oneOfIds = (list: string[]): string => list[Math.floor(Math.random() * list.length)]!

  const reset = (iso?: string): string => {
    if (iso === undefined) return ''
    const m = Math.round((Date.parse(iso) - Date.now()) / 60000)

    return m <= 0 ? '' : L().fmt.resetIn(m)
  }

  const rateName = (kind: string, long: boolean): string => {
    const f = L().fmt

    if (kind === 'five_hour') return long ? f.fiveHour : f.fiveHourShort
    if (kind === 'seven_day') return long ? f.sevenDay : f.sevenDayShort

    return kind
  }

  const baseMood = (): Mood => {
    const p = pct ?? 0

    if (p >= 85) return 'panic'
    if (p >= 70) return 'worried'

    return 'calm'
  }

  const currentMood = (): Mood => override ?? baseMood()

  // Warnings that hold right now, most serious first: they beat everything else in the bubble.
  const activeAlerts = (): string[] => {
    const f = L().fmt
    const out: string[] = []
    const p = pct ?? 0

    if (p >= 85) out.push(f.alert85(p))
    else if (p >= 70) out.push(f.alert70(p))
    for (const r of rates) {
      if (r.percentUsed >= 90) out.push(f.rateAlert90(r.percentUsed, rateName(r.kind, true), reset(r.resetsAt)))
      else if (r.percentUsed >= 75) out.push(f.rateAlert75(r.percentUsed, rateName(r.kind, true), reset(r.resetsAt)))
    }
    if (usd >= 10) out.push(f.costAlert(usd))

    return out
  }

  // One-time toasts for thresholds crossed.
  const newToasts = (): string[] => {
    const f = L().fmt
    const out: string[] = []
    const mark = (key: string, text: string) => {
      if (!warned.has(key)) {
        warned.add(key)
        out.push(text)
      }
    }
    const p = pct ?? 0

    if (p >= 85) mark('ctx85', f.toast85(p))
    else if (p >= 70) mark('ctx70', f.toast70(p))
    for (const r of rates) {
      if (r.percentUsed >= 90) mark(`${r.kind}90`, f.toastRate90(r.percentUsed, rateName(r.kind, true), reset(r.resetsAt)))
      else if (r.percentUsed >= 75) mark(`${r.kind}75`, f.toastRate75(r.percentUsed, rateName(r.kind, true), reset(r.resetsAt)))
    }
    for (const t of [5, 10, 25, 50]) {
      if (usd >= t) mark(`cost${t}`, f.toastCost(t))
    }

    return out
  }

  const trend = (): string | undefined => {
    if (history.length < 2) return undefined
    const f = L().fmt
    const from = history[Math.max(0, history.length - 4)]!
    const delta = history[history.length - 1]! - from
    const turns = Math.min(3, history.length - 1)

    if (delta >= 3) return f.trendUp(delta, turns)
    if (delta <= -3) return f.trendDown(-delta)

    return undefined
  }

  const infoPool = (): string[] => {
    const f = L().fmt
    const parts: string[] = []

    if (tokens !== undefined && pct !== undefined) {
      parts.push(f.ctxLine(pct, Math.round(tokens / 1000), Math.round(windowSize / 1000)))
    }
    const t = trend()

    if (t !== undefined) parts.push(t)
    for (const r of rates) parts.push(f.rateLine(rateName(r.kind, false), r.percentUsed, reset(r.resetsAt)))
    if (usd > 0) parts.push(f.costLine(usd))
    if (lastTurn !== undefined) parts.push(f.lastTurn(lastTurn.inK, lastTurn.out))
    if (day.turns > 0) parts.push(f.dayLine(day.turns, Math.max(1, day.sessions), day.usd))
    const avg = averages(past)

    if (avg !== undefined) parts.push(f.weekLine(avg.days, avg.turns, avg.usd))
    if (unlocked.size > 0) parts.push(f.achCount(unlocked.size, ACHIEVEMENTS.length))
    const locked = ACHIEVEMENTS.filter(id => !unlocked.has(id))

    if (locked.length > 0) parts.push(f.achHint(L().achievements[oneOfIds(locked)]!.desc))

    // Situational tips.
    if (isCacheWarm === true) parts.push(f.cacheWarm)
    if (isCacheWarm === false) parts.push(f.cacheCold)
    const minutes = Math.max(1, Math.round((Date.now() - startedAt) / 60000))

    parts.push(f.sessionMin(minutes))
    if (minutes > 90) parts.push(f.longSession)
    if (tools > 40) parts.push(f.manyTools(tools))
    else if (tools > 0) parts.push(f.someTools(tools))
    const five = rates.find(r => r.kind === 'five_hour')

    if (five !== undefined && five.percentUsed >= 50 && five.percentUsed < 75) {
      parts.push(f.halfLimit(five.percentUsed, reset(five.resetsAt)))
    }

    return parts
  }

  const pick = (): string => {
    n += 1
    const alerts = activeAlerts()

    if (alerts.length > 0 && n % 3 !== 0) return alerts[n % alerts.length]!

    // A gentle break reminder roughly every 45 minutes.
    if (wellbeing && breakEveryMs > 0 && Date.now() - lastBreak >= breakEveryMs) {
      lastBreak = Date.now()

      return oneOf(L().breaks)
    }

    // Every third bubble: a tip that fits what you are doing right now.
    const kind = workKind()

    if (kind !== undefined && n % 3 === 1) return oneOf(L().work[kind])

    // Alternate real numbers with the library of tips, facts and well-being lines.
    if (n % 2 === 0) {
      const info = infoPool()
      infoIdx += 1

      return info[infoIdx % info.length]!
    }

    return nextLine()
  }

  const greeting = (): string => {
    const hour = new Date().getHours()
    const g = L().greet

    if (hour < 5 || hour >= 22) return oneOf(g.night)
    if (hour < 11) return oneOf(g.morning)
    if (hour < 18) return oneOf(g.day)

    return oneOf(g.evening)
  }

  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    // Themes do not paint in a terminal: the crab still works there, so there is nothing to report.
    const isTerminal = e.surface === 'terminal'

    if (unpainted !== undefined && !isTerminal) {
      $.ui.toast(unpainted)
    }

    try {
      startedAt = (await $.session.usage()).startedAt
    } catch {
      startedAt = Date.now()
    }
    lastBreak = Date.now()

    // In auto mode, start in the language the person used last time.
    if (langMode === 'auto') {
      try {
        const saved = await $.store.get('lang')

        if (saved === 'en' || saved === 'pl') lang = saved
      } catch {
        // keep the default
      }
    }

    // Remember which warnings this session already gave, across plugin reloads (a new session starts fresh).
    try {
      sessionId = await $.session.id()
      const saved = (await $.store.get('warned')) as { sid?: string; keys?: string[] } | undefined

      if (saved !== undefined && saved.sid === sessionId && Array.isArray(saved.keys)) {
        for (const key of saved.keys) warned.add(key)
      }
    } catch {
      sessionId = ''
    }

    try {
      const savedPast = await $.store.get('days')

      if (Array.isArray(savedPast)) past = savedPast.filter(isPast)
      const savedAch = await $.store.get('ach')

      if (Array.isArray(savedAch)) {
        for (const id of savedAch) if (typeof id === 'string') unlocked.add(id)
      }
      const savedDay = await $.store.get('day')

      if (isDay(savedDay)) {
        day = savedDay
        rollover()
      }
    } catch {
      // start the day fresh
    }
    if (sessionId !== '' && day.sid !== sessionId) {
      day.sessions += 1
      day.sid = sessionId
      day.sidUsd = 0
      try {
        await $.store.set('day', day)
      await $.store.set('days', past)
      } catch {
        // stats are a nicety
      }
    }

    const hello = greeting()
    shown = hello
    await update($, tip, () => hello)

    let set
    try {
      set = await $.theme.set(styleFor(bg, P, theme))
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set({ ...styleFor(bg, P, theme), style: undefined })
    }

    if (!set.isDrawn && !isTerminal) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (bg === 'dark' || (e.surface !== 'desktop' && e.surface !== 'mobile')) {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={scene} alt="A tiny pixel crab under twinkling stars" />
  })

  // Event driven: the measurement already carries every figure, so nothing polls.
  on('session.measure', async ($, e, next) => {
    pct = e.context.percent
    tokens = e.context.tokens
    windowSize = e.context.window
    rates = e.rateLimits
    usd = e.cost?.usd ?? 0
    isCacheWarm = e.promptCache?.isWarm

    if ((pct ?? 0) >= 85) peaked = true
    if (peaked && (pct ?? 100) < 50) {
      flags.compacted = true
      peaked = false
    }

    rollover()
    if (usd > day.sidUsd) day.usd += usd - day.sidUsd
    day.sidUsd = usd

    const message = pick()
    const mood = currentMood()

    if (message !== shown) {
      shown = message
      await update($, tip, () => message)
    }
    await update($, moodAtom, () => mood)
    const meter = {
      ctx: pct ?? null,
      five: rates.find(r => r.kind === 'five_hour')?.percentUsed ?? null,
      seven: rates.find(r => r.kind === 'seven_day')?.percentUsed ?? null,
    }
    await update($, meterAtom, () => meter)

    const toasts = newToasts()

    for (const text of toasts) {
      $.ui.toast(text)
    }
    if (toasts.length > 0 && sessionId !== '') {
      await $.store.set('warned', { sid: sessionId, keys: [...warned] })
    }

    return next(e)
  })

  on('prompt.submit', async ($, e, next) => {
    cancelIdle?.()
    cancelHappy?.()
    cancelToolMood?.()

    // In auto mode, follow the language of the message just sent.
    const text = (e as unknown as { text?: string }).text

    if (langMode === 'auto' && typeof text === 'string') {
      const seen = detect(text)

      if (seen !== undefined && seen !== lang) {
        lang = seen
        await $.store.set('lang', seen)
      }
    }

    override = 'working'
    await update($, moodAtom, () => 'working')

    if (Math.random() < 0.4) {
      const line = oneOf(L().busy)
      shown = line
      await update($, tip, () => line)
    }

    return next(e)
  })

  on('tool.call', async ($, e, next) => {
    tools += 1
    const call = e as unknown as { tool: string; command?: string }
    const cmd = call.command ?? ''
    let kind: Mood = 'working'

    if (call.tool === 'Bash') {
      if (/\bgit\b|\bgh\b/.test(cmd)) kind = 'git'
      else if (/\b(test|pytest|jest|vitest|mocha|tsc|lint)\b/.test(cmd)) kind = 'testing'
    } else if (call.tool === 'Read' || call.tool === 'Grep' || call.tool === 'Glob' || call.tool === 'WebSearch' || call.tool === 'WebFetch') {
      kind = 'reading'
    }
    override = kind
    if (call.tool === 'Edit' || call.tool === 'Write' || call.tool === 'MultiEdit' || call.tool === 'NotebookEdit') record('edit')
    else if (call.tool === 'WebSearch' || call.tool === 'WebFetch') record('web')
    else if (kind === 'reading') record('read')
    else if (kind === 'git') record('git')
    else if (kind === 'testing') record('test')
    else record('other')
    await update($, moodAtom, () => kind)

    const result = await next(e)

    // A failing tool makes the crab wince for a moment, then back to work.
    if ('isError' in result && result.isError === true) {
      override = 'error'
      record('error')
      await update($, moodAtom, () => 'error')

      if (Math.random() < 0.6) {
        const line = oneOf(L().oops)
        shown = line
        await update($, tip, () => line)
      }
      cancelToolMood?.()
      const t = $.clock.after(3000, async () => {
        override = 'working'
        await update($, moodAtom, () => 'working')
      })
      cancelToolMood = () => t.cancel()
    } else {
      // A test that passes, a commit that went through, and a pass that follows an earlier error.
      if (kind === 'testing') {
        flags.green = true
        if (recent.slice(0, -1).includes('error')) flags.recovered = true
      }
      if (call.tool === 'Bash' && /\bgit\s+commit\b/.test(cmd)) flags.commit = true
    }

    return result
  })

  on('turn.complete', async ($, e, next) => {
    const t = (e as { usage?: TurnUsage | null }).usage

    if (t !== undefined && t !== null) {
      const input = t.input_tokens + t.cache_read_input_tokens + t.cache_creation_input_tokens
      lastTurn = { inK: Math.round(input / 1000), out: t.output_tokens }
    }
    rollover()
    day.turns += 1
    try {
      await $.store.set('day', day)
      await $.store.set('days', past)
    } catch {
      // stats are a nicety
    }

    // Achievements: unlock what this reply earned, then clear the flags.
    const fresh = earned(
      { turnsToday: day.turns, streak: streakDays(past, day), hour: new Date().getHours(), ...flags },
      unlocked,
    )

    flags.green = false
    flags.commit = false
    flags.recovered = false
    flags.compacted = false
    if (fresh.length > 0) {
      for (const id of fresh) unlocked.add(id)
      try {
        await $.store.set('ach', [...unlocked])
      } catch {
        // stats are a nicety
      }
      const win = L().fmt.achUnlocked(L().achievements[fresh[0]!]!.name)

      $.ui.toast(win)
      shown = win
      await update($, tip, () => win)
    }
    if (pct !== undefined) {
      history.push(pct)
      if (history.length > 8) history.shift()
    }

    // A short happy hop, then back to the level mood; asleep after five quiet minutes.
    override = 'happy'
    await update($, moodAtom, () => 'happy')

    if (fresh.length === 0 && Math.random() < 0.5 && activeAlerts().length === 0) {
      const line = oneOf(L().done)
      shown = line
      await update($, tip, () => line)
    }
    cancelHappy?.()
    cancelIdle?.()
    cancelToolMood?.()
    const happy = $.clock.after(4000, async () => {
      override = null
      await update($, moodAtom, () => currentMood())
    })
    cancelHappy = () => happy.cancel()
    const idle = $.clock.after(5 * 60 * 1000, async () => {
      override = 'sleep'
      await update($, moodAtom, () => 'sleep')
      const line = oneOf(L().sleepy)
      shown = line
      await update($, tip, () => line)
    })
    cancelIdle = () => idle.cancel()

    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) return next(e)
    if (e.surface === 'terminal') {
      const mode = terminalMode(options.terminal, e.props.bodyColumns, e.props.maxRows)

      if (mode === 'off') return next(e)

      const ui = L().ui
      const { Box, Button, Text } = $.ui.resolve(e)

      if (await read($, isHidden)) {
        return <Button key="show" label={ui.show} onPress={() => update($, isHidden, () => false)} />
      }

      const text = await read($, tip)
      const mood = await read($, moodAtom)
      const shownGauges = gauges(await read($, meterAtom), ui.gauges)

      if (mode === 'compact') {
        return (
          <Box flexDirection="row" gap={1}>
            <Box flexShrink={0}>
              <Text color={P.body}>{crabFace(mood)}</Text>
            </Box>
            {shownGauges.slice(0, 2).map(g => (
              <Box flexShrink={0}>
                <Text color={GAUGE_COLORS[g.level]}>{`${g.label} ${g.pct}%`}</Text>
              </Box>
            ))}
            <Text wrap="truncate-end">{text}</Text>
          </Box>
        )
      }

      return (
        <Box flexDirection="row" gap={2}>
          <Box flexDirection="column" flexShrink={0} width={11}>
            {crabLines(mood, { X: P.body, S: P.shade, E: P.s0 }).map(line => (
              <Text>
                {line.map(run => (
                  <Text color={run.color} backgroundColor={run.backgroundColor}>
                    {run.text}
                  </Text>
                ))}
              </Text>
            ))}
          </Box>
          <Box flexDirection="column" flexGrow={1} flexShrink={1}>
            <Text>{text}</Text>
            <Box flexDirection="row" flexWrap="wrap" columnGap={2}>
              {shownGauges.map(g => {
                const b = bar(g.pct)

                return (
                  <Text>
                    {`${g.label} `}
                    <Text color={GAUGE_COLORS[g.level]}>{b.full}</Text>
                    <Text dimColor>{b.rest}</Text>
                    {` ${g.pct}%`}
                  </Text>
                )
              })}
            </Box>
            <Box flexDirection="row" gap={1}>
              <Button
                key="next"
                label={ui.next}
                onPress={() => {
                  const message = pick()
                  shown = message

                  return update($, tip, () => message)
                }}
              />
              <Button key="hide" label={ui.hide} onPress={() => update($, isHidden, () => true)} />
            </Box>
          </Box>
        </Box>
      )
    }
    if (e.surface !== 'desktop') return next(e)

    const ui = L().ui
    const hidden = await read($, isHidden)
    const { Box, Button, Svg, Text } = $.ui.resolve(e)

    if (hidden) {
      return (
        <Box>
          <Button key="show" label={ui.show} onPress={() => update($, isHidden, () => false)} />
        </Box>
      )
    }

    const text = await read($, tip)
    const mood = (await read($, moodAtom)) as Mood
    const shownMood: Mood = mood in MOOD_CSS ? mood : 'calm'

    return (
      <Box flexDirection="row" alignItems="center" gap={1}>
        <Svg source={crabSvg(shownMood, isNight(), accent)} alt={ui.crabAlt(ui.moods[shownMood] ?? shownMood)} width={52} height={48} />
        <Box borderStyle="round" borderColor={P.body} paddingX={1}>
          <Text>{text}</Text>
        </Box>
        <Button
          key="next"
          label={ui.next}
          onPress={() => {
            const message = pick()
            shown = message

            return update($, tip, () => message)
          }}
        />
        <Button key="hide" label={ui.hide} onPress={() => update($, isHidden, () => true)} />
      </Box>
    )
  })
}
