export type Lang = 'en' | 'pl'

export type WorkKind = 'debug' | 'testing' | 'refactor' | 'explore' | 'git' | 'research'

export type Messages = {
  name: string
  ui: {
    next: string
    hide: string
    show: string
    gauges: { ctx: string; five: string; seven: string }
    initial: string
    crabAlt: (mood: string) => string
    moods: Record<string, string>
  }
  fmt: {
    fiveHour: string
    sevenDay: string
    fiveHourShort: string
    sevenDayShort: string
    resetIn: (minutes: number) => string
    ctxLine: (pct: number, tokK: number, winK: number) => string
    rateLine: (name: string, pct: number, reset: string) => string
    costLine: (usd: number) => string
    lastTurn: (inK: number, out: number) => string
    cacheWarm: string
    cacheCold: string
    sessionMin: (min: number) => string
    longSession: string
    manyTools: (n: number) => string
    someTools: (n: number) => string
    halfLimit: (pct: number, reset: string) => string
    trendUp: (delta: number, turns: number) => string
    trendDown: (delta: number) => string
    alert85: (pct: number) => string
    alert70: (pct: number) => string
    rateAlert90: (pct: number, name: string, reset: string) => string
    rateAlert75: (pct: number, name: string, reset: string) => string
    costAlert: (usd: number) => string
    toast85: (pct: number) => string
    toast70: (pct: number) => string
    toastRate90: (pct: number, name: string, reset: string) => string
    toastRate75: (pct: number, name: string, reset: string) => string
    toastCost: (threshold: number) => string
    dayLine: (turns: number, sessions: number, usd: number) => string
    weekLine: (days: number, turns: number, usd: number) => string
    achUnlocked: (name: string) => string
    achCount: (n: number, total: number) => string
    achHint: (desc: string) => string
  }
  greet: { morning: string[]; day: string[]; evening: string[]; night: string[] }
  tips: string[]
  facts: string[]
  it: string[]
  wellbeing: string[]
  breaks: string[]
  fun: string[]
  done: string[]
  oops: string[]
  busy: string[]
  sleepy: string[]
  prompting: string[]
  commands: string[]
  security: string[]
  work: Record<WorkKind, string[]>
  achievements: Record<string, { name: string; desc: string }>
}

export const LANGS: Record<Lang, Messages>
