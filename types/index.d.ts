export type Tip = string

declare module 'claude-code' {
  interface PluginState {
    'terminal-night': { tip: Tip; isHidden: boolean; mood: string }
  }
}
