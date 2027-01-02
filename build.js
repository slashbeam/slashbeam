// Puts the website together in docs/, which is the folder that GitHub Pages shows: node build.js <version of the app>
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import { isSigned } from '../slashbeam/src/core/news.js'
import ar from '../slashbeam/src/shared/languages/ar.js'
import fr from '../slashbeam/src/shared/languages/fr.js'
import texts, { PACKAGES } from './texts.js'

/** What the apps get to know about their newest version. Once sign.js in the app's folder has signed the installer, that is enough for them to install it. */
async function about (version) {
  const file = '../slashbeam/dist/version.json'
  const signed = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file)) : null
  if (signed?.version !== version) return { version }
  if (!isSigned(version, signed.windows)) throw new Error(`${file} doesn’t fit to the key in the app.`)
  const release = await fetch(`https://api.github.com/repos/slashbeam/slashbeam/releases/tags/v${version}`).then(answer => answer.json())
  const there = release.assets?.find(({ name }) => name === 'Slashbeam-Setup.exe')
  if (there?.digest !== `sha256:${signed.windows.sha256}`) throw new Error(`The release v${version} doesn’t have the installer that was signed.`)
  return signed
}
const NEWEST = process.argv[2] ? await about(process.argv[2]) : JSON.parse(fs.readFileSync('docs/version.json'))
const VERSION = NEWEST.version
const SITE = 'https://slashbeam.com'
const GITHUB = 'https://github.com/slashbeam/slashbeam'
const DOWNLOAD = `${GITHUB}/releases/latest/download/Slashbeam-Setup.exe`
const DOWNLOADS = ['arm64', 'x64'].map(chip => `${GITHUB}/releases/latest/download/Slashbeam-${chip}.dmg`) // for the Mac: Apple’s chips, and Intel’s
const EMAIL = 'support@slashbeam.com' // the company that the domain is from forwards what arrives there
// The addresses of the pages on the site
const HOME = { en: '', fr: 'fr', ar: 'ar', tr: 'tr' }
const SUPPORT = { en: 'support', fr: 'support-fr', ar: 'support-ar', tr: 'support-tr' }
const MAC = { en: 'mac', fr: 'mac-fr', ar: 'mac-ar', tr: 'mac-tr' }
const PRIVACY = { en: 'privacy', fr: 'privacy-fr', ar: 'privacy-ar', tr: 'privacy-tr' }

const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
/** LaTeX as LaTeX writes it, and other names so that they stay in one piece between Arabic letters. */
const LATEX = '<span class="latex" aria-label="LaTeX" role="img">L<i>a</i>T<b>e</b>X</span>'
const plain = (text, language) => language === 'ar' ? escape(text).replace(/#|[A-Za-z]+(\.[A-Za-z]+)?( [A-Za-z]+| \d+)*/g, name => `<bdi>${name}</bdi>`) : escape(text)

/** Fills in what a button in the app is called, as in {Share}, so that the help says the same as the app. */
const labels = (text, language) => text.replace(/\{([^{}]+)\}/g, (_, label) => {
  const words = { fr, ar }[language] ?? { [label]: fr[label] && label } // the app has no Turkish yet
  if (typeof words[label] !== 'string') throw new Error(`The app has no button called “${label}”.`)
  return words[label]
})

const mark = '<path d="M-183-192H-79L45 192H-59Z"/><path class="gold" d="M67-192H187V-158H148V158H187V192H67V158H106V-158H67Z"/>'
const lettering = fs.readFileSync('../slashbeam/assets/logo-on-light.svg', 'utf8').match(/<path[^>]*>/g).slice(2).map(path => path.replace(/ fill="[^"]*"/, '')).join('')
const logo = `<svg class="logo" viewBox="-183 -192 2347 384" role="img" aria-label="Slashbeam">${mark}${lettering}</svg>`

/** `files` are the addresses of the page in each language. */
const head = ({ language, title, description, files, script, robots, facts }) => `<!doctype html>
<html lang="${language}" dir="${language === 'ar' ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self'; style-src 'self'; font-src 'self'; script-src 'self'; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="no-referrer">
<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
${robots ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE}/${files[language]}">
${Object.entries(files).map(([other, path]) => `<link rel="alternate" hreflang="${other}" href="${SITE}/${path}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${SITE}/${files.en}">`}
<meta property="og:type" content="website">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:image" content="${SITE}/images/preview.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1a1918">
<link rel="icon" href="favicon.ico" sizes="48x48">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="images/touch-icon.png">
<link rel="preload" href="fonts/hanken-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css">
<script src="${script}" defer></script>${facts ? `\n<script type="application/ld+json">${JSON.stringify(facts)}</script>` : ''}
</head>
`

const languages = (now, files, hidden = '') => `<nav aria-label="Languages">${Object.entries(texts).map(([language, { name }]) =>
  `<a href="${files[language] || '.'}" lang="${language}" hreflang="${language}"${language === now ? ' aria-current="page"' : ''}${hidden}>${name}</a>`).join('')}</nav>`

/** A text that is there as source and as the finished page, word by word, so that both have the same lines. */
const words = list => list.map(word => {
  const [source, page] = Array.isArray(word) ? word : [word, word]
  const tex = escape(source).replace(/\\LaTeX\{\}|\\\\/g, command => `<em>${command}</em>`)
  return `<span class="word"><span class="tex">${tex}</span><span class="set">${escape(page).replace('LaTeX', LATEX)}</span></span>`
}).join(' ')

const FORMULA = String.raw`\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}`
const colour = source => escape(source).replace(/\\[a-zA-Z]+|\\[^a-zA-Z]/g, command => `<em>${command}</em>`)

/** Signs that drift behind the text: the command in the dark, and what LaTeX makes of it in the light. Their places are in style.css. */
const SIGNS = ['int', 'sum', 'pi', 'sqrt', 'infty', 'nabla', 'partial', 'alpha', 'tau']
const signs = `<div class="signs" aria-hidden="true">${SIGNS.map(name => `<span><i class="tex">\\${name}</i><svg class="set"><use href="images/signs.svg#${name}"/></svg></span>`).join('')}</div>`

function sheet (kind, language) {
  const { headline, lead } = texts[language]
  const isCopy = kind === 'source'
  const [tag, hidden] = isCopy ? ['p', ' tabindex="-1"'] : ['h1', '']
  return `<div class="sheet ${kind}"${isCopy ? ' aria-hidden="true"' : ''}>
${signs}
<header>${logo}<a class="help" href="${SUPPORT[language]}"${hidden}>${plain(texts[language].support.name, language)}</a>${languages(language, HOME, hidden)}</header>
<div class="text">
<p class="line"><span class="tex"><em>\\title</em>{</span></p>
<${tag} class="headline">${headline.map(line => `<span class="row">${words(line)}</span>`).join(' ')}</${tag}>
<p class="line"><span class="tex">}</span></p>
<p class="lead">${words(lead.split(' '))}</p>
<div class="formula"><span class="tex"><em>\\[</em> ${colour(FORMULA)} <em>\\]</em></span><img class="set" src="images/formula.svg" alt="The integral of e to the minus x squared is the square root of pi" width="244" height="76"></div>
</div>
${get(texts[language], language, hidden)}
</div>`
}

/** One for Windows and one for macOS, side by side. On a Mac, that one comes first: see beam.js. */
const get = ({ download, needs, phone, mac }, language, hidden = '') => `<div class="get">
${[[DOWNLOAD, download, needs], [MAC[language], mac.download, mac.needs]].map(([file, label, needs]) =>
    `<p class="one"><a class="button" href="${file}"${hidden}><span>${plain(label, language)}</span></a><span>${plain(needs, language)}</span></p>`).join('\n')}
<p class="phone">${plain(phone, language)}</p>
</div>`

const ICONS = {
  doc: 'M13.5 4v4.5H18M7.5 4h6L18 8.5v10A1.5 1.5 0 0 1 16.5 20h-9A1.5 1.5 0 0 1 6 18.5v-13A1.5 1.5 0 0 1 7.5 4',
  folder: 'M4 8.2V6.8A1.8 1.8 0 0 1 5.8 5h3.7l2.2 2.6h6.5A1.8 1.8 0 0 1 20 9.4v7.8a1.8 1.8 0 0 1-1.8 1.8H5.8A1.8 1.8 0 0 1 4 17.2z'
}
const icon = name => `<svg class="icon" viewBox="0 0 24 24"><path d="${ICONS[name]}"/></svg>`

/** A small picture for each of the four things that the app does. */
const figures = {
  writing: ({ writing, people }) => writing.map((line, i) => {
    const [before, typed, after] = line.split('|')
    return `<p>${colour(before)}<span class="typed"><span>${escape(typed)}</span></span><span class="caret"><b>${people[i]}</b></span>${escape(after)}</p>`
  }).join('\n'),
  folder: ({ folder: [name, ...files] }) => `<p>${icon('folder')}<strong>${name}</strong></p>
<ul>${files.map(([file, when]) => `<li>${icon(file.endsWith('/') ? 'folder' : 'doc')}<bdi>${file.replace('/', '')}</bdi><time>${when}</time></li>`).join('')}</ul>`,
  packages: () => `<p dir="ltr">${PACKAGES.map(name => name.endsWith('*') ? `<strong>${name.slice(0, -1)}</strong>` : name).join(' ')}</p>`,
  greeting: () => '<p dir="ltr" lang="en">Hello<span class="caret"></span></p><p dir="ltr" lang="fr">Bonjour<span class="caret"></span></p><p dir="rtl" lang="ar">مرحبًا<span class="caret"></span></p>'
}

/** The picture of the app. On a phone, it's there as two parts of it, the text and the finished page. Otherwise the first one is the whole. */
function shot (part, language, alt) {
  if (language === 'tr') language = 'en'
  const files = mode => `srcset="images/app-${language}${mode}.webp 1360w, images/app-${language}${mode}@2x.webp 2720w" sizes="(max-width: 600px) 207vw, (max-width: 1400px) 92vw, 1280px"`
  return `<picture class="${part}">
<source media="(prefers-color-scheme: dark)" ${files('-dark')}>
<img src="images/app-${language}.webp" ${files('')} width="1360" height="850" loading="lazy" alt="${escape(alt)}">
</picture>`
}

function page (language) {
  const text = texts[language]
  const say = part => plain(part, language)
  const { title, description, slider, picture, caption, parts, apart, leaving, end } = text
  const site = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Slashbeam', url: `${SITE}/` } // the name that Google shows
  const app = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Slashbeam',
    description,
    url: `${SITE}/${HOME[language]}`,
    image: `${SITE}/images/preview.png`,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Windows 10, Windows 11, macOS 13',
    softwareVersion: VERSION,
    downloadUrl: [DOWNLOAD, ...DOWNLOADS],
    inLanguage: ['en', 'fr', 'ar'], // those of the app
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' }
  }
  return `${head({ language, title, description, files: HOME, script: 'beam.js', facts: [site, app] })}<body>
<main>
<section class="hero">
<div class="stage">
${sheet('source', language)}
${sheet('page', language)}
<div class="beam" role="slider" tabindex="0" aria-label="${escape(slider)}" aria-orientation="horizontal" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"></div>
</div>
</section>

<figure class="app">
${shot('text', language, picture)}
${shot('paper', language, '')}
<figcaption>${say(caption)}</figcaption>
</figure>

<section class="parts">
${parts.map(([heading, body], i) => `<article>
<div class="figure ${Object.keys(figures)[i]}" aria-hidden="true">${Object.values(figures)[i](text)}</div>
<h2>${say(heading)}</h2>
<p>${say(body)}</p>
</article>`).join('\n')}
</section>

<section class="leaving apart">
<h2>${say(apart[0])}</h2>
<p>${say(apart[1])}</p>
</section>

<section class="leaving">
<h2>${say(leaving[0])}</h2>
<dl>
${leaving[1].map(([what, why]) => `<div><dt>${say(what)}</dt><dd>${say(why)}</dd></div>`).join('\n')}
</dl>
</section>

<section class="end">
<img src="images/icon.png" alt="" width="112" height="112" loading="lazy">
<h2>${say(end[0])}<span class="caret"></span></h2>
${get(text, language)}
<p class="hint">${say(end[1])}</p>
</section>
</main>
${foot(language, HOME)}
</body>
</html>
`
}

const foot = (language, files) => `<footer>${logo}${[[SUPPORT, 'support'], [PRIVACY, 'privacy']].map(([page, what]) => `<a href="${page[language]}">${plain(texts[language][what].name, language)}</a>`).join('')}<span dir="ltr">© 2026<b> Slashbeam</b></span>${languages(language, files)}</footer>`

/** The address, and the two ways to use it. */
function contact (language) {
  const { write, copy, copied, mail } = texts[language].support
  const say = part => plain(part, language)
  const letter = `mailto:${EMAIL}?subject=Slashbeam&body=${encodeURIComponent(mail.replaceAll('\n', '\r\n'))}`
  return `<p class="address"><a href="${escape(letter)}" dir="ltr">${EMAIL}</a></p>
<p class="ways"><a class="button" href="${escape(letter)}">${say(write)}</a><button class="button plain" type="button" data-copy="${EMAIL}" data-copied="${escape(copied)}">${say(copy)}</button></p>`
}

/** How to reach somebody, and what to try before. */
function support (language) {
  const { name, description, heading, lead, tips, open, answers } = texts[language].support
  const say = part => plain(labels(part, language), language)
  return `${head({ language, title: `${name} – Slashbeam`, description, files: SUPPORT, script: 'support.js' })}<body class="support">
<header><a href="${HOME[language] || '.'}" aria-label="Slashbeam">${logo}</a>${languages(language, SUPPORT)}</header>
<main>
<section class="write">
<h1>${say(heading)}<span class="caret"></span></h1>
<p class="lead">${say(lead)}</p>
${contact(language)}
<h2>${say(tips[0])}</h2>
<ul>${tips[1].map(tip => `<li>${say(tip)}</li>`).join('')}</ul>
<h2>${say(open[0])}</h2>
<p>${say(open[1])}</p>
<p><a href="${GITHUB}/issues">${say(open[2])}</a></p>
</section>
<section class="answers">
<h2>${say(answers[0])}</h2>
${answers[1].map(([question, answer]) => `<details name="answers"><summary><span>${say(question)}</span></summary><p>${say(answer)}</p></details>`).join('\n')}
</section>
</main>
${foot(language, SUPPORT)}
</body>
</html>
`
}

/** What leaves the computer, with more about it than on the first page. The Microsoft Store wants to have such a page. */
function privacy (language) {
  const { leaving: [heading, leaving], privacy: { name, description, lead, more, since }, licences: [use, theirs] } = texts[language]
  const say = part => plain(part, language)
  return `${head({ language, title: `${name} – Slashbeam`, description, files: PRIVACY, script: 'support.js' })}<body class="support">
<header><a href="${HOME[language] || '.'}" aria-label="Slashbeam">${logo}</a>${languages(language, PRIVACY)}</header>
<main>
<section>
<h1>${say(name)}<span class="caret"></span></h1>
<p class="lead">${say(lead)}</p>
${contact(language)}
<p class="since">${say(since)}</p>
</section>
<section class="answers">
<h2>${say(heading)}</h2>
<dl>
${[...leaving.slice(0, -1), ...more, leaving.at(-1)].map(([what, why]) => `<div><dt>${say(what)}</dt><dd>${say(why)}</dd></div>`).join('\n')}
</dl>
<p class="since">${say(use)} <a href="licences.txt">${say(theirs)}</a></p>
</section>
</main>
${foot(language, PRIVACY)}
</body>
</html>
`
}

/** Which file to take on a Mac, and how to open the app for the first time. */
function mac (language) {
  const { title, description, lead, steps, chips, apple } = texts[language].mac
  const say = part => plain(part, language)
  return `${head({ language, title, description, files: MAC, script: 'beam.js' })}<body class="join mac">
<main>
<a href="${HOME[language] || '.'}" aria-label="Slashbeam">${logo}</a>
<h1>${say(title)}</h1>
<p class="lead">${say(lead)}</p>
<ol>
${steps.map(([heading, about], i) => `<li><h2>${say(heading)}</h2><p>${say(about)}</p>${i ? '' : `
<p class="chips">${DOWNLOADS.map((file, i) => `<a class="button" href="${file}"><span>${say(chips[i])}</span></a>`).join('')}</p>`}</li>`).join('\n')}
</ol>
<div class="secret"><a href="${apple[1]}">${say(apple[0])}</a>${languages(language, MAC)}</div>
</main>
</body>
</html>
`
}

const join = () => `${head({ language: 'en', title: `${texts.en.join.title} – Slashbeam`, description: texts.en.join.lead, script: 'join.js', robots: true })}<body class="join">
<main>
<a href=".">${logo}</a>
<h1></h1>
<p class="lead"></p>
<ol>
<li><h2></h2><p></p><a class="button" href="${DOWNLOAD}"></a></li>
<li><h2></h2><p></p><a class="button"></a></li>
</ol>
<div class="row"><p></p><button type="button"></button></div>
<p class="secret"></p>
</main>
</body>
</html>
`

/** It's shown for every wrong address, so also for /a/b. That's why it looks for its files from the top. */
const missing = () => `${head({ language: 'en', title: `${texts.en.missing[0]} – Slashbeam`, description: texts.en.description, script: 'beam.js', robots: true })}<body class="join">
<main>
<a href="${SITE}">${logo}</a>
${Object.entries(texts).map(([language, { missing: [title, back] }]) => `<div lang="${language}"${language === 'ar' ? ' dir="rtl"' : ''}><h1>${escape(title)}</h1><p><a href="${SITE}/${HOME[language]}">${escape(back)}</a></p></div>`).join('\n')}
</main>
</body>
</html>
`.replace(/(href|src)="(?!http)/g, '$&/')

fs.rmSync('docs', { recursive: true, force: true })
fs.cpSync('assets', 'docs', { recursive: true })
for (const language of Object.keys(texts)) {
  fs.writeFileSync(`docs/${HOME[language] || 'index'}.html`, page(language))
  fs.writeFileSync(`docs/${SUPPORT[language]}.html`, support(language))
  fs.writeFileSync(`docs/${MAC[language]}.html`, mac(language))
  fs.writeFileSync(`docs/${PRIVACY[language]}.html`, privacy(language))
}
fs.writeFileSync('docs/join.html', join())
fs.writeFileSync('docs/404.html', missing())
for (const file of ['style.css', 'beam.js', 'support.js']) fs.copyFileSync(file, `docs/${file}`)
fs.writeFileSync('docs/join.js', fs.readFileSync('join.js', 'utf8').replace('const TEXTS = {}', () => `const TEXTS = ${JSON.stringify(Object.fromEntries(Object.entries(texts).map(([language, { join, download, mac }]) => [language, { ...join, download, mac: [mac.download, MAC[language]] }])))}`))
// Browsers keep files for a while. So a page says which version of its style and script it needs, or it could get the ones from before it.
const versionOf = file => createHash('sha256').update(fs.readFileSync(`docs/${file}`)).digest('hex').slice(0, 8)
for (const page of fs.readdirSync('docs').filter(name => name.endsWith('.html'))) {
  const html = fs.readFileSync(`docs/${page}`, 'utf8')
  fs.writeFileSync(`docs/${page}`, html.replace(/((?:href|src)="\/?)([\w-]+\.(?:css|js))"/g, (_, start, file) => `${start}${file}?${versionOf(file)}"`))
}
// Those of the app, and of the fonts that only the website has. The text of their licence is in there already.
const licences = fs.readFileSync('../slashbeam/out/licences.txt', 'utf8').trimEnd()
const [openFont] = licences.match(/This Font Software is licensed under the SIL Open Font License[\s\S]*?(?=\n+-{72})/)
const FONTS = {
  'Hanken Grotesk': 'Copyright 2021 The Hanken Grotesk Project Authors (https://github.com/marcologous/hanken-grotesk)',
  Amiri: 'Copyright 2010-2022 The Amiri Project Authors (https://github.com/aliftype/amiri)'
}
fs.writeFileSync('docs/licences.txt', [licences, ...Object.entries(FONTS).map(([name, owner]) => `${name}\n\n${owner}\n\n${openFont}`)].join(`\n\n${'-'.repeat(72)}\n\n`))
fs.writeFileSync('docs/version.json', `${JSON.stringify(NEWEST)}\n`) // Slashbeam 1.0.0 reads no more than 1000 characters of it
fs.writeFileSync('docs/CNAME', 'slashbeam.com') // the address it has
fs.writeFileSync('docs/.nojekyll', '') // the files are finished as they are
fs.writeFileSync('docs/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.txt\n`)
fs.writeFileSync('docs/sitemap.txt', `${[HOME, SUPPORT, MAC, PRIVACY].flatMap(Object.values).map(path => `${SITE}/${path}`).join('\n')}\n`)
console.log(`docs/ is ready, and says that version ${VERSION} is the newest${NEWEST.windows ? '' : '. Its installer isn’t signed, so people get it from the website'}`)
