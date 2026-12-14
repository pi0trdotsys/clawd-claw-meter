export type Tip = string

declare module 'claude-code' {
  interface PluginState {
    'clawd-claw-meter': { tip: Tip; isHidden: boolean; mood: string }
  }
}
