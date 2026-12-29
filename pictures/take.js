// Takes the pictures of the app that the website shows, with the app that is next to it: three people write a paper together.
// node pictures/take.js en|fr|ar [dark]. With `store` after that, it takes those for the Microsoft Store instead, into a folder of that name.
import fs from 'node:fs'
import os from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const HERE = import.meta.dirname
const from = path => import(pathToFileURL(join(HERE, '../../slashbeam', path)))
const { _electron } = await from('node_modules/playwright-core/index.mjs')
const { default: createTestnet } = await from('node_modules/hyperdht/testnet.js')
const { Awareness, encodeAwarenessUpdate } = await from('node_modules/y-protocols/awareness.js')
const Y = await from('node_modules/yjs/dist/yjs.mjs')
const { deriveKeys } = await from('src/core/invite.js')
const { Peers } = await from('src/core/peers.js')
const { Project } = await from('src/core/project.js')
const { speak, t } = await from('src/shared/say.js')
const { listFiles } = await from('src/shared/tree.js')
const { launch } = await from('test/app.js')
const { until } = await from('test/helpers.js')

const [language, ...modes] = process.argv.slice(2)
const mode = modes.includes('dark') ? 'dark' : 'light'
const isStore = modes.includes('store')
const [WIDTH, HEIGHT] = isStore ? [1600, 900] : [1360, 850]

const FORMULA = String.raw`\begin{equation}
  f(\tau) = \frac{1}{8\pi}
    \left( \frac{5}{\tau} \right)^{3/8}
    \left( \frac{G \mathcal{M}}{c^3} \right)^{-5/8},
\end{equation}`
const END = String.raw`\bibliographystyle{plain}
\bibliography{references}
\end{document}
`
/** `at` is where the other two are writing, `mine` is in the line that the first one is in, and `top` is how far the text is scrolled. */
const DOCS = {
  en: { name: 'Gravitational waves', me: 'Ana Ruiz', others: ['Ben Okafor', 'Cleo Martin'], at: ['tells us how heavy', '\\mathcal{M}$ depends'], mine: 'Two black holes that', top: 296, main: String.raw`\documentclass[11pt]{article}
\usepackage{amsmath, graphicx}
\usepackage[hidelinks]{hyperref}

\title{Listening to two black holes merge}
\author{Ana Ruiz \and Ben Okafor \and Cleo Martin}
\date{}

\begin{document}
\maketitle

\section{Introduction}
Two black holes that circle each other lose energy to gravitational waves, and come closer~\cite{abbott2016}. The waves get faster and stronger, until the two become one.

\section{Method}
Long before the end, the frequency only depends on the time $\tau$ that is left:
${FORMULA}
where $\mathcal{M}$ depends on the masses of the two.

\begin{figure}[h]
  \centering
  \includegraphics[width=0.8\linewidth]{figures/chirp}
  \caption{The last moments before two black holes become one.}
\end{figure}

\section{Results}
The way the frequency rises tells us how heavy the two were.

${END}` },
  fr: { name: 'Ondes gravitationnelles', me: 'Amélie Laurent', others: ['Yassine Alami', 'Chloé Martin'], at: ['monte révèle la masse', 'dépend de'], mine: 'tournent l’un autour', top: 425, main: String.raw`\documentclass[11pt, french]{article}
\usepackage[T1]{fontenc}
\usepackage{lmodern, amsmath, graphicx, babel}
\usepackage[hidelinks]{hyperref}

\title{À l’écoute de deux trous noirs qui fusionnent}
\author{Amélie Laurent \and Yassine Alami \and Chloé Martin}
\date{}

\begin{document}
\maketitle

\section{Introduction}
Deux trous noirs qui tournent l’un autour de l’autre perdent de l’énergie en ondes gravitationnelles, et se rapprochent~\cite{abbott2016}. Les ondes deviennent plus rapides et plus fortes, jusqu’à ce que les deux ne fassent plus qu’un.

\section{Méthode}
Bien avant la fin, la fréquence ne dépend que du temps $\tau$ qui reste :
${FORMULA}
où $\mathcal{M}$ dépend de la masse des deux.

\begin{figure}[h]
  \centering
  \includegraphics[width=0.8\linewidth]{figures/chirp}
  \caption{Les derniers instants avant que deux trous noirs ne fassent plus qu’un.}
\end{figure}

\section{Résultats}
La façon dont la fréquence monte révèle la masse des deux.

${END}` },
  ar: { name: 'موجات الجاذبية', me: 'سلمى العلوي', others: ['ياسين بناني', 'هدى الفاسي'], at: ['التردد تخبرنا بكتلة', 'حيث تعتمد'], mine: 'يفقد ثقبان', top: 335, main: String.raw`\documentclass[11pt]{article}
\usepackage{amsmath, graphicx}
\usepackage[hidelinks]{hyperref}
\usepackage{polyglossia}
\setmainlanguage[numerals=maghrib]{arabic}
\newfontfamily\arabicfont{Amiri-Regular.ttf}[Script = Arabic, BoldFont = Amiri-Bold.ttf]

\title{الإصغاء إلى اندماج ثقبين أسودين}
\author{سلمى العلوي \and ياسين بناني \and هدى الفاسي}
\date{}

\begin{document}
\maketitle

\section{مقدمة}
يفقد ثقبان أسودان يدور أحدهما حول الآخر جزءًا من طاقتهما في موجات جاذبية، فيقتربان أكثر فأكثر \cite{abbott2016}. وتصير الموجات أسرع وأقوى، إلى أن يصبح الاثنان واحدًا.

\section{الطريقة}
قبل النهاية بوقت طويل، لا يعتمد التردد إلا على الزمن المتبقي $\tau$:
${FORMULA}
حيث تعتمد $\mathcal{M}$ على كتلتي الثقبين.

\begin{figure}[h]
  \centering
  \includegraphics[width=0.8\linewidth]{figures/chirp}
  \caption{اللحظات الأخيرة قبل أن يصبح ثقبان أسودان واحدًا.}
\end{figure}

\section{النتائج}
طريقة ارتفاع التردد تخبرنا بكتلة الثقبين.

${END}` }
}

speak(language)
const { name, me, others, at, mine, top, main } = DOCS[language]
const dir = fs.mkdtempSync(join(os.tmpdir(), 'slashbeam pictures '))
const paper = join(dir, name)
fs.mkdirSync(join(paper, 'figures'), { recursive: true })
fs.writeFileSync(join(paper, 'main.tex'), main)
fs.copyFileSync(join(HERE, 'chirp.pdf'), join(paper, 'figures/chirp.pdf'))
fs.writeFileSync(join(paper, 'references.bib'), `@article{abbott2016,
  author  = {Abbott, B. P. and others},
  title   = {Observation of gravitational waves from a binary black hole merger},
  journal = {Physical Review Letters},
  volume  = {116},
  year    = {2016},
  pages   = {061102}
}
`)
const net = await createTestnet(3)
const network = { bootstrap: net.bootstrap, host: '127.0.0.1' }

// The app as the first of them sees it, on a screen with twice as many points as usual.
const start = _electron.launch.bind(_electron)
_electron.launch = options => start({ ...options, args: [...options.args, '--force-device-scale-factor=2', '--high-dpi-support=1'] })
const app = await launch(join(dir, 'app'), { name: me, network, language, dark: mode === 'dark' })
const { page } = app
await app.app.evaluate(({ BrowserWindow }, size) => BrowserWindow.getAllWindows()[0].setContentSize(...size), [WIDTH, HEIGHT])
await app.answer({ menu: t`A folder…`, open: [paper] })
await page.click(`text=${t`Open a folder or file`}`)
await page.click(`.top >> text=${t`Share`}`)
await page.waitForSelector('dialog input.code')
await page.click(`dialog >> text="${t`Done`}"`)

const keys = deriveKeys('edit', Buffer.from(JSON.parse(fs.readFileSync(join(dir, 'app/data/settings.json'), 'utf8')).projects[0].secret, 'hex'))
const crowd = await Promise.all(others.map(async (name, i) => {
  const who = { id: `device-${i}`, name }
  const folder = join(dir, `folder ${i}`)
  fs.mkdirSync(folder)
  const project = await new Project({ dir: folder, stateDir: join(dir, `state ${i}`), me: who }).open()
  const peers = new Peers({ me: who, network })
  peers.join(project, keys)
  const file = await until(() => listFiles(project.doc).find(f => f.path === 'main.tex'), 'the paper')
  const text = file.file.get('text')
  const spot = text.toString().indexOf(at[i])
  if (spot < 0) throw new Error(`“${at[i]}” isn’t in the paper.`)
  const place = Y.relativePositionToJSON(Y.createRelativePositionFromTypeIndex(text, spot + at[i].length))
  const awareness = new Awareness(project.doc)
  awareness.setLocalState({ user: who, file: file.id, cursor: { anchor: place, head: place } })
  peers.sendCursor(project, Buffer.from(encodeAwarenessUpdate(awareness, [awareness.clientID])))
  return { project, peers }
}))
await page.waitForFunction(() => document.querySelectorAll('.top .face.here').length === 2)
await page.waitForSelector('.pdf-scroll .textLayer', { timeout: 60000 })

const scroll = () => page.evaluate(top => {
  document.querySelector('.cm-scroller').scrollTop = top
  document.querySelector('.pdf-scroll').scrollTop = 96
}, top)
await page.addStyleTag({ content: '.cm-ySelectionInfo { opacity: 1 !important; transition: none !important } ::-webkit-scrollbar-thumb { background: none !important } .cm-ySelectionCaretDot { display: none !important }' })
await scroll()
await page.waitForFunction(() => document.querySelectorAll('.cm-ySelectionCaret').length === 2)
await page.locator('.cm-line', { hasText: mine }).click({ position: { x: 60, y: 8 } })
await page.keyboard.press('End')
await scroll()
await page.mouse.move(700, 5)
await new Promise(resolve => setTimeout(resolve, 1500)) // until everything has faded in, and the project is up to date with everybody

const picture = await page.screenshot()
if (isStore) {
  const folder = join(HERE, 'store')
  const keep = (name, bytes) => { fs.mkdirSync(folder, { recursive: true }); fs.writeFileSync(join(folder, `${language}-${name}.png`), bytes) }
  const take = async name => { await new Promise(resolve => setTimeout(resolve, 700)); keep(name, await page.screenshot()) }
  keep(`1-together${mode === 'dark' ? '-dark' : ''}`, picture)
  if (mode === 'light') {
    await page.click(`.top >> text=${t`Share`}`)
    await page.waitForSelector('dialog input.code')
    await take('2-share')
    await page.click(`dialog >> text="${t`Done`}"`)
    await app.answer({ menu: undefined }) // so that it stays open
    await page.click('.top .title')
    await take('3-project')
  }
}
for (const [scale, ending, quality] of isStore ? [] : [[1, '', 0.86], [2, '@2x', 0.82]]) {
  const webp = await page.evaluate(async ([png, width, height, quality]) => {
    const image = await createImageBitmap(new Blob([Uint8Array.from(atob(png), letter => letter.charCodeAt())]), { resizeWidth: width, resizeHeight: height, resizeQuality: 'high' })
    const canvas = new OffscreenCanvas(width, height)
    canvas.getContext('2d').drawImage(image, 0, 0)
    return Array.from(new Uint8Array(await (await canvas.convertToBlob({ type: 'image/webp', quality })).arrayBuffer()))
  }, [picture.toString('base64'), WIDTH * scale, HEIGHT * scale, quality])
  fs.writeFileSync(join(HERE, `../assets/images/app-${language}${mode === 'dark' ? '-dark' : ''}${ending}.webp`), Buffer.from(webp))
}

await app.close()
for (const { project, peers } of crowd) {
  await peers.destroy()
  await project.close()
}
await net.destroy()
fs.rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 })
console.log(`the picture for ${language}${mode === 'dark' ? ', dark,' : ''} is ready`)
process.exit()
