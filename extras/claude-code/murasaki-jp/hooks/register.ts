import type { Register } from 'claude-code'

// How the words are written; murasaki-script changes this line.
//   kanji     考え中（かんがえちゅう）, with the reading
//   kana      かんがえちゅう, no kanji
//   hiragana  the same as kana here: none of these are loanwords
//   katakana  カンガエチュウ
const SCRIPT: string = 'kanji'

// While working: "<kanji>（<reading>）". Each main turn starts on a random word
// and moves to the next one every ROTATE_MS, so a long turn shows several.
const WORKING = [
  '考え中（かんがえちゅう）', '作業中（さぎょうちゅう）', '料理中（りょうりちゅう）',
  '瞑想中（めいそうちゅう）', '妄想中（もうそうちゅう）', '調合中（ちょうごうちゅう）',
  '錬成中（れんせいちゅう）', '発酵中（はっこうちゅう）', '探検中（たんけんちゅう）',
  '修行中（しゅぎょうちゅう）', '散歩中（さんぽちゅう）', '熟考中（じゅっこうちゅう）',
  '構想中（こうそうちゅう）', '解読中（かいどくちゅう）', '計算中（けいさんちゅう）',
  '醸造中（じょうぞうちゅう）', '煮込み中（にこみちゅう）', '焙煎中（ばいせんちゅう）',
  '書道中（しょどうちゅう）', '折り紙中（おりがみちゅう）', '編み物中（あみものちゅう）',
  '研究中（けんきゅうちゅう）', '工夫中（くふうちゅう）', 'ひらめき中（ひらめきちゅう）',
  'もぐもぐ中（もぐもぐちゅう）', 'わくわく中（わくわくちゅう）',
]

// The line that closes a turn ("Baked for 3s"): a past-tense verb.
const DONE = [
  '考えた（かんがえた）', '作った（つくった）', '煮込んだ（にこんだ）', '焼いた（やいた）',
  '磨いた（みがいた）', '編んだ（あんだ）', '醸した（かもした）', '書いた（かいた）',
  '解いた（といた）', '仕上げた（しあげた）',
]

function written(word: string): string {
  if (SCRIPT === 'kanji') return word
  const reading = word.replace(/^.*（(.*)）$/, '$1')
  if (SCRIPT !== 'katakana') return reading
  return reading.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60))
}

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
    const current = WORKING[(base + step) % WORKING.length]
    const word = current ? written(current) : e.props.word
    return next({ ...e, props: { ...e.props, word } })
  })

  // Seeded by the line's own duration, so an old line keeps its word on redraw.
  on('ui.render', { component: 'TurnDuration' }, ($, e, next) =>
    next({ ...e, props: { ...e.props, word: written(pick(DONE, e.props.word + e.props.durationMs)) } }),
  )
}
