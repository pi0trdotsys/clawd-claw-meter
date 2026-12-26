// Runs the plugin in Claude Code's own test host: `claude plugin test .`
import { expect, test } from 'claude-code/testing'

const band = (bodyColumns: number, hasSurvey = false) =>
  ({
    plugin: 'clawd-claw-meter',
    component: 'AbovePrompt',
    requestId: 'band',
    props: {
      hasSurvey,
      isCollapsed: false,
      isWorking: false,
      maxRows: 20,
      bodyColumns,
      scroll: { offset: 0, bodyRows: 20 },
      view: {},
    },
  }) as const

test('the terminal draws the crab, and Hide and Show work', async $ => {
  const ui = await $.ui.mount({ ...band(100), surface: 'terminal' })

  expect(await ui.find({ type: 'Text', text: /█/ })).toBeDefined()
  await ui.press({ key: 'next' })
  await ui.press({ key: 'hide' })
  expect(await ui.find({ key: 'next' })).toBeUndefined()
  await ui.press({ key: 'show' })
  expect(await ui.find({ key: 'next' })).toBeDefined()
  await ui.unmount()
})

test('a narrow terminal gets one line', async $ => {
  const ui = await $.ui.mount({ ...band(40), surface: 'terminal' })

  expect(await ui.find({ type: 'Text', text: /°°/ })).toBeDefined()
  expect(await ui.find({ key: 'next' })).toBeUndefined()
  await ui.unmount()
})

test('the desktop still draws its SVG crab', async $ => {
  const ui = await $.ui.mount({ ...band(100), surface: 'desktop' })

  expect(await ui.find({ type: 'Svg' })).toBeDefined()
  await ui.unmount()
})
