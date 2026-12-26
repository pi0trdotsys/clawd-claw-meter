// content.js: the crab on claude.ai. scripts/build-browser.mjs joins it with its imports into one plain script.
import { LANGS } from '../hooks/messages.js'
import { breakMs, dayKey } from '../hooks/logic.js'
import { WEB } from './web-messages.js'
import { LONG_CHAT, WEB_DEFAULTS, currentRates, parseUsage, pickOrg, webLang, webMood } from './web-logic.js'

const api = globalThis.browser ?? globalThis.chrome
const MINUTE = 60 * 1000

const start = async () => {
  if (document.getElementById('claw-meter') !== null) return

  // After the extension updates, an open tab keeps the old script and storage starts to throw.
  const load = async defaults => {
    try {
      return await api.storage.local.get(defaults)
    } catch {
      return defaults
    }
  }
  const save = async values => {
    try {
      await api.storage.local.set(values)
    } catch {
      // the crab forgets; nothing else depends on it
    }
  }

  let settings = await load(WEB_DEFAULTS)
  // In a narrow window the bubble would cover the chat, so there the crab starts tucked away.
  let { hidden, day } = await load({ hidden: window.innerWidth < 700, day: { date: dayKey(), turns: 0 } })
  let rates = []
  let isUnreadable = false
  let fetchedAt = 0
  let override
  let turns = 0
  let chat = location.pathname
  let lastBreak = Date.now()
  let n = 0
  let bag = []
  let isStreaming = false
  let moodTimer
  let idleTimer

  const lang = () => webLang(settings.language, document.documentElement.lang || navigator.language)
  const L = () => LANGS[lang()]
  const W = () => WEB[lang()]
  const oneOf = list => list[Math.floor(Math.random() * list.length)]

  // ---------- what the crab knows ----------

  const get = async path => {
    const res = await fetch(path, { headers: { accept: 'application/json' } })

    if (!res.ok) throw new Error(String(res.status))

    return res.json()
  }

  // The same two requests the site's own usage page makes, with the sign-in the page already has.
  const refresh = async minAge => {
    if (Date.now() - fetchedAt < minAge) return
    fetchedAt = Date.now()
    try {
      const active = document.cookie.match(/(?:^|; )lastActiveOrg=([^;]+)/)?.[1]
      const org = pickOrg(await get('/api/organizations'), active)

      if (org === undefined) throw new Error('no organisation')
      rates = parseUsage(await get(`/api/organizations/${encodeURIComponent(org)}/usage`))
      isUnreadable = rates.length === 0
    } catch {
      rates = []
      isUnreadable = true
    }
    draw()
  }

  const live = () => currentRates(rates, Date.now())

  const reset = iso => {
    if (iso === undefined) return ''
    const m = Math.round((Date.parse(iso) - Date.now()) / MINUTE)

    return m <= 0 ? '' : L().fmt.resetIn(m)
  }

  const alerts = () => {
    const f = L().fmt

    return live().filter(r => r.percentUsed >= 75).map(r => {
      const name = r.kind === 'five_hour' ? f.fiveHour : f.sevenDay

      return (r.percentUsed >= 90 ? f.rateAlert90 : f.rateAlert75)(r.percentUsed, name, reset(r.resetsAt))
    })
  }

  const info = () => {
    const f = L().fmt
    const out = live().map(r => f.rateLine(r.kind === 'five_hour' ? f.fiveHourShort : f.sevenDayShort, r.percentUsed, reset(r.resetsAt)))

    if (isUnreadable) out.push(W().noLimits)
    if (day.turns > 0) out.push(W().today(day.turns))
    if (turns >= LONG_CHAT) out.push(W().longChat(turns))

    return out
  }

  const pick = () => {
    n += 1
    const warnings = alerts()

    if (warnings.length > 0 && n % 3 !== 0) return warnings[n % warnings.length]
    const every = breakMs(settings.breakEvery)

    if (settings.wellbeing && every > 0 && Date.now() - lastBreak >= every) {
      lastBreak = Date.now()

      return oneOf(L().breaks)
    }
    const facts = info()

    if (n % 2 === 0 && facts.length > 0) return facts[(n / 2) % facts.length]
    if (bag.length === 0) {
      const m = L()

      bag = [...W().tips, ...m.prompting, ...m.security, ...m.fun, ...(settings.wellbeing ? m.wellbeing : [])]
        .map(line => [Math.random(), line])
        .sort((a, b) => a[0] - b[0])
        .map(([, line]) => line)
    }

    return bag.pop()
  }

  const greeting = () => {
    const h = new Date().getHours()
    const g = L().greet

    return oneOf(h < 5 || h >= 22 ? g.night : h < 11 ? g.morning : h < 18 ? g.day : g.evening)
  }

  // ---------- drawing ----------

  const el = (tag, className, parent) => {
    const node = document.createElement(tag)

    node.className = className
    parent.append(node)

    return node
  }

  const root = document.createElement('div')

  root.id = 'claw-meter'
  const panel = el('div', 'cm-panel', root)
  const bubble = el('div', 'cm-text', panel)
  const bars = el('div', 'cm-bars', panel)
  const buttons = el('div', 'cm-buttons', panel)
  const next = el('button', 'cm-button', buttons)
  const hide = el('button', 'cm-button', buttons)
  const crab = el('button', 'cm-crab', root)
  const img = el('img', 'cm-img', crab)

  for (const b of [next, hide, crab]) b.type = 'button'

  let text = greeting()

  const draw = () => {
    const ui = L().ui
    const mood = override ?? webMood(live())
    const src = api.runtime.getURL(`crabs/${settings.accent}-${mood}.svg`)

    root.dataset.accent = settings.accent
    root.lang = lang()
    root.classList.toggle('cm-hidden', hidden)
    if (img.src !== src) img.src = src
    img.alt = ui.crabAlt(ui.moods[mood])
    crab.title = hidden ? ui.show : W().close
    crab.setAttribute('aria-expanded', String(!hidden))
    bubble.textContent = text
    next.textContent = ui.next
    hide.textContent = ui.hide
    bars.replaceChildren()
    for (const r of live()) {
      const row = el('div', 'cm-row', bars)

      el('span', 'cm-label', row).textContent = r.kind === 'five_hour' ? ui.gauges.five : ui.gauges.seven
      const track = el('span', 'cm-track', row)
      const fill = el('span', `cm-fill${r.percentUsed >= 90 ? ' cm-high' : r.percentUsed >= 75 ? ' cm-warn' : ''}`, track)

      fill.style.width = `${Math.min(100, r.percentUsed)}%`
      el('span', 'cm-pct', row).textContent = `${r.percentUsed}%`
    }
  }

  const say = line => {
    text = line
    draw()
  }

  const setHidden = value => {
    hidden = value
    save({ hidden })
    draw()
  }

  next.addEventListener('click', () => say(pick()))
  hide.addEventListener('click', () => setHidden(true))
  crab.addEventListener('click', () => setHidden(!hidden))

  // ---------- what happens on the page ----------

  const rest = () => {
    clearTimeout(idleTimer)
    idleTimer = setTimeout(() => {
      override = 'sleep'
      say(oneOf(L().sleepy))
    }, 5 * MINUTE)
  }

  const onBusy = () => {
    clearTimeout(moodTimer)
    clearTimeout(idleTimer)
    override = 'working'
    if (Math.random() < 0.4) text = oneOf(L().busy)
    draw()
  }

  const onDone = async () => {
    turns += 1
    override = 'happy'
    say(alerts().length === 0 && Math.random() < 0.4 ? oneOf(L().done) : pick())
    moodTimer = setTimeout(() => {
      override = undefined
      draw()
    }, 4000)
    rest()
    setTimeout(() => refresh(30 * 1000), 3000)

    // Another tab may have counted in the meantime.
    const stored = (await load({ day })).day
    day = stored.date === dayKey() ? { date: stored.date, turns: stored.turns + 1 } : { date: dayKey(), turns: 1 }
    await save({ day })
  }

  const check = () => {
    if (location.pathname !== chat) {
      // A new chat gets its address after the first message; that is not a change of chat.
      if (chat !== '/new') turns = 0
      chat = location.pathname
    }
    const now = document.querySelector('[data-is-streaming="true"]') !== null

    if (now === isStreaming) return
    isStreaming = now
    if (now) onBusy()
    else onDone()
  }

  // Pages change many times a second while a reply arrives, so look at most three times a second.
  let pending = false
  const observer = new MutationObserver(() => {
    if (pending) return
    pending = true
    setTimeout(() => {
      pending = false
      check()
    }, 300)
  })

  observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-is-streaming'] })

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refresh(5 * MINUTE)
  })

  api.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local') return
    let isSetting = false

    for (const key of Object.keys(WEB_DEFAULTS)) {
      if (changes[key] === undefined) continue
      settings = { ...settings, [key]: changes[key].newValue ?? WEB_DEFAULTS[key] }
      isSetting = true
    }
    if (!isSetting) return
    bag = []
    text = greeting()
    draw()
  })

  // Outside <body>, so the page's own rendering never removes it.
  document.documentElement.append(root)
  draw()
  rest()
  if (!document.hidden) refresh(0)
}

start()
