// web-logic.js: the pure rules of the browser crab, tested without a browser.

export const WEB_DEFAULTS = { accent: 'orange', language: 'auto', wellbeing: true, breakEvery: '45' }

// Which organisation to ask about: the one the page last used, else the first that has chat.
export const pickOrg = (orgs, active) => {
  if (!Array.isArray(orgs)) return undefined
  const known = orgs.filter(o => typeof o?.uuid === 'string')
  const org = known.find(o => o.uuid === active) ?? known.find(o => o.capabilities?.includes?.('chat')) ?? known[0]

  return org?.uuid
}

// The usage reply is not a documented API, so anything unexpected is dropped rather than guessed at.
export const parseUsage = body =>
  ['five_hour', 'seven_day'].flatMap(kind => {
    const limit = body?.[kind]

    if (typeof limit?.utilization !== 'number' || !Number.isFinite(limit.utilization)) return []
    const at = typeof limit.resets_at === 'string' && !Number.isNaN(Date.parse(limit.resets_at)) ? limit.resets_at : undefined

    return [{ kind, percentUsed: Math.max(0, Math.round(limit.utilization)), resetsAt: at }]
  })

// A limit whose reset time has passed says nothing about now.
export const currentRates = (rates, now) => rates.filter(r => r.resetsAt === undefined || Date.parse(r.resetsAt) > now)

export const webMood = rates => {
  const top = Math.max(0, ...rates.map(r => r.percentUsed))

  return top >= 90 ? 'panic' : top >= 75 ? 'worried' : 'calm'
}

export const webLang = (setting, pageLang) => {
  if (setting === 'en' || setting === 'pl') return setting

  return String(pageLang ?? '').toLowerCase().startsWith('pl') ? 'pl' : 'en'
}

export const LONG_CHAT = 30
