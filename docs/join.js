// The page that an invitation leads to. What it needs to know is behind the # of the address, which a browser never sends anywhere.
const TEXTS = {"en":{"title":"An invitation to a LaTeX project","named":"You’re invited to “{}”","unnamed":"You’re invited to a project","lead":"Somebody would like to write a LaTeX document with you, in Slashbeam.","get":["Get Slashbeam","If you don’t have it yet. It’s free, and there’s no account."],"open":["Open the invitation","Your browser asks whether it may open Slashbeam. There, choose “Join”."],"button":"Open in Slashbeam","stuck":"Nothing happens? Copy the invitation, and choose “Join” in Slashbeam.","copy":"Copy invitation","copied":"Copied","phone":"Slashbeam runs on computers, with Windows or macOS. Send this invitation to yourself, and open it there.","secret":"With this link you can only ask to join. What follows the # stays in your browser, so this website never gets to see it.","broken":"This invitation isn’t complete","again":"Ask for the link once more, and copy all of it.","download":"Download for Windows","mac":["Download for macOS","mac"]},"fr":{"title":"Une invitation à un projet LaTeX","named":"Vous êtes invité à rejoindre « {} »","unnamed":"Vous êtes invité à rejoindre un projet","lead":"Quelqu’un aimerait écrire un document LaTeX avec vous, dans Slashbeam.","get":["Installez Slashbeam","Si vous ne l’avez pas encore. C’est gratuit, et sans compte."],"open":["Ouvrez l’invitation","Votre navigateur demande s’il peut ouvrir Slashbeam. Choisissez-y « Rejoindre »."],"button":"Ouvrir dans Slashbeam","stuck":"Rien ne se passe ? Copiez l’invitation, et choisissez « Rejoindre » dans Slashbeam.","copy":"Copier l’invitation","copied":"Copiée","phone":"Slashbeam fonctionne sur les ordinateurs, avec Windows ou macOS. Envoyez-vous cette invitation, et ouvrez-la là-bas.","secret":"Avec ce lien, on peut seulement demander à entrer. Ce qui suit le # reste dans votre navigateur, et ce site ne le voit jamais.","broken":"Cette invitation n’est pas complète","again":"Demandez de nouveau le lien, et copiez-le en entier.","download":"Télécharger pour Windows","mac":["Télécharger pour macOS","mac-fr"]},"ar":{"title":"دعوة إلى مشروع LaTeX","named":"أنت مدعو إلى «{}»","unnamed":"أنت مدعو إلى مشروع","lead":"يود شخص ما كتابة مستند LaTeX معك في Slashbeam.","get":["احصل على Slashbeam","إن لم يكن لديك بعد. هو مجاني، ودون حساب."],"open":["افتح الدعوة","سيسألك المتصفح إن كان يستطيع فتح Slashbeam. اختر هناك «انضمام»."],"button":"فتح في Slashbeam","stuck":"لا يحدث شيء؟ انسخ الدعوة، واختر «انضمام» في Slashbeam.","copy":"نسخ الدعوة","copied":"تم النسخ","phone":"يعمل Slashbeam على الحواسيب بنظام Windows أو macOS. أرسل هذه الدعوة إلى نفسك، وافتحها هناك.","secret":"لا يتيح هذا الرابط سوى طلب الانضمام. وما يلي علامة # يبقى في متصفحك، فلا يراه هذا الموقع أبدًا.","broken":"هذه الدعوة غير كاملة","again":"اطلب الرابط مرة أخرى، وانسخه كاملًا.","download":"تنزيل لنظام Windows","mac":["تنزيل لنظام macOS","mac-ar"]},"tr":{"title":"Bir LaTeX projesine davet","named":"“{}” projesine davetlisiniz","unnamed":"Bir projeye davetlisiniz","lead":"Biri sizinle Slashbeam’de bir LaTeX belgesi yazmak istiyor.","get":["Slashbeam’i indirin","Henüz yoksa. Ücretsizdir ve hesap gerekmez."],"open":["Daveti açın","Tarayıcınız Slashbeam’i açıp açamayacağını sorar. Açılınca “Join”i seçin."],"button":"Slashbeam’de aç","stuck":"Bir şey olmuyor mu? Daveti kopyalayın ve Slashbeam’de “Join”i seçin.","copy":"Daveti kopyala","copied":"Kopyalandı","phone":"Slashbeam, Windows veya macOS yüklü bilgisayarlarda çalışır. Bu daveti kendinize gönderin ve orada açın.","secret":"Bu bağlantıyla yalnızca katılma isteği gönderilebilir. # işaretinden sonrası tarayıcınızda kalır, bu site onu hiçbir zaman görmez.","broken":"Bu davet eksik","again":"Bağlantıyı yeniden isteyin ve tamamını kopyalayın.","download":"Windows için indir","mac":["macOS için indir","mac-tr"]}}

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
