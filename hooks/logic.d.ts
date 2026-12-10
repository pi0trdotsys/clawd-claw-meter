import type { WorkKind } from './messages.js'

export type PastDay = { date: string; turns: number; usd: number }

export function dayKey(d?: Date): string
export function classifyWork(recent: readonly string[]): WorkKind | undefined
export const HISTORY_DAYS: number
export function archiveDay(past: readonly PastDay[], day: PastDay): PastDay[]
export function averages(past: readonly PastDay[]): { days: number; turns: number; usd: number } | undefined
export const BREAK_CHOICES: string[]
export function breakMs(value: unknown): number
