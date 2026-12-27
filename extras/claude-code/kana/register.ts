import type { Register } from 'claude-code'

// While working: a word in hiragana. Each main turn starts on a random word
// and moves to the next one every ROTATE_MS, so a long turn shows several.
const WORKING = [
  'かんがえちゅう', 'さぎょうちゅう', 'りょうりちゅう',
  'めいそうちゅう', 'もうそうちゅう', 'ちょうごうちゅう',
  'れんせいちゅう', 'はっこうちゅう', 'たんけんちゅう',
  'しゅぎょうちゅう', 'さんぽちゅう', 'じゅっこうちゅう',
  'こうそうちゅう', 'かいどくちゅう', 'けいさんちゅう',
  'じょうぞうちゅう', 'にこみちゅう', 'ばいせんちゅう',
  'しょどうちゅう', 'おりがみちゅう', 'あみものちゅう',
  'けんきゅうちゅう', 'くふうちゅう', 'ひらめきちゅう',
  'もぐもぐちゅう', 'わくわくちゅう',
]

// The line that closes a turn ("Baked for 3s"): a past-tense verb.
const DONE = [
  'かんがえた', 'つくった', 'にこんだ', 'やいた',
  'みがいた', 'あんだ', 'かもした', 'かいた',
  'といた', 'しあげた',
]

function pick(list: string[], seed: string): string {
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0
  return list[h % list.length] ?? seed
}

const ROTATE_MS = 15000
let turnSeed = String(Math.random())
let turnStart = Date.now()

export const register: Register = on => {
  on('turn.start', ($, e, next) => {
    if (e.agentId === undefined) {
      turnSeed = String(Math.random())
      turnStart = Date.now()
    }
    return next(e)
  })

  on('ui.render', { component: 'Spinner' }, ($, e, next) => {
    const base = WORKING.indexOf(pick(WORKING, e.props.word + turnSeed))
    const step = Math.floor((Date.now() - turnStart) / ROTATE_MS)
    const word = WORKING[(base + step) % WORKING.length] ?? e.props.word
    return next({ ...e, props: { ...e.props, word } })
  })

  // Seeded by the line's own duration, so an old line keeps its word on redraw.
  on('ui.render', { component: 'TurnDuration' }, ($, e, next) =>
    next({ ...e, props: { ...e.props, word: pick(DONE, e.props.word + e.props.durationMs) } }),
  )
}
