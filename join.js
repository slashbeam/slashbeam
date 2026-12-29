// The page that an invitation leads to. What it needs to know is behind the # of the address, which a browser never sends anywhere.
const TEXTS = {}

const language = navigator.languages.map(code => code.slice(0, 2)).find(code => TEXTS[code]) ?? 'en'
const text = TEXTS[language]
Object.assign(document.documentElement, { lang: language, dir: language === 'ar' ? 'rtl' : 'ltr' })

const LETTERS = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'
/** An invitation has the form that src/core/invite.js of the app gives it: a code, and then the name of the project. The end of the code shows whether it's complete. */
async function read (said) {
  try { said = decodeURIComponent(said) } catch {} // it isn't a whole one
  const [invitation, code, name] = said.match(/^([0-9A-HJKMNP-TV-Z]{32})(?:-([\p{L}\p{N}\p{M}-]{0,100}))?(?![\p{L}\p{N}])/iu) ?? []
  if (!code) return {}
  const bits = [...code.toUpperCase()].map(letter => LETTERS.indexOf(letter).toString(2).padStart(5, '0')).join('')
  const bytes = Uint8Array.from(bits.match(/.{8}/g), eight => parseInt(eight, 2))
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', Uint8Array.of(...new TextEncoder().encode('slashbeam-code'), ...bytes.subarray(0, 16))))
  return bytes.subarray(16).every((byte, i) => byte === hash[i]) ? { invitation, name } : {}
}

async function show () {
  const { invitation, name } = await read(location.hash.slice(1))
  const isPhone = matchMedia('(hover: none) and (pointer: coarse)').matches
  const isMac = navigator.platform.startsWith('Mac') && !isPhone

  const [main] = document.getElementsByTagName('main')
  const [title, lead, steps, row, secret] = ['h1', '.lead', 'ol', '.row', '.secret'].map(what => main.querySelector(what))
  const label = name?.replaceAll('-', ' ').trim()
  document.title = `${invitation ? text.title : text.broken} – Slashbeam`
  title.textContent = !invitation ? text.broken : label ? text.named.replace('{}', () => label) : text.unnamed
  lead.textContent = invitation ? text.lead : text.again
  for (const part of [steps, row, secret]) part.hidden = !invitation
  if (!invitation) return

  steps.hidden = isPhone
  for (const [i, [heading, about, button]] of [[...text.get, isMac ? text.mac[0] : text.download], [...text.open, text.button]].entries()) {
    const step = steps.children[i]
    step.querySelector('h2').textContent = heading
    step.querySelector('p').textContent = about
    step.querySelector('a').textContent = button
  }
  if (isMac) steps.children[0].querySelector('a').href = text.mac[1]
  steps.children[1].querySelector('a').href = `slashbeam://join#${encodeURIComponent(invitation)}`
  row.querySelector('p').textContent = isPhone ? text.phone : text.stuck
  const copy = row.querySelector('button')
  copy.textContent = text.copy
  copy.onclick = async () => {
    await navigator.clipboard.writeText(`${location.href.split('#')[0]}#${encodeURI(invitation)}`)
    copy.textContent = text.copied
    setTimeout(() => { copy.textContent = text.copy }, 2000)
  }
  secret.textContent = text.secret
}
show()
addEventListener('hashchange', show)
