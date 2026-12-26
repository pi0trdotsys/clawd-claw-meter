<div align="center">

<img src="assets/hero.svg" alt="" width="760">

# Claw Meter

**A pixel crab that watches your Claude usage so you don't have to.**

🇬🇧 English · [🇵🇱 Polski](README.pl.md)

[![CI](https://github.com/pi0trdotsys/clawd-claw-meter/actions/workflows/ci.yml/badge.svg)](https://github.com/pi0trdotsys/clawd-claw-meter/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/pi0trdotsys/clawd-claw-meter)](https://github.com/pi0trdotsys/clawd-claw-meter/releases/latest)
![Claude desktop app](https://img.shields.io/badge/Claude-desktop%20app-d97757)
[![License](https://img.shields.io/github/license/pi0trdotsys/clawd-claw-meter)](LICENSE)
[![OpenSSF Scorecard](https://img.shields.io/ossf-scorecard/github.com/pi0trdotsys/clawd-claw-meter)](https://scorecard.dev/viewer/?uri=github.com/pi0trdotsys/clawd-claw-meter)

[**Download**](https://github.com/pi0trdotsys/clawd-claw-meter/releases/latest) · [Website](https://pi0trdotsys.github.io/clawd-claw-meter/) · [Changelog](CHANGELOG.md) · [Report a problem](https://github.com/pi0trdotsys/clawd-claw-meter/issues)

</div>

Ever hit a usage limit in the middle of a task? Or watched the context fill up until the answers got worse? Claw Meter puts a small animated crab above your message box. It talks in a speech bubble, shows what is going on and gives you a nudge before things get expensive. It also makes the whole Claude app look like a cosy late-night terminal.

## Screenshots

<p align="center">
  <img src="assets/demo.gif" alt="Short demo: the crab reads, hits an error, fixes it, cheers, shows today's stats and changes colour" width="760">
</p>

| Everyday numbers | A warning |
|:---:|:---:|
| <img src="assets/bar-numbers.png" alt="Chat window with the crab at the bottom and a bubble saying Context: 42% (84k of 200k tokens)" width="400"> | <img src="assets/bar-warning.png" alt="Panicking crab warning that the context is 88% full" width="400"> |

| In the terminal | On claude.ai |
|:---:|:---:|
| <img src="assets/terminal.png" alt="Terminal session with the crab in characters, a warning about the 5-hour limit and three gauges" width="400"> | <img src="assets/browser.png" alt="claude.ai with the crab in the corner and a bubble showing the 5-hour and 7-day limits" width="400"> |

These previews come from the plugin's own drawing code in mock windows. Colours and spacing in the real app can differ slightly.

## Features

- **Your usage at a glance.** Context in percent and tokens, the 5-hour and 7-day limits with the time to reset, the size of the last reply and an estimated session cost.
- **Warnings in good time:** at 70% and 85% of the context, at 75% and 90% of your limits, and as the estimated cost grows. Each notification pops up once per session, and the bubble keeps reminding you while the problem lasts.
- **Tips that save tokens:** `/compact`, fresh sessions, `CLAUDE.md`, plan mode, subagents, prompt caching and why long tool output hurts.
- **Advice that fits your work.** The crab notices whether you are debugging, testing, refactoring, exploring code, using git or researching.
- **Help with the craft.** Short, honest lines on debugging, code review, commits, tests, better prompts, handy shortcuts and keeping secrets safe.
- **Care for you.** A gentle break reminder, every 45 minutes by default, and tips on eyes, posture, water, sleep and focus.
- **Your day, your week and small wins.** Replies, sessions and estimated cost today, an average of the last seven days, and ten playful achievements, such as the first green test.
- **A character, not a dashboard.** The crab works, reads, tests, winces at errors, cheers when a reply is done and falls asleep when you leave.
- **Yours to set up.** English or Polish, or the language you write in, and four colours for the theme and the crab.
- **Quiet and light.** Simple animations, no constant checking in the background, and no movement if your system asks for less motion.

## Getting started

### Pick your version

| Where you use Claude | What to install | What you get |
|---|---|---|
| Claude Code in the desktop app | the plugin | the animated crab, all numbers, the theme |
| Claude Code in the terminal | the same plugin | the crab in characters, all numbers, no theme |
| claude.ai in a browser | the browser extension | the animated crab, 5-hour and 7-day limits, tips and breaks |
| Regular chats, desktop and mobile apps included | the skill | a chat check and a handover summary, when you ask |

### Install the plugin

**Without commands.** Download the installer, double-click it and press the button:

- Windows: [Install-ClawMeter.cmd](https://github.com/pi0trdotsys/clawd-claw-meter/releases/latest/download/Install-ClawMeter.cmd)
- macOS: [Install-ClawMeter-macOS.zip](https://github.com/pi0trdotsys/clawd-claw-meter/releases/latest/download/Install-ClawMeter-macOS.zip), unpack it first

It finds the Claude app, installs the plugin and asks you to restart Claude. The files are not signed, so your system may ask you to confirm once. Details are in [installer/README.md](installer/README.md).

**With a command.** In your shell:

```bash
claude plugin install clawd-claw-meter --marketplace pi0trdotsys/clawd-claw-meter
```

Or in a Claude Code session in the terminal:

```
/plugin install clawd-claw-meter --marketplace pi0trdotsys/clawd-claw-meter
```

**In the desktop app.** Click **+** next to the message box, choose **Plugins**, then **Add marketplace**, enter `pi0trdotsys/clawd-claw-meter` and choose **Add plugin**. If the crab does not appear, run `/reload-plugins`.

### Install the browser extension

Download [claw-meter-browser.zip](https://github.com/pi0trdotsys/clawd-claw-meter/releases/latest/download/claw-meter-browser.zip) and unpack it.

- **Chrome, Edge, Brave:** open `chrome://extensions`, turn on **Developer mode**, choose **Load unpacked** and pick the folder.
- **Firefox 140 or newer:** open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on** and pick `manifest.json`. Firefox forgets it when it closes, because the add-on is not signed.

Click the extension's icon to change the colour, language and break reminders.

### Install the skill for regular chats

Regular chats do not let a plugin draw on the screen, so there the crab answers only when asked. Download [claw-meter-skill.zip](https://github.com/pi0trdotsys/clawd-claw-meter/releases/latest/download/claw-meter-skill.zip), upload it in Claude under **Customize > Skills**, then write "crab, how heavy is this chat?".

### Update

```bash
claude plugin marketplace update clawd-claw-meter
claude plugin update clawd-claw-meter@clawd-claw-meter
```

Then restart Claude.

## Settings

| Setting | Values | Default | What it does |
|---|---|---|---|
| `accent` | `orange`, `green`, `purple`, `cyan` | `orange` | colour of the theme and the crab |
| `background` | `crab`, `stars`, `dark` | `crab` | dimmed crab and stars, only stars, or plain dark |
| `language` | `auto`, `en`, `pl` | `auto` | `auto` follows the language of your messages |
| `wellbeing` | `true`, `false` | `true` | break reminders and well-being tips |
| `breakEvery` | `off`, `30`, `45`, `60`, `90` | `45` | minutes between break reminders |
| `terminal` | `full`, `compact`, `off` | `full` | the crab in the terminal; a small window always gets the one-line version |

**Next** shows another line, **Hide** tucks the crab away and **Show the crab** brings it back.

<p align="center">
  <img src="assets/themes.png" alt="The same chat in orange, green, purple and cyan, each with a crab in the matching colour" width="760">
</p>

## What the crab says

<p align="center">
  <img src="assets/crab-bubbles.gif" alt="The bubble showing tips, numbers and warnings one after another, and the crab falling asleep" width="760">
</p>

| Situation | Example |
|---|---|
| Your numbers | `Context: 62% (124k of 200k tokens)` · `5-hour limit: 41%, resets in 98 min` |
| A trend | `Context is growing: +9% over the last 3 replies` |
| A warning | `Context 87%. Run /compact or start a fresh session!` |
| Something just changed | `Prompt cache expired: the next reply costs a bit more` |
| Your current work | `Debugging? Reproduce it first, then change one thing at a time.` |
| Your day | `Today so far: 14 replies, 2 sessions, about $1.35` |
| Your week | `Last 7 days: about 38 replies and $2.10 a day` |
| An achievement | `Achievement unlocked: First green test` |
| A break | `A while since your last break. A short one now saves an hour of foggy debugging later.` |
| Work in IT | `Change one thing at a time when debugging. Otherwise you will not know what worked.` |
| A better prompt | `Give an example of the output you expect. One example beats a paragraph of description.` |
| A shortcut | `Type @ and a name to point me at a file without pasting it.` |
| Safety | `Never paste secrets into a chat. Use placeholders and keep real keys in your environment.` |
| Well-being | `Eye break: look at something 20 feet away for 20 seconds. The 20-20-20 rule works.` |
| A fun fact | `Fun fact: the whole conversation, tool output included, counts toward the context window.` |
| A bit of character | `I am not crabby. I am just well-armoured.` |

There are more than **450 lines in each language**. Tips, facts and jokes are drawn like cards from a shuffled deck, so you see all of them before any repeats.

## The crab's moods

<p align="center">
  <img src="assets/crab-moods.gif" alt="Ten animated crabs, one for each mood" width="800">
</p>

| Mood | When |
|---|---|
| Calm | normal use, with a hop from time to time |
| Working | you just sent a message |
| Reading, git, testing | a search, a `git` command or a test is running |
| Happy | a reply has just finished |
| Wincing | a tool call failed |
| Worried, panicking | the context is above 70% or 85% |
| Asleep | five quiet minutes |
| In a nightcap | between 22:00 and 06:00 |

## Good to know

- **The cost is an estimate** based on list prices. On a subscription it may show nothing. Your real bill is the one that counts.
- **The terminal shows the crab but not the theme.** To press its buttons from the keyboard, use `ctrl+x` then `tab`.
- **The browser extension reads limits from an undocumented claude.ai address.** If Claude changes it, the crab says so and keeps giving tips. It cannot see the context size or cost.
- **Well-being tips are not medical advice.** If something hurts for long, see a professional.

## Privacy

- **It does not use your tokens.** The crab never calls a model. It reads only the numbers your session already has. The skill is the exception: it is part of the chat, so its answers count like any other.
- **It does not send anything anywhere.** The plugin makes no network connections, and there are no analytics. The browser extension asks only claude.ai for your limits, with the sign-in the page already has, and does not read your messages.
- **It decides everything on your computer.** To pick its mood and tips, it looks at the tools and commands used in the session and at the language of your messages. It stores only daily totals, achievements, warnings already shown and the chosen language.

## Tech stack

- Claude Code plugin written in TypeScript and JavaScript, about 900 lines of crab in one file
- Pixel art drawn as animated SVG
- Node.js for the tests

## Development

```
hooks/messages.js       everything the crab says, in English and Polish
hooks/logic.js          rules for tips, statistics and achievements
hooks/register.tsx      the crab, the theme and the connection to Claude
hooks/terminal.js       the crab in the terminal
browser/                the browser extension
chat/                   the skill for regular chats
scripts/                the build of the release files
installer/              installers for Windows and macOS
docs/                   the website
tests/                  tests
```

Want to add a line? Put it in a list in [`hooks/messages.js`](hooks/messages.js), or add a whole new language next to `en` and `pl`. Pull requests are welcome, especially with new languages.

Build the extension, the skill and the installers into `dist/` with `node scripts/build.mjs`. `claude plugin test .` checks how the plugin draws.

Run the tests with `node --test`. They check that both languages have the same lists, no line is repeated, every line fits in the bubble and the manifests agree. [CI](.github/workflows/ci.yml) runs them for every change.

### Releasing

1. Set the new version in `.claude-plugin/plugin.json` and `browser/manifest.json`, and add its entry at the top of the [changelog](CHANGELOG.md).
2. Merge to `main`, then push a tag with the same number: `git tag v1.2.3 && git push origin v1.2.3`.

The [release workflow](.github/workflows/release.yml) runs the tests, builds all four files and publishes them with the changelog entry as notes. It stops if the tag, the versions and the changelog disagree.

## Project status

Active. New versions are described in the [changelog](CHANGELOG.md).

## License

[MIT](LICENSE)

Unofficial community project, not affiliated with Anthropic. The crab is original pixel art.
