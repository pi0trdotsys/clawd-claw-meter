export type Tip = string

/** Percent used, or null where the session does not report the figure. */
export type Meter = { ctx: number | null; five: number | null; seven: number | null }

declare module 'claude-code' {
  interface PluginState {
    'clawd-claw-meter': { tip: Tip; isHidden: boolean; mood: string; meter: Meter | null }
  }
}
