/* HSK 2 Notes flashcards: a port of Zilense's flashcards page (github.com/dsaad68/zilense).
   One card per HSK 3.0 sense, levels 1-9, progress kept in localStorage. Classic script, so it
   also runs when index.html is opened from disk. */
(function () {
'use strict'
const Progress = (function () {
const KEY = 'hsk2-flashcards-progress'
const MAX_RECENT = 8
const SCHEMA = 1

function _readRaw() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch (e) {
    return null // corrupt entry — caller treats as missing
  }
}

function load() {
  const raw = _readRaw()
  if (!raw || typeof raw !== 'object') return {}
  if (raw.schemaVersion === SCHEMA && raw.cards && typeof raw.cards === 'object') {
    return raw.cards
  }
  // Unknown/legacy shape: a wrapped {cards} or the bare cards map.
  return raw.cards && typeof raw.cards === 'object' ? raw.cards : raw
}

function save(cards) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ schemaVersion: SCHEMA, cards: cards || {} }))
  } catch (e) { /* quota / privacy mode — ignore */ }
}

// a card's id is the word string, so the storage key is just that
function id(word) { return String(word.id) }

function mark(word, result /* 'correct' | 'wrong' */) {
  const data = load()
  const k = id(word)
  if (!data[k]) data[k] = { correct: 0, wrong: 0, last: 0, lastResult: '', recent: [] }
  if (result === 'correct') data[k].correct++
  else if (result === 'wrong') data[k].wrong++
  data[k].last = Date.now()
  data[k].lastResult = result
  data[k].recent = (data[k].recent || []).concat(result).slice(-MAX_RECENT)
  save(data)
  return data[k]
}

function get(word) {
  const data = load()
  return data[id(word)] || { correct: 0, wrong: 0, last: 0, lastResult: '', recent: [] }
}

// ─── Filters & round building ──────────────────────────────────────
function filter(deck, type) {
  if (type === 'all' || !type) return deck.slice()
  const data = load()
  return deck.filter(function (w) {
    const s = data[id(w)]
    const seen = s && (s.correct + s.wrong) > 0
    if (type === 'unseen')     return !seen
    if (type === 'seen')       return seen
    if (type === 'wrong-ever') return seen && s.wrong > 0
    const wrongRecent = seen && (s.recent || []).slice(-3).indexOf('wrong') !== -1
    if (type === 'wrong-recent') return wrongRecent
    // still to learn: never reviewed, or missed in one of the last 3 tries
    if (type === 'unseen-wrong') return !seen || wrongRecent
    if (type === 'correct')    return seen && s.correct > s.wrong && s.lastResult === 'correct'
    return true
  })
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

function buildRound(deck, opts) {
  let pool = filter(deck, opts.source)
  if (pool.length === 0) return []
  if (opts.order !== 'sequential') pool = shuffle(pool.slice())
  if (opts.size && opts.size < pool.length) pool = pool.slice(0, opts.size)
  return pool
}

// ─── Aggregate stats ───────────────────────────────────────────────
function stats(deck) {
  const data = load()
  let seen = 0, correct = 0, wrong = 0, totalMarks = 0, totalWrong = 0
  deck.forEach(function (w) {
    const s = data[id(w)]
    if (!s) return
    const n = s.correct + s.wrong
    if (n === 0) return
    seen++
    totalMarks += n
    totalWrong += s.wrong
    if (s.correct > s.wrong) correct++
    else if (s.wrong > 0)    wrong++
  })
  return {
    total: deck.length,
    seen,
    unseen: deck.length - seen,
    correct,
    wrong,
    reviews: totalMarks,
    accuracy: totalMarks ? Math.round((100 * (totalMarks - totalWrong)) / totalMarks) : 0,
  }
}

function reset() { save({}) }

// ─── Export / import ───────────────────────────────────────────────
function exportJson() {
  return JSON.stringify({
    schemaVersion: SCHEMA,
    exportedAt: new Date().toISOString(),
    cards: load(),
  }, null, 2)
}

// Returns { ok, count, error? }. Replaces the store on success. Accepts the v1
// wrapper or a bare cards map. Keys are word strings (not numeric ids), so any
// non-empty key is accepted.
function importJson(text) {
  let parsed
  try { parsed = JSON.parse(text) }
  catch (e) { return { ok: false, error: 'invalid JSON' } }
  if (!parsed || typeof parsed !== 'object') return { ok: false, error: 'expected an object' }
  let cards
  if (parsed.schemaVersion === SCHEMA && parsed.cards) cards = parsed.cards
  else if (parsed.cards && typeof parsed.cards === 'object') cards = parsed.cards
  else cards = parsed
  const valid = {}
  let count = 0
  for (const k in cards) {
    if (!k) continue
    const c = cards[k]
    if (!c || typeof c !== 'object') continue
    valid[k] = {
      correct: Number(c.correct) || 0,
      wrong: Number(c.wrong) || 0,
      last: Number(c.last) || 0,
      lastResult: (c.lastResult === 'correct' || c.lastResult === 'wrong') ? c.lastResult : '',
      recent: Array.isArray(c.recent)
        ? c.recent.filter((x) => x === 'correct' || x === 'wrong').slice(-MAX_RECENT)
        : [],
    }
    count++
  }
  save(valid)
  return { ok: true, count }
}

  return { load, save, mark, get, filter, buildRound, stats, reset, exportJson, importJson }
})()


// ─── Theme ──────────────────────────────────────────────────────
const THEME_KEY = 'hsk2-flashcards-theme'
// The initial theme is set by the inline script in <head> (site theme unless chosen here).
function applyTheme(dark) {
  const html = document.documentElement
  if (dark) html.dataset.theme = 'dark'
  else delete html.dataset.theme
  updateToggleLabel()
}
function toggleTheme() {
  const dark = document.documentElement.dataset.theme !== 'dark'
  applyTheme(dark)
  try { localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light') } catch (e) {}
}
function updateToggleLabel() {
  const dark = document.documentElement.dataset.theme === 'dark'
  document.querySelectorAll('.theme-toggle .label').forEach((el) => {
    el.textContent = dark ? 'Dark' : 'Light'
  })
}

// ─── Screen routing ─────────────────────────────────────────────
function show(name) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'))
  document.getElementById('screen-' + name).classList.add('active')
  window.scrollTo({ top: 0, behavior: 'instant' })
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.querySelectorAll('.screen.active .seg-pill').forEach(updateSegIndicator)
    })
  })
}

// ─── Sliding seg-pill indicator ─────────────────────────────────
function updateSegIndicator(seg) {
  const checked = seg.querySelector('input[type="radio"]:checked')
  if (!checked) { seg.dataset.ready = 'false'; return }
  const label = checked.closest('label')
  if (!label || label.offsetWidth === 0) { seg.dataset.ready = 'false'; return }
  seg.style.setProperty('--ind-top', label.offsetTop + 'px')
  seg.style.setProperty('--ind-left', label.offsetLeft + 'px')
  seg.style.setProperty('--ind-width', label.offsetWidth + 'px')
  seg.style.setProperty('--ind-height', label.offsetHeight + 'px')
  seg.dataset.ready = 'true'
}
function initSegIndicators() {
  document.querySelectorAll('.seg-pill').forEach((seg) => {
    seg.dataset.ready = 'false'
    seg.querySelectorAll('input[type="radio"]').forEach((input) => {
      input.addEventListener('change', () => updateSegIndicator(seg))
    })
    updateSegIndicator(seg)
  })
}
let segResizeTimer = 0
addEventListener('resize', () => {
  clearTimeout(segResizeTimer)
  segResizeTimer = setTimeout(() => {
    document.querySelectorAll('.seg-pill').forEach(updateSegIndicator)
  }, 60)
})

// ─── Toast ──────────────────────────────────────────────────────
let toastTimer = 0
function toast(msg, kind) {
  const el = document.getElementById('toast')
  el.className = 'toast show' + (kind ? ' ' + kind : '')
  el.textContent = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => el.classList.remove('show'), 1100)
}

// ─── Small file-download helper (Blob + <a download>) ───────────
function downloadText(filename, text, mime) {
  const blob = new Blob([text], { type: mime || 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 0)
}
function dateStr() { return new Date().toISOString().slice(0, 10) }

// ============================================================
// DECK BUILDING
// ============================================================
// A card is { id, w, p, m }: id (== the word) keys progress; w/p/m drive the UI.
let ALL = [] // the current deck

// every HSK sense, { word: [{ lvl, pos, def, py }] }, from the compact rows in hsk-senses.js
let SENSES = null
function allHskSenses() {
  if (!SENSES) {
    SENSES = {}
    const rows = window.HSK_SENSES || {}
    for (const w of Object.keys(rows)) SENSES[w] = rows[w].map((r) => ({ lvl: r[0], pos: r[1], def: r[2], py: r[3], ls: r[4] || null, extra: r[5] === 1, book: r[5] === 2 }))
  }
  return SENSES
}

// one flashcard for a single HSK sense. Meaning, pinyin and POS all come straight
// from the HSK vocab list (the `s` sense); CC-CEDICT is only a pinyin fallback for
// the rare sense whose list row had no pinyin. `idx` is the sense's position among
// the word's picked senses — null when the word contributes a single card, so its
// id stays the plain word.
// how a word is written on the card when the list's form is not the usual one
const SHOW_AS = { '点儿': '(一)点儿' }
function senseCard(w, s, idx, ambig) {
  return {
    id: idx == null ? w : `${w}#${idx}`,
    w: SHOW_AS[w] || w,
    p: s.py || '',
    m: s.def,
    pos: s.pos || '',
    ls: s.ls || null, // textbook lesson(s), HSK 1, HSK 2 and HSK 3 only
    extra: !!s.extra, // ★ word: taught in that level's textbook but not on its list
    ambig, // word has more than one meaning in this deck → POS shown on the front to disambiguate
  }
}

// band rank of a sense's level ('7-9' -> 7)
function senseRank(s) { return s.lvl === '7-9' ? 7 : Number(s.lvl) }

// build the deck for a deck value: 'hsk1'..'hsk7' (7 ⇒ 7–9).
// HSK decks are built ENTIRELY from the HSK vocab lists (no CC-CEDICT gating), one
// CARD PER SENSE — a word with two meanings at a band (花 [verb] spend / [noun]
// flower) becomes two cards — so the deck size equals the vocab list's row count.
// `setup.scope` picks 'exact' (senses at just this level) or 'cumulative' (every
// sense up to this level).
async function buildDeck(deckId) {
  const band = Number(String(deckId).replace('hsk', '')) || 1
  const exactLabel = band === 7 ? '7-9' : String(band)
  const senses = allHskSenses()
  const cards = []
  for (const w of Object.keys(senses)) {
    const picked = senses[w].filter((s) =>
      setup.scope === 'cumulative' ? senseRank(s) <= band : String(s.lvl) === exactLabel
    )
    // multiCard → the word yields >1 card (needs unique ids). posAmbig → those
    // cards differ in POS, so showing the POS on the front actually disambiguates
    // which meaning is being asked (花 verb/noun yes; 得 particle/particle no).
    const multiCard = picked.length > 1
    const posAmbig = new Set(picked.map((s) => s.pos || '')).size > 1
    picked.forEach((s, i) => cards.push(senseCard(w, s, multiCard ? i : null, posAmbig)))
  }
  return lessonPicker() && setup.lesson !== 'all' ? cards.filter(inLesson) : cards
}

// ─── Lesson filter (just HSK 1 / 2 / 3) ──────────────────────────
// The lesson picker only exists for the HSK 1, HSK 2 and HSK 3 words (just that level, not
// "up to"), because those are the words the three textbooks' word lists give lessons for.
const LESSON_COUNT = { hsk1: 15, hsk2: 15, hsk3: 18 }
function lessonCount() { return LESSON_COUNT[setup.deck] || 15 }
function lessonPicker() { return setup.deck in LESSON_COUNT && setup.scope === 'exact' }
// "Just lesson n": the word is taught in lesson n (a few are taught in two lessons).
// "Up to lesson n": it was first taught in lesson n or earlier. Words the book gives
// no lesson for only show under "All".
function inLesson(card) {
  if (!card.ls || !card.ls.length) return false
  return setup.lessonMode === 'upto' ? card.ls[0] <= setup.lesson : card.ls.includes(setup.lesson)
}
function renderLessonRow() {
  const row = document.getElementById('lesson-row')
  const show = lessonPicker()
  row.hidden = !show
  if (!show) return
  const slider = document.getElementById('lesson-slider')
  const wrap = document.getElementById('lesson-slider-wrap')
  const LESSONS = lessonCount()
  // the books have different lesson counts: (re)draw the ticks when the deck's count changes
  if (slider.dataset.ticks !== String(LESSONS)) {
    slider.dataset.ticks = LESSONS
    slider.max = LESSONS
    const ticks = document.getElementById('lesson-ticks')
    ticks.textContent = ''
    for (let n = 1; n <= LESSONS; n++) {
      const t = document.createElement('span')
      t.textContent = n
      t.style.left = `calc(var(--thumb) / 2 + (100% - var(--thumb)) * ${(n - 1) / (LESSONS - 1)})`
      t.dataset.n = n
      ticks.appendChild(t)
    }
  }
  if (!slider.dataset.ready) {
    slider.dataset.ready = '1'
    slider.addEventListener('input', async () => {
      setup.lesson = Number(slider.value)
      ALL = await buildDeck(setup.deck)
      goHome()
    })
    document.getElementById('lesson-all').addEventListener('click', async () => {
      setup.lesson = 'all'
      ALL = await buildDeck(setup.deck)
      goHome()
    })
  }
  const all = setup.lesson === 'all'
  document.getElementById('lesson-all').setAttribute('aria-pressed', String(all))
  if (!all) slider.value = setup.lesson
  const n = all ? Number(slider.value) : setup.lesson
  wrap.classList.toggle('is-all', all) // not narrowing the deck yet: show the slider dimmed
  wrap.classList.toggle('is-upto', !all && setup.lessonMode === 'upto')
  wrap.style.setProperty('--pct', `${((n - 1) / (LESSONS - 1)) * 100}%`)
  document.getElementById('lesson-value').textContent = all ? 'Drag to pick a lesson' : (setup.lessonMode === 'upto' ? `Lessons 1 to ${n}` : `Lesson ${n}`)
  document.querySelectorAll('#lesson-ticks span').forEach((t) => {
    const k = Number(t.dataset.n)
    t.classList.toggle('on', !all && (k === n || (setup.lessonMode === 'upto' && k < n)))
  })
  // the "Just / Up to" pill only means something once a lesson is picked
  document.getElementById('lesson-mode').style.display = setup.lesson === 'all' ? 'none' : ''
  requestAnimationFrame(() => updateSegIndicator(document.getElementById('lesson-mode')))
}

async function selectDeck(deckId) {
  setup.deck = deckId
  // a lesson picked in the HSK 3 book (18 lessons) may not exist in the next book
  if (setup.lesson !== 'all' && setup.lesson > lessonCount()) setup.lesson = lessonCount()
  ALL = await buildDeck(deckId)
  goHome()
}

function deckBandLabel() {
  return setup.deck === 'hsk7' ? '7–9' : setup.deck.replace('hsk', '')
}
function refreshDeckHint() {
  const el = document.getElementById('deck-hint')
  const scope = setup.scope === 'cumulative' ? `up to HSK ${deckBandLabel()}` : `HSK ${deckBandLabel()}`
  let lesson = ''
  if (lessonPicker() && setup.lesson !== 'all') {
    lesson = setup.lessonMode === 'upto' ? ` · up to lesson ${setup.lesson}` : ` · lesson ${setup.lesson}`
  }
  const extras = ALL.filter((c) => c.extra).length
  const star = extras ? ` · incl. ${extras} ★` : ''
  el.textContent = `${ALL.length} cards ${setup.scope === 'cumulative' ? '' : 'in '}${scope}${lesson}${star}`
}

// ============================================================
// HOME / SETUP
// ============================================================
const setup = {
  deck: 'hsk2',
  scope: 'exact', // 'exact' (just this level) | 'cumulative' (up to this level)
  lesson: 'all', // HSK 1, 2 or 3, just that level: 'all' | 1..15 (1..18 for HSK 3)
  lessonMode: 'exact', // 'exact' (just lesson n) | 'upto' (lessons 1..n)
  source: 'all', // 'all' | 'unseen' | 'unseen-wrong' | 'wrong-recent' | 'wrong-ever'
  size: 20, // number | 'all'
  qmode: 'character',
  pinyin: true,
  pos: false, // show part of speech with the meaning
  order: 'random',
}

function refreshHomeStats() {
  const s = Progress.stats(ALL)
  document.getElementById('hs-seen').textContent = s.seen
  document.getElementById('hs-correct').textContent = s.correct
  document.getElementById('hs-wrong').textContent = s.wrong
  document.getElementById('hs-unseen').textContent = s.unseen
  document.getElementById('hs-acc').textContent = s.reviews ? s.accuracy + ' %' : '— %'
}

function effectiveSourceType() { return setup.source }
function poolSize() { return Progress.filter(ALL, effectiveSourceType()).length }

function refreshPoolHelp() {
  const n = poolSize()
  const labels = {
    all: 'words available',
    unseen: 'unseen words available',
    'unseen-wrong': 'unseen or recently missed available',
    'wrong-recent': 'recently missed available',
    'wrong-ever': 'ever-missed available',
  }
  document.getElementById('pool-count').textContent = `${n} ${labels[effectiveSourceType()] || 'words available'}`
  refreshSummary()
}

function refreshSummary() {
  const n = poolSize()
  const sizeShown = setup.size === 'all' ? n : Math.min(setup.size, n)
  const direction = setup.qmode === 'character' ? 'character → meaning' : 'meaning → character'
  const orderTxt = setup.order === 'random' ? 'random' : 'sequential'
  const pinyinTxt = setup.qmode === 'character' && setup.pinyin ? ', pinyin on top' : ''
  document.getElementById('round-summary').innerHTML =
    `<strong>${sizeShown} cards</strong> in ${orderTxt} order, ${direction}${pinyinTxt}`
  document.getElementById('start-btn').disabled = n === 0
}

function goHome() {
  show('home')
  renderLessonRow()
  refreshDeckHint()
  refreshHomeStats()
  refreshPoolHelp()
}

// Deck — custom dropdown (themed replacement for the native <select>)
function initDeckDropdown() {
  const dd = document.getElementById('deck-dd')
  const btn = document.getElementById('deck-dd-btn')
  const menu = document.getElementById('deck-dd-menu')
  const labelEl = document.getElementById('deck-dd-label')
  const opts = [...menu.querySelectorAll('.dropdown-opt')]
  let activeIdx = 0

  function setActive(i) {
    activeIdx = (i + opts.length) % opts.length
    opts.forEach((o, j) => o.classList.toggle('active', j === activeIdx))
    opts[activeIdx].scrollIntoView({ block: 'nearest' })
  }
  function isOpen() { return menu.classList.contains('open') }
  function open() {
    menu.classList.add('open'); btn.setAttribute('aria-expanded', 'true')
    const sel = opts.findIndex((o) => o.getAttribute('aria-selected') === 'true')
    setActive(sel < 0 ? 0 : sel)
    menu.focus()
    document.addEventListener('pointerdown', onDocDown, true)
  }
  function close() {
    menu.classList.remove('open'); btn.setAttribute('aria-expanded', 'false')
    document.removeEventListener('pointerdown', onDocDown, true)
  }
  function onDocDown(e) { if (!dd.contains(e.target)) close() }
  function choose(opt) {
    opts.forEach((o) => o.setAttribute('aria-selected', String(o === opt)))
    labelEl.textContent = opt.textContent
    close(); btn.focus()
    selectDeck(opt.dataset.value)
  }

  btn.addEventListener('click', () => (isOpen() ? close() : open()))
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open() }
  })
  opts.forEach((o) => o.addEventListener('click', () => choose(o)))
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { close(); btn.focus() }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setActive(activeIdx + 1) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(activeIdx - 1) }
    else if (e.key === 'Home') { e.preventDefault(); setActive(0) }
    else if (e.key === 'End') { e.preventDefault(); setActive(opts.length - 1) }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(opts[activeIdx]) }
  })
}
initDeckDropdown()
// Level scope (HSK decks): rebuild the deck for the new exact/cumulative choice
document.querySelectorAll('input[name="scope"]').forEach((r) => {
  r.addEventListener('change', async () => {
    setup.scope = r.value
    ALL = await buildDeck(setup.deck)
    goHome()
  })
})
// Lesson mode: just lesson n / up to lesson n
document.querySelectorAll('input[name="lmode"]').forEach((r) => {
  r.addEventListener('change', async () => {
    setup.lessonMode = r.value
    ALL = await buildDeck(setup.deck)
    goHome()
  })
})
// Source pool radios
document.querySelectorAll('input[name="source"]').forEach((r) => {
  r.addEventListener('change', () => { setup.source = r.value; refreshPoolHelp() })
})
// Size chips
document.querySelectorAll('#size-row .size-chip').forEach((c) => {
  c.addEventListener('click', () => {
    document.querySelectorAll('#size-row .size-chip').forEach((x) => x.setAttribute('aria-pressed', 'false'))
    c.setAttribute('aria-pressed', 'true')
    document.getElementById('size-custom').value = ''
    setup.size = c.dataset.size === 'all' ? 'all' : parseInt(c.dataset.size, 10)
    refreshSummary()
  })
})
document.getElementById('size-custom').addEventListener('input', (e) => {
  const n = parseInt(e.target.value, 10)
  if (Number.isFinite(n) && n > 0) {
    document.querySelectorAll('#size-row .size-chip').forEach((x) => x.setAttribute('aria-pressed', 'false'))
    setup.size = n
  }
  refreshSummary()
})
// Question mode / order / pinyin
document.querySelectorAll('input[name="qmode"]').forEach((r) => {
  r.addEventListener('change', () => { setup.qmode = r.value; refreshSummary() })
})
document.querySelectorAll('input[name="order"]').forEach((r) => {
  r.addEventListener('change', () => { setup.order = r.value; refreshSummary() })
})
document.getElementById('setup-pinyin').addEventListener('change', (e) => {
  setup.pinyin = e.target.checked
  refreshSummary()
})
document.getElementById('setup-pos').addEventListener('change', (e) => {
  setup.pos = e.target.checked
  refreshSummary()
})
// Start round
document.getElementById('start-btn').addEventListener('click', () => startRound())

// ─── Data row · JSON export / import / reset ────────────────────
document.getElementById('export-btn').addEventListener('click', () => {
  downloadText(`hsk2-flashcards-${dateStr()}.json`, Progress.exportJson(), 'application/json')
  toast('Progress exported', 'ok')
})
document.getElementById('import-btn').addEventListener('click', () => {
  document.getElementById('import-input').click()
})
document.getElementById('import-input').addEventListener('change', async (e) => {
  const file = e.target.files[0]
  if (!file) return
  const text = await file.text()
  e.target.value = '' // allow re-importing the same file
  if (!confirm('Importing will replace your flashcard progress. Continue?')) return
  const result = Progress.importJson(text)
  if (result.ok) {
    toast(`Imported ${result.count} cards`, 'ok')
    refreshHomeStats()
    refreshPoolHelp()
  } else {
    toast('Import failed: ' + result.error, 'wrong')
  }
})
document.getElementById('reset-btn').addEventListener('click', () => {
  if (!confirm('Reset all flashcard progress? This cannot be undone.')) return
  Progress.reset()
  refreshHomeStats()
  refreshPoolHelp()
  toast('Progress reset', '')
})

// ============================================================
// ROUND
// ============================================================
const round = {
  cards: [],
  index: 0,
  marks: [], // parallel array: 'correct' | 'wrong' | undefined
  revealed: false,
}

function startRound(customCards) {
  const cards = customCards || Progress.buildRound(ALL, {
    source: effectiveSourceType(),
    size: setup.size === 'all' ? null : setup.size,
    order: setup.order,
  })
  if (cards.length === 0) {
    toast('Pool is empty — pick a different deck or source', 'wrong')
    return
  }
  round.cards = cards
  round.index = 0
  round.marks = new Array(cards.length)
  round.revealed = false
  document.getElementById('round-meta').textContent =
    `${cards.length} cards · ${effectiveSourceType().replace('-', ' ')}`
  show('round')
  renderRound()
}

function setAll(selector, text) {
  document.querySelectorAll(selector).forEach((el) => { el.textContent = text })
}

function renderRound() {
  const card = round.cards[round.index]

  // Last-result badge · same on both faces
  const stat = Progress.get(card)
  const totalMarks = stat.correct + stat.wrong
  let resCls = 'none', resText = ''
  if (totalMarks > 0) {
    resCls = stat.lastResult === 'wrong' ? 'wrong' : 'correct'
    resText = `${stat.correct}✓ ${stat.wrong}✗`
  }
  document.querySelectorAll('.card .result').forEach((el) => {
    el.classList.remove('none', 'correct', 'wrong')
    el.classList.add(resCls)
    el.textContent = resText
  })

  // Pinyin on top · character mode + toggle on
  const showPinyinTop = setup.qmode === 'character' && setup.pinyin
  document.querySelectorAll('.card .pinyin').forEach((el) => {
    el.textContent = card.p || ''
    el.classList.toggle('hidden', !showPinyinTop)
  })

  // Part of speech. The "Show POS" toggle controls the ANSWER (back) face. On the
  // QUESTION (front) face it is shown only for words that have more than one meaning
  // in this deck, so you know which sense the card is asking for.
  const showPosBack = setup.pos && !!card.pos
  const showPosFront = !!card.ambig && !!card.pos

  // Front face · question
  const qChar = document.getElementById('q-text-char')
  const qMean = document.getElementById('q-text-mean')
  const qCharPos = document.getElementById('q-char-pos')
  if (setup.qmode === 'character') {
    qChar.textContent = card.w; qChar.hidden = false; qMean.hidden = true
    qCharPos.textContent = card.pos || ''; qCharPos.hidden = !showPosFront
  } else {
    document.getElementById('q-text-mean-text').textContent = card.m
    const qPos = document.getElementById('q-text-pos')
    qPos.textContent = card.pos || ''; qPos.hidden = !showPosFront
    qMean.hidden = false; qChar.hidden = true; qCharPos.hidden = true
  }

  // Back face · answer
  document.getElementById('a-char').textContent = card.w
  document.getElementById('a-pinyin').textContent = card.p || ''
  document.getElementById('a-mean-text').textContent = card.m
  const aPos = document.getElementById('a-pos')
  aPos.textContent = card.pos || ''; aPos.hidden = !showPosBack
  document.getElementById('a-char').style.display = ''
  document.getElementById('a-mean').style.display = ''
  document.getElementById('a-pinyin').style.display = showPinyinTop ? 'none' : ''

  // Progress + counter
  setAll('.card .progress', `${round.index + 1} / ${round.cards.length}`)
  setAll('.card .card-counter', `Card ${round.index + 1}${card.extra ? ' · ★ textbook extra' : ''}`)

  // Hint · only after the card is marked, pointing at the next-card key
  const marked = round.marks[round.index]
  let hint = ''
  if (marked === 'correct') hint = 'Marked Got it ✓ — press space for next'
  else if (marked === 'wrong') hint = 'Marked Missed it ✗ — press space for next'
  setAll('.card .hint', hint)

  document.getElementById('card').classList.toggle('revealed', round.revealed)
  document.getElementById('reveal-btn').textContent = round.revealed ? 'Hide' : 'Reveal'
}

function reveal() { round.revealed = true; renderRound() }
function toggleReveal() { round.revealed = !round.revealed; renderRound() }

function snapToNewCard(updateState) {
  const cardEl = document.getElementById('card')
  cardEl.classList.add('no-flip')
  updateState()
  round.revealed = false
  renderRound()
  requestAnimationFrame(() => {
    requestAnimationFrame(() => { cardEl.classList.remove('no-flip') })
  })
}
function nextCard() {
  if (round.index >= round.cards.length - 1) return finishRound()
  if (round.revealed) {
    const cardEl = document.getElementById('card')
    cardEl.classList.add('flipping-next')
    round.revealed = false
    cardEl.classList.remove('revealed')
    document.getElementById('reveal-btn').textContent = 'Reveal'
    setTimeout(() => { round.index++; renderRound() }, 350)
    setTimeout(() => { cardEl.classList.remove('flipping-next') }, 750)
  } else {
    snapToNewCard(() => { round.index++ })
  }
}
function markCard(result, advance) {
  if (round.marks[round.index]) {
    toast('Already marked — press space for next', '')
    return
  }
  if (!round.revealed) round.revealed = true
  const card = round.cards[round.index]
  Progress.mark(card, result)
  round.marks[round.index] = result
  toast(result === 'correct' ? 'Got it ✓' : 'Missed it ✗', result === 'correct' ? 'ok' : 'wrong')
  renderRound()
  if (advance) setTimeout(nextCard, 450)
}

document.getElementById('card').addEventListener('click', (e) => {
  if (e.target.closest('button')) return
  toggleReveal()
})
document.getElementById('reveal-btn').addEventListener('click', (e) => { e.stopPropagation(); toggleReveal() })
document.getElementById('btn-correct').addEventListener('click', (e) => { e.stopPropagation(); markCard('correct', true) })
document.getElementById('btn-wrong').addEventListener('click', (e) => { e.stopPropagation(); markCard('wrong', true) })
document.getElementById('abandon-btn').addEventListener('click', () => finishRound())

addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select')) return
  if (!document.getElementById('screen-round').classList.contains('active')) return
  if ((e.key === ' ' || e.code === 'Space') && e.shiftKey) {
    e.preventDefault()
    markCard('wrong')
  } else if (e.key === ' ' || e.code === 'Space') {
    e.preventDefault()
    if (!round.revealed) reveal()
    else if (!round.marks[round.index]) markCard('correct')
    else nextCard()
  } else if (e.key === 'Backspace') {
    e.preventDefault()
    markCard('wrong')
  }
})

// ============================================================
// RESULTS
// ============================================================
function finishRound() {
  const okList = []
  const wrongList = []
  round.cards.forEach((c, i) => {
    if (round.marks[i] === 'correct') okList.push(c)
    else if (round.marks[i] === 'wrong') wrongList.push(c)
  })
  const marked = okList.length + wrongList.length
  const pct = marked ? Math.round((100 * okList.length) / marked) : 0

  document.getElementById('r-correct').textContent = okList.length
  document.getElementById('r-total').textContent = round.cards.length
  document.getElementById('r-pct').textContent = marked ? pct + ' %' : '— %'

  let headline = 'Nice work.'
  if (marked === 0) headline = 'Round abandoned.'
  else if (pct >= 90) headline = 'Excellent.'
  else if (pct >= 75) headline = 'Solid run.'
  else if (pct >= 50) headline = 'Keep going.'
  else if (pct > 0) headline = 'These need another pass.'
  document.getElementById('r-headline').textContent = headline
  document.getElementById('r-subhead').textContent =
    marked === 0 ? 'No marks recorded this round.'
                 : `${okList.length} of ${marked} marked cards correct on this pass.`

  function renderList(elId, emptyId, items) {
    const ul = document.getElementById(elId)
    const empty = document.getElementById(emptyId)
    ul.innerHTML = ''
    if (items.length === 0) { ul.hidden = true; empty.hidden = false; return }
    ul.hidden = false; empty.hidden = true
    items.forEach((c) => {
      const li = document.createElement('li')
      const word = document.createElement('span'); word.className = 'word'; word.textContent = c.w
      const py = document.createElement('span'); py.className = 'py'; py.textContent = c.p || ''
      word.appendChild(py)
      const meaning = document.createElement('span'); meaning.className = 'meaning'; meaning.textContent = c.m || ''
      li.appendChild(word)
      li.appendChild(meaning)
      ul.appendChild(li)
    })
  }
  renderList('r-ok-list', 'r-ok-empty', okList)
  renderList('r-wrong-list', 'r-wrong-empty', wrongList)

  document.getElementById('again-btn').disabled = wrongList.length === 0
  round._wrongSet = wrongList

  show('results')
}

document.getElementById('again-btn').addEventListener('click', () => {
  if (!round._wrongSet || round._wrongSet.length === 0) return
  startRound(round._wrongSet.slice())
})
document.getElementById('new-btn').addEventListener('click', () => goHome())
document.getElementById('home-btn').addEventListener('click', () => goHome())
document.getElementById('results-home-btn').addEventListener('click', () => goHome())

// The browser can restore the setup controls a page was left with (reload, or a phone
// reopening a closed tab), while `setup` starts from its defaults. Copy what the controls
// show into `setup`; returns true when anything changed.
function syncSetupFromControls() {
  const radio = (name) => (document.querySelector(`input[name="${name}"]:checked`) || {}).value
  const next = {
    scope: radio('scope') || setup.scope,
    lessonMode: radio('lmode') || setup.lessonMode,
    source: radio('source') || setup.source,
    order: radio('order') || setup.order,
    qmode: radio('qmode') || setup.qmode,
    pinyin: document.getElementById('setup-pinyin').checked,
    pos: document.getElementById('setup-pos').checked,
  }
  const custom = parseInt(document.getElementById('size-custom').value, 10)
  if (Number.isFinite(custom) && custom > 0) {
    next.size = custom
    document.querySelectorAll('#size-row .size-chip').forEach((x) => x.setAttribute('aria-pressed', 'false'))
  }
  const changed = Object.keys(next).some((k) => next[k] !== setup[k])
  Object.assign(setup, next)
  return changed
}

// ============================================================
// BOOT
// ============================================================
document.querySelector('.theme-toggle').addEventListener('click', toggleTheme)
updateToggleLabel()

;(async function boot() {
  if (!window.HSK_SENSES) {
    document.getElementById('loading-title').textContent = 'Could not load the vocabulary'
    document.getElementById('loading-sub').textContent = 'Reload the page to try again.'
    return
  }
  initSegIndicators()
  syncSetupFromControls()
  const initialOpt = document.querySelector('#deck-dd-menu .dropdown-opt[aria-selected="true"]')
  await selectDeck(initialOpt ? initialOpt.dataset.value : 'hsk2')
  // Some browsers (mobile ones especially, when a closed tab is reopened) put the radios back
  // only after this script has run. Read them again once the page has loaded, and rebuild if
  // they changed, so the counts match what the controls show.
  const resync = async () => {
    if (!syncSetupFromControls()) return
    ALL = await buildDeck(setup.deck)
    goHome()
    document.querySelectorAll('.seg-pill').forEach((p) => updateSegIndicator(p))
  }
  if (document.readyState === 'complete') setTimeout(resync, 0)
  else window.addEventListener('load', () => setTimeout(resync, 0), { once: true })
  window.addEventListener('pageshow', (e) => { if (e.persisted) resync() })
})()

})()
