// Everything the website says, in its four languages. build.js puts it into the pages.
//
// The text at the top is there twice, as LaTeX source and as the finished page. Where those differ, a word is [source, page].
// In `writing`, what stands between | is just being typed, by one after the other of the three people.
// In `support`, something like {Share} is what the app calls it in that language. build.js looks that up in the app itself.

const LATEX = end => [`\\LaTeX{}${end}\\\\`, `LaTeX${end}`]

export default {
  en: {
    name: 'English',
    title: 'Slashbeam: free collaborative LaTeX editor that works offline',
    description: 'A free LaTeX editor for Windows and macOS, for writing together in real time on your own computers. Local files, no account, no server in between, and it works offline.',
    headline: [['Write', 'together', 'in', LATEX(',')], ['on', 'your', 'own', 'computers.']],
    lead: 'Slashbeam is a free collaborative LaTeX editor that runs on your own computer. Your files stay in a normal folder, the PDF is made offline, and changes go straight from one person to the next. No account, no subscription, and as many people as you like.',
    slider: 'Between the LaTeX source and the finished page',
    download: 'Download for Windows',
    needs: 'Windows 10 or 11',
    mac: {
      title: 'Slashbeam for macOS',
      description: 'Slashbeam for Macs with an Apple chip or an Intel processor: the download, and how to open it the first time.',
      download: 'Download for macOS',
      needs: 'macOS 13 or newer',
      lead: 'It’s free here, too. Its maker isn’t registered with Apple, which costs money every year. So your Mac wants you to allow it once.',
      steps: [
        ['Pick the one for your Mac', 'In the Apple menu, “About This Mac” says what it has. An M and a number is an Apple chip.'],
        ['Put it into Applications', 'Open the file, and drag Slashbeam onto the folder next to it.'],
        ['Allow it, once', 'Open Slashbeam. The Mac says that it couldn’t verify it. Click “Done”, not “Move to Trash”. Then go to System Settings, Privacy & Security, scroll down to Security, and click “Open Anyway”.']
      ],
      chips: ['Apple chip', 'Intel'],
      apple: ['What Apple says about it', 'https://support.apple.com/guide/mac-help/mh40616/mac']
    },
    phone: 'Slashbeam runs on computers, with Windows or macOS. Open slashbeam.com there to get it.',
    picture: 'Three people writing a paper in Slashbeam: the files, the LaTeX text with two other cursors in it, and the finished page.',
    caption: 'You write on one side, and the finished pages follow on the other.',
    parts: [
      ['Together, without accounts', 'Send somebody a link. They ask to join, and you choose whether they can read or edit. You see each other’s words appear as they’re written. Changes are encrypted and go directly between your computers. No server reads along, and none has to be paid for.'],
      ['Your files stay files', 'A project is a normal folder. Open the LaTeX you already have, even a single file. Other programs can work on it at the same time. And without the internet, nothing changes for you.'],
      ['LaTeX is already in it', 'There’s nothing to install first. More than 4,000 packages come along, and whatever else a document asks for is fetched once. If your computer has a LaTeX already, Slashbeam uses that.'],
      ['English, French, Arabic', 'The app speaks all three. Arabic runs from right to left, in the text and in the PDF, or stays as you know it from LaTeX if you prefer.']
    ],
    people: ['Ana', 'Ben', 'Cleo'],
    writing: ['\\section{|Results|}', 'The way |the frequency rises|', 'tells us |how heavy| the two were.'],
    folder: ['Thesis', ['main.tex', 'just now'], ['references.bib', 'yesterday'], ['chapters/', 'on Monday'], ['figures/', 'last week'], ['main.pdf', 'just now']],
    apart: ['Not online at the same time?', 'Everyone can keep writing offline. The changes come together by themselves once you’re both online with Slashbeam running. If that never happens, a shared folder in Google Drive, OneDrive or Dropbox passes them on, encrypted.'],
    leaving: ['What leaves your computer', [
      ['Your changes', 'Encrypted, and only to the people in the project.'],
      ['Your internet address', 'Computers find each other through Hyperswarm, a public network. It sees their addresses, but not who you are or what you write.'],
      ['Requests for packages', 'When a document needs one that isn’t in the app, it comes from CTAN, LaTeX’s own archive.'],
      ['A look for news', 'Once a day, the app asks this website for the number of its newest version.'],
      ['Nothing else', 'No account, no statistics, no advertising.']
    ]],
    end: ['Start writing', 'Slashbeam is new, and doesn’t have a paid certificate. So Windows may stop the first start with a warning: choose “More info”, and then “Run anyway”. macOS wants you to allow it once, and the next page shows how.'],
    privacy: {
      name: 'Privacy',
      description: 'What Slashbeam and this website know about you, which is next to nothing.',
      lead: 'Your projects are on your computer, and with the people you share them with. We never get to see them.',
      more: [
        ['What the others see', 'Whoever is in a project with you sees its files, the name that you gave yourself, and your internet address.'],
        ['What you connect yourself', 'If you pick a shared folder in Google Drive, OneDrive or Dropbox, your changes go through that, too, encrypted. If you set up an AI assistant, it can read your projects, and then the rules of its maker apply.'],
        ['The app from the Microsoft Store', 'Microsoft takes care of its updates, so it doesn’t ask this website for news. As with every app there, Microsoft knows who gets it.'],
        ['This website', 'It has no cookies and no statistics. GitHub keeps it online, and sees your internet address when you open it.'],
        ['Your emails to us', 'We only use them to answer you, and delete them when you ask us to.']
      ],
      since: 'Last changed on 30 December 2026.'
    },
    licences: ['Slashbeam and this website use fonts and code that others give away for free.', 'Their licences'],
    support: {
      name: 'Support',
      description: 'How to reach the people behind Slashbeam, and answers to what is asked most.',
      heading: 'Write to us',
      lead: 'Something doesn’t work, or something is missing? A few words are enough.',
      write: 'Write an email',
      copy: 'Copy address',
      copied: 'Copied',
      mail: 'What I did:\n\n\nWhat happened:\n\n\nMy version (it’s in the settings):\n',
      tips: ['It helps us to know', ['what you did just before,', 'what happened, and what you expected,', 'your version, which is at the bottom of “{Settings}”,', 'and if it’s about the PDF, what LaTeX said. The menu of the project has that, under “{Read everything LaTeX said}”.']],
      open: ['Rather in public?', 'On GitHub, others can see it and join in. That takes a free account there. Leave out whatever is private.', 'Problems and ideas on GitHub'],
      answers: ['Maybe it’s one of these', [
        ['Windows warns me at the first start', 'Slashbeam is new, and doesn’t have a paid certificate that tells Windows who made it. Choose “More info”, and then “Run anyway”.'],
        ['My Mac doesn’t open it', 'Its maker isn’t registered with Apple, so the Mac wants you to allow it once. After it has refused, go to System Settings, Privacy & Security, scroll down to Security, and click “Open Anyway”.'],
        ['My changes don’t reach the others', 'They go straight from one computer to the next. So both have to be online with Slashbeam running, even if its window is closed. In some networks, such as those of companies, computers can’t reach each other directly. Then open “{Share}”, and pick a shared folder under “{Never online at the same time?}”. Everyone in the project does that once.'],
        ['I asked to join, and nothing happens', 'Somebody who can edit the project has to let you in, while you’re both online with Slashbeam running. Until then, it goes on asking by itself. If you click on the project that is waiting, you can send them an email, too. If your networks don’t let you connect, it says so. Then another one often helps, such as a phone’s hotspot.'],
        ['Where are my files?', 'In a normal folder. What you start in Slashbeam is in the folder “Slashbeam” in your documents, and what you opened stays where it was. “{Show in folder}”, in the menu of a project, takes you there.'],
        ['I’ve lost some text', 'Ctrl+Z takes back what you’ve just done. For everything before that, the menu of the project has “{Earlier versions…}”. Deleted files are in the Recycle Bin.'],
        ['LaTeX doesn’t find a font or a package', 'Packages come by themselves, as soon as you’re online. For a font, click on the + next to your files, and choose “{Add a font…}”.'],
        ['It asks whether it may start programs', 'Some packages, like minted, need other programs. But then the text could start any program on your computer. Only allow it if you trust everyone who writes in the project.'],
        ['How do I get the next version?', 'Slashbeam looks once a day, and shows a button when there is one. On Windows, a click on it is enough. If it brings you to this website instead, download it here, and install it over the one you have. Your projects aren’t touched.']
      ]]
    },
    join: {
      title: 'An invitation to a LaTeX project',
      named: 'You’re invited to “{}”',
      unnamed: 'You’re invited to a project',
      lead: 'Somebody would like to write a LaTeX document with you, in Slashbeam.',
      get: ['Get Slashbeam', 'If you don’t have it yet. It’s free, and there’s no account.'],
      open: ['Open the invitation', 'Your browser asks whether it may open Slashbeam. There, choose “Join”.'],
      button: 'Open in Slashbeam',
      stuck: 'Nothing happens? Copy the invitation, and choose “Join” in Slashbeam.',
      copy: 'Copy invitation',
      copied: 'Copied',
      phone: 'Slashbeam runs on computers, with Windows or macOS. Send this invitation to yourself, and open it there.',
      secret: 'With this link you can only ask to join. What follows the # stays in your browser, so this website never gets to see it.',
      broken: 'This invitation isn’t complete',
      again: 'Ask for the link once more, and copy all of it.'
    },
    missing: ['There’s nothing here', 'Go to the start']
  },

  fr: { // with a space that doesn't break before : ; ? ! and inside of « »
    name: 'Français',
    title: 'Slashbeam : éditeur LaTeX collaboratif et gratuit, même hors ligne',
    description: 'Un éditeur LaTeX gratuit pour Windows et macOS, pour écrire à plusieurs en temps réel, chacun sur son ordinateur. Fichiers locaux, sans compte ni serveur, même hors ligne.',
    headline: [['Écrivez', 'ensemble', 'en', LATEX(',')], ['chacun', 'sur', 'son', 'ordinateur.']],
    lead: 'Slashbeam est un éditeur LaTeX collaboratif et gratuit, installé sur votre ordinateur. Vos fichiers restent dans un dossier normal, le PDF se fait hors ligne, et les modifications passent directement d’une personne à l’autre. Sans compte ni abonnement, et pour autant de personnes que vous voulez.',
    slider: 'Entre le code LaTeX et la page finie',
    download: 'Télécharger pour Windows',
    needs: 'Windows 10 ou 11',
    mac: {
      title: 'Slashbeam pour macOS',
      description: 'Slashbeam pour les Mac avec une puce Apple ou un processeur Intel : le téléchargement, et comment l’ouvrir la première fois.',
      download: 'Télécharger pour macOS',
      needs: 'macOS 13 ou plus récent',
      lead: 'Ici aussi, c’est gratuit. Son auteur n’est pas enregistré auprès d’Apple, ce qui coûte de l’argent chaque année. Votre Mac vous demande donc de l’autoriser une fois.',
      steps: [
        ['Choisissez celui de votre Mac', 'Dans le menu Apple, « À propos de ce Mac » dit ce qu’il a. Un M et un chiffre, c’est une puce Apple.'],
        ['Mettez-le dans Applications', 'Ouvrez le fichier, et faites glisser Slashbeam sur le dossier à côté.'],
        ['Autorisez-le, une seule fois', 'Ouvrez Slashbeam. Le Mac dit qu’il n’a pas pu le vérifier. Fermez ce message sans mettre l’app à la corbeille. Allez ensuite dans Réglages Système, Confidentialité et sécurité, descendez jusqu’à Sécurité, et cliquez sur « Ouvrir quand même ».']
      ],
      chips: ['Puce Apple', 'Intel'],
      apple: ['Ce qu’en dit Apple', 'https://support.apple.com/fr-fr/guide/mac-help/mh40616/mac']
    },
    phone: 'Slashbeam fonctionne sur les ordinateurs, avec Windows ou macOS. Ouvrez-y slashbeam.com pour l’obtenir.',
    picture: 'Trois personnes écrivent un article dans Slashbeam : les fichiers, le texte LaTeX avec deux autres curseurs, et la page finie.',
    caption: 'Vous écrivez d’un côté, et les pages finies suivent de l’autre.',
    parts: [
      ['Ensemble, sans compte', 'Envoyez un lien à quelqu’un. Cette personne demande à entrer, et vous choisissez si elle peut lire ou modifier. Chacun voit les mots des autres apparaître à mesure qu’ils s’écrivent. Les modifications sont chiffrées et passent directement d’un ordinateur à l’autre. Aucun serveur ne lit, et il n’y en a aucun à payer.'],
      ['Vos fichiers restent des fichiers', 'Un projet est un dossier normal. Ouvrez vos documents LaTeX existants, même un seul fichier. D’autres programmes peuvent y travailler en même temps. Et sans internet, rien ne change pour vous.'],
      ['LaTeX est déjà dedans', 'Rien à installer avant. Plus de 4 000 extensions sont incluses, et ce qu’un document demande en plus est récupéré une seule fois. Si votre ordinateur a déjà un LaTeX, Slashbeam s’en sert.'],
      ['Anglais, français, arabe', 'L’application parle les trois. L’arabe s’écrit de droite à gauche, dans le texte comme dans le PDF, ou reste comme vous le connaissez en LaTeX si vous préférez.']
    ],
    people: ['Amélie', 'Yassine', 'Chloé'],
    writing: ['\\section{|Résultats|}', 'La façon dont |la fréquence monte|', 'révèle |la masse| des deux.'],
    folder: ['Mémoire', ['main.tex', 'à l’instant'], ['references.bib', 'hier'], ['chapitres/', 'lundi'], ['figures/', 'la semaine dernière'], ['main.pdf', 'à l’instant']],
    apart: ['Jamais en ligne en même temps ?', 'Chacun peut continuer à écrire hors ligne. Les modifications se rejoignent d’elles-mêmes dès que vous êtes tous les deux en ligne avec Slashbeam en marche. Si cela n’arrive jamais, un dossier partagé dans Google Drive, OneDrive ou Dropbox les transmet, chiffrées.'],
    leaving: ['Ce qui quitte votre ordinateur', [
      ['Vos modifications', 'Chiffrées, et seulement vers les personnes du projet.'],
      ['Votre adresse internet', 'Les ordinateurs se trouvent grâce à Hyperswarm, un réseau public. Il voit leurs adresses, mais pas qui vous êtes ni ce que vous écrivez.'],
      ['Les demandes d’extensions', 'Quand un document en demande une qui n’est pas dans l’application, elle vient de CTAN, l’archive de LaTeX.'],
      ['Un coup d’œil aux nouveautés', 'Une fois par jour, l’application demande à ce site le numéro de sa dernière version.'],
      ['Rien d’autre', 'Pas de compte, pas de statistiques, pas de publicité.']
    ]],
    end: ['Commencez à écrire', 'Slashbeam est tout nouveau, et n’a pas de certificat payant. Windows peut donc afficher un avertissement au premier lancement : choisissez « Informations complémentaires », puis « Exécuter quand même ». macOS vous demande de l’autoriser une fois, et la page suivante montre comment.'],
    privacy: {
      name: 'Confidentialité',
      description: 'Ce que Slashbeam et ce site savent de vous : presque rien.',
      lead: 'Vos projets sont sur votre ordinateur, et chez les personnes avec qui vous les partagez. Nous ne les voyons jamais.',
      more: [
        ['Ce que voient les autres', 'Les personnes d’un projet voient ses fichiers, le nom que vous vous êtes donné et votre adresse internet.'],
        ['Ce que vous reliez vous-même', 'Si vous choisissez un dossier partagé dans Google Drive, OneDrive ou Dropbox, vos modifications passent aussi par là, chiffrées. Si vous configurez un assistant IA, il peut lire vos projets, et ce sont alors les règles de son éditeur qui s’appliquent.'],
        ['L’application du Microsoft Store', 'Microsoft s’occupe de ses mises à jour, elle ne demande donc pas les nouveautés à ce site. Comme pour toute application du Store, Microsoft sait qui l’installe.'],
        ['Ce site', 'Il n’a ni cookies ni statistiques. GitHub l’héberge, et voit votre adresse internet quand vous l’ouvrez.'],
        ['Vos e-mails', 'Ils ne nous servent qu’à vous répondre, et nous les supprimons si vous le demandez.']
      ],
      since: 'Dernière modification : 30 décembre 2026.'
    },
    licences: ['Slashbeam et ce site utilisent des polices et du code que d’autres offrent gratuitement.', 'Leurs licences'],
    support: {
      name: 'Aide',
      description: 'Comment joindre les auteurs de Slashbeam, et les réponses aux questions les plus fréquentes.',
      heading: 'Écrivez-nous',
      lead: 'Quelque chose ne marche pas, ou il manque quelque chose ? Quelques mots suffisent.',
      write: 'Écrire un e-mail',
      copy: 'Copier l’adresse',
      copied: 'Copiée',
      mail: 'Ce que j’ai fait :\n\n\nCe qui s’est passé :\n\n\nMa version (elle est dans les réglages) :\n',
      tips: ['Il nous est utile de savoir', ['ce que vous avez fait juste avant,', 'ce qui s’est passé, et ce que vous attendiez,', 'votre version, qui est en bas des « {Settings} »,', 'et pour un problème de PDF, ce que LaTeX a dit. C’est dans le menu du projet, sous « {Read everything LaTeX said} ».']],
      open: ['Plutôt en public ?', 'Sur GitHub, d’autres peuvent le voir et participer. Il faut y avoir un compte gratuit. N’y mettez rien de privé.', 'Problèmes et idées sur GitHub'],
      answers: ['C’est peut-être déjà ici', [
        ['Windows affiche un avertissement au premier lancement', 'Slashbeam est tout nouveau, et n’a pas de certificat payant qui dise à Windows qui l’a fait. Choisissez « Informations complémentaires », puis « Exécuter quand même ».'],
        ['Mon Mac ne l’ouvre pas', 'Son auteur n’est pas enregistré auprès d’Apple, le Mac vous demande donc de l’autoriser une fois. Après son refus, allez dans Réglages Système, Confidentialité et sécurité, descendez jusqu’à Sécurité, et cliquez sur « Ouvrir quand même ».'],
        ['Mes modifications n’arrivent pas chez les autres', 'Elles passent directement d’un ordinateur à l’autre. Les deux doivent donc être en ligne avec Slashbeam en marche, même si sa fenêtre est fermée. Dans certains réseaux, comme ceux des entreprises, les ordinateurs ne peuvent pas se joindre directement. Ouvrez alors « {Share} », et choisissez un dossier partagé sous « {Never online at the same time?} ». Chacun dans le projet le fait une fois.'],
        ['J’ai demandé à entrer, et rien ne se passe', 'Quelqu’un qui peut modifier le projet doit vous laisser entrer, pendant que vous êtes tous les deux en ligne avec Slashbeam en marche. En attendant, la demande continue toute seule. En cliquant sur le projet en attente, vous pouvez aussi lui envoyer un e-mail. Si vos réseaux ne vous laissent pas vous connecter, Slashbeam le dit. Un autre aide alors souvent, comme le partage de connexion d’un téléphone.'],
        ['Où sont mes fichiers ?', 'Dans un dossier normal. Ce que vous commencez dans Slashbeam est dans le dossier « Slashbeam » de vos documents, et ce que vous avez ouvert reste où il était. « {Show in folder} », dans le menu d’un projet, vous y mène.'],
        ['J’ai perdu du texte', 'Ctrl+Z annule ce que vous venez de faire. Pour tout ce qui est plus ancien, le menu du projet a « {Earlier versions…} ». Les fichiers supprimés sont dans la Corbeille.'],
        ['LaTeX ne trouve pas une police ou une extension', 'Les extensions arrivent toutes seules, dès que vous êtes en ligne. Pour une police, cliquez sur le + à côté de vos fichiers, et choisissez « {Add a font…} ».'],
        ['Slashbeam demande s’il peut lancer des programmes', 'Certaines extensions, comme minted, ont besoin d’autres programmes. Mais le texte pourrait alors lancer n’importe quel programme sur votre ordinateur. N’acceptez que si vous faites confiance à tous ceux qui écrivent dans le projet.'],
        ['Comment obtenir la prochaine version ?', 'Slashbeam regarde une fois par jour, et affiche un bouton quand il y en a une. Sous Windows, un clic suffit. S’il vous mène plutôt sur ce site, téléchargez-la ici, et installez-la par-dessus la vôtre. Vos projets ne sont pas touchés.']
      ]]
    },
    join: {
      title: 'Une invitation à un projet LaTeX',
      named: 'Vous êtes invité à rejoindre « {} »',
      unnamed: 'Vous êtes invité à rejoindre un projet',
      lead: 'Quelqu’un aimerait écrire un document LaTeX avec vous, dans Slashbeam.',
      get: ['Installez Slashbeam', 'Si vous ne l’avez pas encore. C’est gratuit, et sans compte.'],
      open: ['Ouvrez l’invitation', 'Votre navigateur demande s’il peut ouvrir Slashbeam. Choisissez-y « Rejoindre ».'],
      button: 'Ouvrir dans Slashbeam',
      stuck: 'Rien ne se passe ? Copiez l’invitation, et choisissez « Rejoindre » dans Slashbeam.',
      copy: 'Copier l’invitation',
      copied: 'Copiée',
      phone: 'Slashbeam fonctionne sur les ordinateurs, avec Windows ou macOS. Envoyez-vous cette invitation, et ouvrez-la là-bas.',
      secret: 'Avec ce lien, on peut seulement demander à entrer. Ce qui suit le # reste dans votre navigateur, et ce site ne le voit jamais.',
      broken: 'Cette invitation n’est pas complète',
      again: 'Demandez de nouveau le lien, et copiez-le en entier.'
    },
    missing: ['Il n’y a rien ici', 'Aller au début']
  },

  ar: {
    name: 'العربية',
    title: 'Slashbeam: محرر LaTeX مجاني للكتابة الجماعية دون إنترنت',
    description: 'محرر LaTeX مجاني لنظامي Windows وmacOS للكتابة معًا في الوقت نفسه، كلٌّ على حاسوبه. ملفات محلية، بلا حساب ولا خادم بينكم، ويعمل دون إنترنت.',
    headline: [['اكتبوا', 'معًا', 'في', LATEX('،')], ['كلٌّ', 'على', 'حاسوبه.']],
    lead: 'Slashbeam محرر LaTeX مجاني للكتابة الجماعية يعمل على حاسوبك. تبقى ملفاتك في مجلد عادي، ويُصنع ملف PDF دون إنترنت، وتنتقل التغييرات مباشرة من شخص إلى آخر. بلا حساب ولا اشتراك، ولأي عدد.',
    slider: 'بين نص LaTeX والصفحة النهائية',
    download: 'تنزيل لنظام Windows',
    needs: 'Windows 10 أو 11',
    mac: {
      title: 'Slashbeam لنظام macOS',
      description: 'Slashbeam لأجهزة Mac بشريحة Apple أو بمعالج Intel: التنزيل، وكيفية فتحه أول مرة.',
      download: 'تنزيل لنظام macOS',
      needs: 'macOS 13 أو أحدث',
      lead: 'هو مجاني هنا أيضًا. صانعه غير مسجّل لدى Apple، فذلك يكلّف مالًا كل سنة. لذلك يطلب منك جهاز Mac أن تسمح به مرة واحدة.',
      steps: [
        ['اختر النسخة المناسبة لجهازك', 'في قائمة Apple، يبيّن «حول هذا الـ Mac» ما فيه. الحرف M مع رقم يعني شريحة Apple.'],
        ['ضعه في مجلد التطبيقات', 'افتح الملف، واسحب Slashbeam إلى المجلد الذي بجانبه.'],
        ['اسمح به مرة واحدة', 'افتح Slashbeam. سيقول Mac إنه لم يستطع التحقق منه. أغلق هذه الرسالة دون نقل التطبيق إلى سلة المهملات. ثم انتقل إلى إعدادات النظام، ثم الخصوصية والأمن، وانزل إلى الأمن، وانقر على «فتح على أية حال».']
      ],
      chips: ['شريحة Apple', 'Intel'],
      apple: ['ما تقوله Apple عن ذلك', 'https://support.apple.com/ar-ae/guide/mac-help/mh40616/mac']
    },
    phone: 'يعمل Slashbeam على الحواسيب بنظام Windows أو macOS. افتح slashbeam.com هناك للحصول عليه.',
    picture: 'ثلاثة أشخاص يكتبون بحثًا في Slashbeam: الملفات، ونص LaTeX وفيه مؤشران آخران، والصفحة النهائية.',
    caption: 'تكتب في جانب، وتتبعك الصفحات النهائية في الجانب الآخر.',
    parts: [
      ['معًا، دون حسابات', 'أرسل رابطًا إلى شخص ما، فيطلب الانضمام، وتختار أنت إن كان يمكنه القراءة أو التعديل. يرى كل منكم كلمات الآخرين وهي تُكتب. التغييرات مشفّرة وتنتقل مباشرة بين حواسيبكم. لا يقرؤها أي خادم، ولا خادم يُدفع ثمنه.'],
      ['ملفاتك تبقى ملفات', 'المشروع مجلد عادي. افتح ملفات LaTeX الموجودة لديك، ولو كانت ملفًا واحدًا. يمكن لبرامج أخرى العمل عليها في الوقت نفسه. ودون إنترنت لا يتغير عليك شيء.'],
      ['LaTeX موجود فيه', 'لا حاجة إلى تثبيت شيء قبله. يأتي معه أكثر من 4000 حزمة، وما يطلبه المستند غير ذلك يُجلب مرة واحدة. وإن كان على حاسوبك LaTeX، فسيستخدمه Slashbeam.'],
      ['الإنجليزية والفرنسية والعربية', 'يتحدث التطبيق اللغات الثلاث. تُكتب العربية من اليمين إلى اليسار، في النص وفي ملف PDF، أو تبقى كما تعرفها في LaTeX إن كنت تفضّل ذلك.']
    ],
    people: ['سلمى', 'ياسين', 'هدى'],
    writing: ['\\section{|النتائج|}', 'طريقة |ارتفاع التردد|', 'تخبرنا |بكتلة| الثقبين.'],
    folder: ['الأطروحة', ['main.tex', 'الآن'], ['references.bib', 'أمس'], ['chapters/', 'يوم الاثنين'], ['figures/', 'الأسبوع الماضي'], ['main.pdf', 'الآن']],
    apart: ['لا تتصلون في الوقت نفسه؟', 'يمكن لكل واحد أن يواصل الكتابة دون إنترنت. وتندمج التغييرات من تلقاء نفسها ما إن يتصل كلاكما بالإنترنت وSlashbeam يعمل. وإن لم يحدث ذلك أبدًا، ينقلها مجلد مشترك في Google Drive أو OneDrive أو Dropbox، مشفّرة.'],
    leaving: ['ما الذي يغادر حاسوبك', [
      ['تغييراتك', 'مشفّرة، وإلى من في المشروع فقط.'],
      ['عنوانك على الإنترنت', 'تجد الحواسيب بعضها عبر Hyperswarm، وهي شبكة عامة. ترى عناوينها، لكنها لا تعرف من أنت ولا ماذا تكتب.'],
      ['طلبات الحزم', 'عندما يحتاج مستند إلى حزمة ليست في التطبيق، تأتي من CTAN، أرشيف LaTeX نفسه.'],
      ['السؤال عن الجديد', 'مرة في اليوم، يسأل التطبيق هذا الموقع عن رقم أحدث إصدار.'],
      ['لا شيء غير ذلك', 'لا حساب، ولا إحصاءات، ولا إعلانات.']
    ]],
    end: ['ابدأ الكتابة', 'Slashbeam جديد، وليست لديه شهادة مدفوعة. لذلك قد يعرض Windows تحذيرًا عند أول تشغيل: اختر «مزيد من المعلومات»، ثم «التشغيل على أي حال». أما macOS فيطلب منك أن تسمح به مرة واحدة، والصفحة التالية تبيّن كيف.'],
    privacy: {
      name: 'الخصوصية',
      description: 'ما يعرفه Slashbeam وهذا الموقع عنك: لا شيء تقريبًا.',
      lead: 'مشاريعك على حاسوبك، ولدى من تشاركها معهم. نحن لا نراها أبدًا.',
      more: [
        ['ما يراه الآخرون', 'يرى من معك في المشروع ملفاته، والاسم الذي اخترته لنفسك، وعنوانك على الإنترنت.'],
        ['ما تربطه بنفسك', 'إذا اخترت مجلدًا مشتركًا في Google Drive أو OneDrive أو Dropbox، تمر تغييراتك عبره أيضًا، مشفّرة. وإذا أعددت مساعد ذكاء اصطناعي، يمكنه قراءة مشاريعك، وتسري عندئذ قواعد الجهة التي تصنعه.'],
        ['التطبيق من Microsoft Store', 'تتولى Microsoft تحديثاته، فلا يسأل هذا الموقع عن الجديد. وكما في كل تطبيق هناك، تعرف Microsoft من يثبّته.'],
        ['هذا الموقع', 'ليس فيه ملفات تعريف ارتباط ولا إحصاءات. تستضيفه GitHub، وترى عنوانك على الإنترنت عندما تفتحه.'],
        ['رسائلك إلينا', 'لا نستخدمها إلا للرد عليك، ونحذفها إذا طلبت ذلك.']
      ],
      since: 'آخر تعديل: 30 ديسمبر 2026.'
    },
    licences: ['يستخدم Slashbeam وهذا الموقع خطوطًا وبرمجيات يتيحها أصحابها مجانًا.', 'تراخيصها'],
    support: {
      name: 'المساعدة',
      description: 'كيف تتواصل مع صانعي Slashbeam، وإجابات عن أكثر الأسئلة شيوعًا.',
      heading: 'اكتب إلينا',
      lead: 'هل هناك شيء لا يعمل، أو شيء ينقصك؟ تكفي بضع كلمات.',
      write: 'كتابة رسالة',
      copy: 'نسخ العنوان',
      copied: 'تم النسخ',
      mail: 'ما فعلته:\n\n\nما حدث:\n\n\nالإصدار الذي لدي (تجده في الإعدادات):\n',
      tips: ['يفيدنا أن نعرف', ['ما فعلته قبل ذلك مباشرة،', 'وما حدث، وما كنت تتوقعه،', 'وإصدارك، وتجده في أسفل «{Settings}»،', 'وإن كانت المشكلة في ملف PDF، فما قاله LaTeX. تجده في قائمة المشروع، تحت «{Read everything LaTeX said}».']],
      open: ['تفضّل الكتابة علنًا؟', 'على GitHub يمكن للآخرين أن يروا ما كتبت ويشاركوا. يلزمك حساب مجاني هناك. لا تكتب فيه شيئًا خاصًا.', 'مشكلات وأفكار على GitHub'],
      answers: ['ربما تجد الجواب هنا', [
        ['يعرض Windows تحذيرًا عند أول تشغيل', 'Slashbeam جديد، وليست لديه شهادة مدفوعة تخبر Windows بمن صنعه. اختر «مزيد من المعلومات»، ثم «التشغيل على أي حال».'],
        ['جهاز Mac لا يفتحه', 'صانعه غير مسجّل لدى Apple، لذلك يطلب منك Mac أن تسمح به مرة واحدة. بعد أن يرفض فتحه، انتقل إلى إعدادات النظام، ثم الخصوصية والأمن، وانزل إلى الأمن، وانقر على «فتح على أية حال».'],
        ['لا تصل تغييراتي إلى الآخرين', 'تنتقل التغييرات مباشرة من حاسوب إلى آخر. لذلك يجب أن يكون كلاكما متصلًا بالإنترنت وSlashbeam يعمل، ولو كانت نافذته مغلقة. في بعض الشبكات، كشبكات الشركات، لا تستطيع الحواسيب الوصول إلى بعضها مباشرة. افتح عندها «{Share}»، واختر مجلدًا مشتركًا تحت «{Never online at the same time?}». يفعل ذلك كل من في المشروع مرة واحدة.'],
        ['طلبت الانضمام، ولا يحدث شيء', 'يجب أن يسمح لك بالدخول شخص يمكنه تعديل المشروع، بينما تكونان متصلين بالإنترنت وSlashbeam يعمل لديكما. وحتى ذلك الحين يستمر الطلب من تلقاء نفسه. وإذا نقرت على المشروع المنتظر، يمكنك أيضًا أن ترسل إليه بريدًا إلكترونيًا. وإن لم تسمح شبكتاكما بالاتصال بينكما، يخبرك Slashbeam بذلك. وغالبًا ما تفيد عندها شبكة أخرى، مثل نقطة اتصال الهاتف.'],
        ['أين ملفاتي؟', 'في مجلد عادي. ما تبدؤه في Slashbeam تجده في مجلد «Slashbeam» ضمن مستنداتك، وما فتحته يبقى في مكانه. ويأخذك إليه «{Show in folder}» في قائمة المشروع.'],
        ['فقدت نصًا', 'يتراجع Ctrl+Z عما فعلته للتو. ولما قبل ذلك، تجد في قائمة المشروع «{Earlier versions…}». والملفات المحذوفة في سلة المحذوفات.'],
        ['لا يجد LaTeX خطًا أو حزمة', 'تأتي الحزم من تلقاء نفسها ما دمت متصلًا بالإنترنت. أما الخط، فانقر على علامة + بجانب ملفاتك، واختر «{Add a font…}».'],
        ['يسأل Slashbeam إن كان يُسمح ببدء برامج', 'تحتاج بعض الحزم، مثل minted، إلى برامج أخرى. لكن النص قد يشغّل عندها أي برنامج على حاسوبك. لا تسمح بذلك إلا إذا كنت تثق بكل من يكتب في المشروع.'],
        ['كيف أحصل على الإصدار التالي؟', 'يبحث Slashbeam عنه مرة في اليوم، ويعرض زرًا عندما يتوفر. في Windows تكفي نقرة عليه. وإن أخذك إلى هذا الموقع بدلًا من ذلك، فنزّله من هنا، وثبّته فوق الإصدار الذي لديك. ولن يمس ذلك مشاريعك.']
      ]]
    },
    join: {
      title: 'دعوة إلى مشروع LaTeX',
      named: 'أنت مدعو إلى «{}»',
      unnamed: 'أنت مدعو إلى مشروع',
      lead: 'يود شخص ما كتابة مستند LaTeX معك في Slashbeam.',
      get: ['احصل على Slashbeam', 'إن لم يكن لديك بعد. هو مجاني، ودون حساب.'],
      open: ['افتح الدعوة', 'سيسألك المتصفح إن كان يستطيع فتح Slashbeam. اختر هناك «انضمام».'],
      button: 'فتح في Slashbeam',
      stuck: 'لا يحدث شيء؟ انسخ الدعوة، واختر «انضمام» في Slashbeam.',
      copy: 'نسخ الدعوة',
      copied: 'تم النسخ',
      phone: 'يعمل Slashbeam على الحواسيب بنظام Windows أو macOS. أرسل هذه الدعوة إلى نفسك، وافتحها هناك.',
      secret: 'لا يتيح هذا الرابط سوى طلب الانضمام. وما يلي علامة # يبقى في متصفحك، فلا يراه هذا الموقع أبدًا.',
      broken: 'هذه الدعوة غير كاملة',
      again: 'اطلب الرابط مرة أخرى، وانسخه كاملًا.'
    },
    missing: ['لا يوجد شيء هنا', 'الذهاب إلى البداية']
  },

  tr: { // The app itself doesn't speak Turkish yet. So its buttons and its picture are the English ones.
    name: 'Türkçe',
    title: 'Slashbeam: çevrimdışı da çalışan ücretsiz ortak LaTeX editörü',
    description: 'Windows ve macOS için ücretsiz LaTeX editörü. Kendi bilgisayarlarınızda, aynı anda birlikte yazın. Yerel dosyalar, hesap yok, arada sunucu yok, internetsiz de çalışır.',
    headline: [['Birlikte', LATEX(',')], ['kendi', 'bilgisayarınızda.']],
    lead: 'Slashbeam, kendi bilgisayarınızda çalışan ücretsiz bir ortak LaTeX editörüdür. Dosyalarınız normal bir klasörde kalır, PDF internetsiz hazırlanır ve değişiklikler doğrudan kişiden kişiye gider. Hesap yok, abonelik yok, kişi sınırı yok.',
    slider: 'LaTeX kaynağı ile bitmiş sayfa arasında',
    download: 'Windows için indir',
    needs: 'Windows 10 veya 11',
    mac: {
      title: 'macOS için Slashbeam',
      description: 'Apple çipli veya Intel işlemcili Mac’ler için Slashbeam: indirme ve ilk açılışta yapılacaklar.',
      download: 'macOS için indir',
      needs: 'macOS 13 veya üstü',
      lead: 'Burada da ücretsiz. Geliştiricisi Apple’a kayıtlı değil, çünkü bu her yıl para istiyor. Bu yüzden Mac’iniz bir kez izin vermenizi ister.',
      steps: [
        ['Mac’inize uygun olanı seçin', 'Apple menüsündeki “Bu Mac Hakkında” hangisi olduğunu gösterir. M harfi ve bir sayı, Apple çipi demektir.'],
        ['Uygulamalar klasörüne koyun', 'Dosyayı açın ve Slashbeam’i yanındaki klasörün üzerine sürükleyin.'],
        ['Bir kez izin verin', 'Slashbeam’i açın. Mac, uygulamayı doğrulayamadığını söyler. Bu mesajı, uygulamayı çöp sepetine taşımadan kapatın. Sonra Sistem Ayarları’nda Gizlilik ve Güvenlik bölümüne girin, Güvenlik kısmına inin ve “Yine de Aç”ı tıklayın.']
      ],
      chips: ['Apple çipi', 'Intel'],
      apple: ['Apple bu konuda ne diyor', 'https://support.apple.com/tr-tr/guide/mac-help/mh40616/mac']
    },
    phone: 'Slashbeam, Windows veya macOS yüklü bilgisayarlarda çalışır. İndirmek için slashbeam.com adresini orada açın.',
    picture: 'Üç kişi Slashbeam’de bir makale yazıyor: dosyalar, içinde iki imleç daha olan LaTeX metni ve bitmiş sayfa.',
    caption: 'Bir tarafta siz yazarsınız, diğer tarafta bitmiş sayfalar belirir.',
    parts: [
      ['Birlikte, hesap açmadan', 'Birine bağlantı gönderin. Katılmak istediğinde, yalnızca okuyabileceğini mi yoksa düzenleyebileceğini de mi siz seçersiniz. Herkes diğerlerinin yazdıklarını anında görür. Değişiklikler şifrelenir ve doğrudan bilgisayarlarınız arasında gider. Hiçbir sunucu okumaz, parası ödenecek bir sunucu da yoktur.'],
      ['Dosyalarınız dosya olarak kalır', 'Proje, normal bir klasördür. Elinizdeki LaTeX belgelerini, tek bir dosya bile olsa, açabilirsiniz. Başka programlar da aynı anda üzerinde çalışabilir. İnternet yokken sizin için hiçbir şey değişmez.'],
      ['LaTeX zaten içinde', 'Önceden bir şey kurmanız gerekmez. 4.000’den fazla paket birlikte gelir, belgenin istediği diğerleri ise bir kez indirilir. Bilgisayarınızda zaten LaTeX varsa Slashbeam onu kullanır.'],
      ['Menüler henüz Türkçe değil', 'Uygulama şimdilik İngilizce, Fransızca ve Arapça konuşuyor. Belgelerinizi ise Türkçe de yazabilirsiniz.']
    ],
    people: ['Elif', 'Mert', 'Zeynep'],
    writing: ['\\section{|Sonuçlar|}', 'Frekansın |nasıl arttığı|', 'bize |iki kütleyi| anlatır.'],
    folder: ['Tez', ['main.tex', 'az önce'], ['references.bib', 'dün'], ['bolumler/', 'pazartesi'], ['sekiller/', 'geçen hafta'], ['main.pdf', 'az önce']],
    apart: ['Aynı anda çevrimiçi olamıyor musunuz?', 'Herkes çevrimdışıyken de yazmaya devam edebilir. İkiniz de çevrimiçi olduğunuzda ve Slashbeam çalışırken değişiklikler kendiliğinden birleşir. Bu hiç olmuyorsa Google Drive, OneDrive veya Dropbox’taki ortak bir klasör onları şifreli olarak iletir.'],
    leaving: ['Bilgisayarınızdan neler çıkar', [
      ['Değişiklikleriniz', 'Şifreli olarak, yalnızca projedeki kişilere.'],
      ['İnternet adresiniz', 'Bilgisayarlar birbirini herkese açık bir ağ olan Hyperswarm üzerinden bulur. Bu ağ adreslerini görür, ama kim olduğunuzu ve ne yazdığınızı görmez.'],
      ['Paket istekleri', 'Bir belge uygulamada olmayan bir paket istediğinde, paket LaTeX’in kendi arşivi CTAN’dan gelir.'],
      ['Yenilik kontrolü', 'Uygulama günde bir kez bu siteye en yeni sürümün numarasını sorar.'],
      ['Başka hiçbir şey', 'Hesap yok, istatistik yok, reklam yok.']
    ]],
    end: ['Yazmaya başlayın', 'Slashbeam yeni ve ücretli bir sertifikası yok. Bu yüzden Windows ilk açılışta uyarı gösterebilir: “Ek bilgi”yi, ardından “Yine de çalıştır”ı seçin. macOS bir kez izin vermenizi ister, sonraki sayfa nasıl yapılacağını gösterir.'],
    privacy: {
      name: 'Gizlilik',
      description: 'Slashbeam’in ve bu sitenin hakkınızda bildikleri: neredeyse hiçbir şey.',
      lead: 'Projeleriniz sizin bilgisayarınızda ve paylaştığınız kişilerdedir. Biz onları hiçbir zaman görmeyiz.',
      more: [
        ['Diğerleri neler görür', 'Sizinle aynı projede olanlar projenin dosyalarını, kendinize verdiğiniz adı ve internet adresinizi görür.'],
        ['Sizin bağladıklarınız', 'Google Drive, OneDrive veya Dropbox’ta ortak bir klasör seçerseniz, değişiklikleriniz şifreli olarak oradan da geçer. Bir yapay zekâ asistanı bağlarsanız projelerinizi okuyabilir ve o zaman onu yapan şirketin kuralları geçerli olur.'],
        ['Microsoft Store’daki uygulama', 'Güncellemeleriyle Microsoft ilgilenir, bu yüzden bu siteye yenilik sormaz. Oradaki her uygulamada olduğu gibi, Microsoft kimin indirdiğini bilir.'],
        ['Bu site', 'Çerez ve istatistik kullanmaz. Siteyi GitHub yayınlar ve açtığınızda internet adresinizi görür.'],
        ['Bize yazdığınız e-postalar', 'Onları yalnızca size yanıt vermek için kullanırız ve isterseniz sileriz.']
      ],
      since: 'Son değişiklik: 30 Aralık 2026.'
    },
    licences: ['Slashbeam ve bu site, başkalarının ücretsiz sunduğu yazı tiplerini ve kodları kullanıyor.', 'Lisansları'],
    support: {
      name: 'Destek',
      description: 'Slashbeam’i yapanlara nasıl ulaşırsınız ve en çok sorulanların yanıtları.',
      heading: 'Bize yazın',
      lead: 'Bir şey çalışmıyor mu, yoksa bir eksik mi var? Birkaç kelime yeter.',
      write: 'E-posta yaz',
      copy: 'Adresi kopyala',
      copied: 'Kopyalandı',
      mail: 'Ne yaptım:\n\n\nNe oldu:\n\n\nSürümüm (ayarlarda yazıyor):\n',
      tips: ['Şunları bilmek işimize yarar', ['hemen öncesinde ne yaptığınız,', 'ne olduğu ve ne beklediğiniz,', 'sürümünüz: “{Settings}” bölümünün en altında yazar,', 'sorun PDF ile ilgiliyse LaTeX’in ne dediği: projenin menüsünde, “{Read everything LaTeX said}” altında.']],
      open: ['Herkese açık yazmak ister misiniz?', 'GitHub’da başkaları da görüp katılabilir. Bunun için orada ücretsiz bir hesap gerekir. Özel bilgileri yazmayın.', 'GitHub’da sorunlar ve fikirler'],
      answers: ['Belki yanıtı buradadır', [
        ['Windows ilk açılışta uyarı veriyor', 'Slashbeam yeni ve Windows’a onu kimin yaptığını söyleyen ücretli bir sertifikası yok. “Ek bilgi”yi, ardından “Yine de çalıştır”ı seçin.'],
        ['Mac’im uygulamayı açmıyor', 'Geliştiricisi Apple’a kayıtlı değil, bu yüzden Mac bir kez izin vermenizi ister. Açmayı reddettikten sonra Sistem Ayarları’nda Gizlilik ve Güvenlik bölümüne girin, Güvenlik kısmına inin ve “Yine de Aç”ı tıklayın.'],
        ['Değişikliklerim diğerlerine ulaşmıyor', 'Değişiklikler doğrudan bir bilgisayardan diğerine gider. Bu yüzden ikisi de çevrimiçi olmalı ve Slashbeam çalışıyor olmalı, penceresi kapalı olsa bile. Şirket ağları gibi bazı ağlarda bilgisayarlar birbirine doğrudan ulaşamaz. O zaman “{Share}” penceresini açın ve “{Never online at the same time?}” altında ortak bir klasör seçin. Projedeki herkes bunu bir kez yapar.'],
        ['Katılmak istedim ama bir şey olmuyor', 'Projeyi düzenleyebilen birinin sizi içeri alması gerekir. Bunun için ikiniz de çevrimiçi olmalısınız ve Slashbeam çalışmalı. O zamana kadar isteğiniz kendiliğinden tekrarlanır. Bekleyen projeye tıklarsanız ona e-posta da gönderebilirsiniz. Ağlarınız bağlantıya izin vermiyorsa Slashbeam bunu söyler. O zaman çoğu kez başka bir ağ işe yarar, örneğin telefonunuzun internet paylaşımı.'],
        ['Dosyalarım nerede?', 'Normal bir klasörde. Slashbeam’de başlattıklarınız, belgelerinizdeki “Slashbeam” klasöründedir. Sonradan açtıklarınız ise olduğu yerde kalır. Projenin menüsündeki “{Show in folder}” sizi oraya götürür.'],
        ['Yazdıklarımın bir kısmı kayboldu', 'Ctrl+Z son yaptığınızı geri alır. Daha eskisi için projenin menüsünde “{Earlier versions…}” vardır. Silinen dosyalar Geri Dönüşüm Kutusu’ndadır.'],
        ['LaTeX bir yazı tipini veya paketi bulamıyor', 'Paketler, çevrimiçi olduğunuz anda kendiliğinden gelir. Yazı tipi için dosyalarınızın yanındaki + işaretine tıklayın ve “{Add a font…}” seçeneğini seçin.'],
        ['Program başlatıp başlatamayacağını soruyor', 'minted gibi bazı paketler başka programlara ihtiyaç duyar. Ama o zaman metin, bilgisayarınızdaki her programı başlatabilir. Yalnızca projede yazan herkese güveniyorsanız izin verin.'],
        ['Yeni sürümü nasıl alırım?', 'Slashbeam günde bir kez bakar ve yeni sürüm varsa bir düğme gösterir. Windows’ta ona tıklamanız yeter. Düğme sizi bu siteye getirirse, yeni sürümü buradan indirip eskisinin üzerine kurun. Projelerinize dokunulmaz.']
      ]]
    },
    join: {
      title: 'Bir LaTeX projesine davet',
      named: '“{}” projesine davetlisiniz',
      unnamed: 'Bir projeye davetlisiniz',
      lead: 'Biri sizinle Slashbeam’de bir LaTeX belgesi yazmak istiyor.',
      get: ['Slashbeam’i indirin', 'Henüz yoksa. Ücretsizdir ve hesap gerekmez.'],
      open: ['Daveti açın', 'Tarayıcınız Slashbeam’i açıp açamayacağını sorar. Açılınca “Join”i seçin.'],
      button: 'Slashbeam’de aç',
      stuck: 'Bir şey olmuyor mu? Daveti kopyalayın ve Slashbeam’de “Join”i seçin.',
      copy: 'Daveti kopyala',
      copied: 'Kopyalandı',
      phone: 'Slashbeam, Windows veya macOS yüklü bilgisayarlarda çalışır. Bu daveti kendinize gönderin ve orada açın.',
      secret: 'Bu bağlantıyla yalnızca katılma isteği gönderilebilir. # işaretinden sonrası tarayıcınızda kalır, bu site onu hiçbir zaman görmez.',
      broken: 'Bu davet eksik',
      again: 'Bağlantıyı yeniden isteyin ve tamamını kopyalayın.'
    },
    missing: ['Burada bir şey yok', 'Başa dön']
  }
}

/** Some of the packages that come with the app, by the names that people know them by. Those with a * are what nearly everybody uses. */
export const PACKAGES = `amsmath* mathtools graphicx* hyperref* tikz* pgfplots biblatex* siunitx* babel* polyglossia geometry* microtype booktabs* cleveref xcolor listings
  minted beamer* memoir scrartcl fontspec unicode-math natbib* csquotes enumitem caption float algorithm2e fancyhdr titlesec setspace todonotes glossaries pdfpages longtable
  multirow tcolorbox mhchem* chemfig circuitikz forest xskak physics braket cancel soul ulem wrapfig lettrine IEEEtran* acmart elsarticle revtex llncs apa7 moderncv* standalone
  subfiles import svg lipsum blindtext datetime2 fontawesome5 amsthm amssymb* lmodern newtx xypic tikz-cd tikz-feynman chemformula chemmacros units stmaryrd mathdots
  mleftright nicematrix arydshln colortbl makecell threeparttable pdflscape changepage marginnote sidenotes footmisc endnotes zref nameref bookmark url breakurl doi orcidlink
  qrcode tikzmark adjustbox background draftwatermark fancyvrb verbatimbox xstring etoolbox bidi arabtex amiri hyphenat ragged2e parskip titling tocloft tocbibind appendix
  preprint abstract paracol musixtex* songs crossword skak chessboard bohr bodegraph pgfgantt pgf-umlsd smartdiagram sankey venndiagram prooftrees bussproofs semantic syntax
  tablefootnote exam exercise probsoln answers cuisine leaflet labels textpos currvita europecv curve plantuml gnuplottex pythontex`.trim().split(/\s+/)
