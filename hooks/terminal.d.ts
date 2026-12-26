export type Run = { text: string; color?: string; backgroundColor?: string }
export type Meter = { ctx: number | null; five: number | null; seven: number | null }
export type Gauge = { id: 'ctx' | 'five' | 'seven'; label: string; pct: number; level: 'ok' | 'warn' | 'high' }
export type TerminalMode = 'full' | 'compact' | 'off'

export const TERMINAL_MODES: TerminalMode[]
export function pixelsFor(mood: string): string[]
export function crabLines(mood: string, colors: Record<string, string>): Run[][]
export function crabFace(mood: string): string
export function bar(pct: number, cells?: number): { full: string; rest: string }
export function gauges(meter: Meter | null, labels: { ctx: string; five: string; seven: string }): Gauge[]
export function terminalMode(setting: unknown, columns: number, rows: number): TerminalMode
