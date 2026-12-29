// The beam at the top of the page: on one side of it is the LaTeX source, on the other the finished page.
// It follows the mouse as far as the next link, and a finger can drag it, but it never catches a click. When somebody scrolls, it moves all the way to one side, while the screen
// stays in place. Then all of it has the colour of what follows, and there is no edge between them.
// On a Mac, the download is the one for the Mac. An iPad says that it is one, too, but it has a screen to touch.
document.documentElement.classList.toggle('on-mac', navigator.platform.startsWith('Mac') && navigator.maxTouchPoints < 2)

const hero = document.querySelector('.hero')
const [stage, beam] = ['.stage', '.beam'].map(part => hero?.querySelector(part))
const REST = 50 // where it is when nobody moves it, in percent from the side where people start to read
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const dark = matchMedia('(prefers-color-scheme: dark)')

let now = REST
let aim = REST // where somebody wants it who doesn't scroll
let passed = 0 // how much of the way they have scrolled, from 0 to 1
let last = 0 // when it was drawn, while it moves
let speed = 7

/** Where it should be. */
function goal () {
  const part = passed * passed * (3 - 2 * passed)
  return aim + ((dark.matches ? 100 : 0) - aim) * part
}

function draw () {
  hero.style.setProperty('--beam', `${now}%`)
  beam.ariaValueNow = String(Math.round(now))
}
function move (time) {
  const seconds = last ? Math.min(time - last, 50) / 1000 : 1 / 60
  const to = goal()
  now += (to - now) * (1 - Math.exp(-speed * seconds))
  if (Math.abs(to - now) < 0.05) now = to
  last = now === to ? 0 : time
  draw()
  if (last) requestAnimationFrame(move)
}
function go (to, faster = 7) {
  aim = Math.min(100, Math.max(0, to))
  speed = faster
  if (calm) now = goal()
  if (!last) requestAnimationFrame(move)
}
const placeOf = ({ clientX }) => {
  const { left, right, width } = hero.getBoundingClientRect()
  return (document.dir === 'rtl' ? right - clientX : clientX - left) / width * 100
}

/** Spaces the letters of the source so that each word is as wide as on the finished page, and both read well where they meet. */
function fit () {
  if (document.documentElement.lang === 'ar') return // those letters touch each other
  const sheets = [...hero.querySelectorAll('.sheet')].map(sheet => [...sheet.querySelectorAll('.word')])
  const range = document.createRange()
  const widthOf = part => { range.selectNodeContents(part); return range.getBoundingClientRect().width }
  for (const [i, { firstChild: source, lastChild: page }] of sheets[0].entries()) {
    if (source.querySelector('em')) continue // a command is as long as it is
    const each = (widthOf(page) - widthOf(source)) / source.textContent.length / parseFloat(getComputedStyle(source).fontSize)
    for (const words of sheets) words[i].firstChild.style.letterSpacing = `${Math.min(each, 0.16)}em`
  }
}

if (hero) {
  document.fonts.ready.then(fit)
  let dragging = false
  hero.addEventListener('pointermove', event => {
    if (dragging || (event.pointerType === 'mouse' && !calm && !event.target.closest('a'))) go(placeOf(event), dragging ? 40 : 7)
  })
  hero.addEventListener('pointerleave', () => { if (!dragging) go(REST, 4) })
  hero.addEventListener('pointerdown', ({ clientX }) => {
    const { left, right } = beam.getBoundingClientRect()
    dragging = clientX > left && clientX < right
  })
  for (const name of ['pointerup', 'pointercancel']) addEventListener(name, () => { dragging = false })
  beam.addEventListener('keydown', ({ key }) => {
    const step = { ArrowLeft: -5, ArrowRight: 5 }[key]
    if (step) go(aim + (document.dir === 'rtl' ? -step : step))
  })
  const scroll = () => {
    const way = hero.offsetHeight - stage.offsetHeight
    passed = way > 0 ? Math.min(1, Math.max(0, scrollY / way)) : 0
    hero.style.setProperty('--passed', passed)
    go(aim, 16)
  }
  if (!calm) {
    addEventListener('scroll', scroll, { passive: true })
    addEventListener('resize', scroll)
    dark.addEventListener('change', scroll)
    if (scrollY > 0) { // somebody comes back to where they were
      scroll()
      now = goal()
      draw()
    } else { // at first there is only the source, and then the beam comes in
      now = 100
      draw()
      setTimeout(() => { if (aim === REST && !passed) go(REST, 2.6) }, 350)
    }
  }
}

// Further down it goes on, as far as somebody has read. And towards the end of the page it gets dark.
const [parts, leaving] = ['.parts', '.leaving'].map(part => document.querySelector(part))
if (parts) {
  const look = () => {
    const { top, height } = parts.getBoundingClientRect()
    if (!calm) parts.style.setProperty('--drawn', Math.min(1, Math.max(0, (innerHeight * 0.66 - top) / height)))
    document.documentElement.classList.toggle('dusk', leaving.getBoundingClientRect().top < innerHeight * 0.62)
  }
  addEventListener('scroll', look, { passive: true })
  addEventListener('resize', look)
  look()
}

// Further down, three people write in one text, once somebody gets there.
const seen = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue
    for (const typed of target.querySelectorAll('.typed')) typed.style.setProperty('--width', `${typed.firstChild.offsetWidth}px`)
    target.classList.add('seen')
    seen.unobserve(target)
  }
}, { threshold: 0.6 })
if (!calm) {
  for (const figure of document.querySelectorAll('.writing')) {
    figure.classList.add('waiting')
    seen.observe(figure)
  }
}
