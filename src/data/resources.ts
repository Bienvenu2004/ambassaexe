/* ───────────────────────────────────────────────────────────────────────────
   LES RESSOURCES GRATUITES

   Chaque entrée est un article : une image, un texte, et un ou plusieurs
   liens vers l'outil. C'est toi qui décides de ce qui entre ici.

   Pour en ajouter une : copie un bloc entier, change les valeurs, et place
   l'image dans public/ressources/ (deux tailles, voir GUIDE.md § 3 bis).
   Pour la retirer sans perdre le texte : published: false.
   ─────────────────────────────────────────────────────────────────────────── */

export interface ResourceLink {
  label: string;
  url: string;
  /** Une ligne sous le lien, par exemple la condition d'accès. */
  note?: string;
}

/** Un texte à copier : un prompt, une consigne ou une commande d'installation. */
export interface ResourcePrompt {
  title: string;
  /** \n pour aller à la ligne. */
  text: string;
}

export interface Resource {
  id: string;
  /** Apparaît dans l'adresse : /ressource/mon-slug */
  slug: string;
  title: string;
  /** Une phrase, sur la carte. */
  excerpt: string;
  /** Le texte de l'article. Chaque chaîne = un paragraphe. */
  body: string[];
  /** Nom du fichier dans public/ressources/, sans extension ni -sm. */
  image?: string;
  imageAlt?: string;
  /** Les outils présentés, avec leur lien. */
  links: ResourceLink[];
  /** Les prompts et commandes, chacun avec son bouton « Copier ». */
  prompts?: ResourcePrompt[];
  /** Ce qu'on peut en faire concrètement. */
  useCases?: string[];
  /** Encadré « à savoir » : code d'invitation, limite, précaution. */
  notice?: { title: string; text: string };
  /** Format ISO AAAA-MM-JJ. Sert au tri. */
  date: string;
  published: boolean;
  tags?: string[];
}

export const RESOURCES: Resource[] = [

  {
    id: "r-cinetic",
    slug: "cinetic-motion-design",
    title: "Cinetic : ton motion design de pro avec Claude",
    excerpt:
      "Installe Cinetic dans Claude Code ou Codex, prépare Python et FFmpeg, puis demande ta première pub avec un prompt prêt à copier.",
    body: [
      "Cinetic est un plugin gratuit et libre (licence MIT) de Leon Lin. Il donne à ton agent les règles d'un directeur artistique : l'histoire, le rythme, les transitions, le son et le contrôle des images.",
      "Étape 1. Installe le plugin. Dans Claude Code, tape les deux commandes ci-dessous, l'une après l'autre. Dans Codex, les commandes se tapent dans ton terminal.",
      "Étape 2. Installe Python 3.10 ou plus récent et FFmpeg. Ce sont eux qui fabriquent le fichier vidéo sur ton ordinateur. Sous Windows, deux commandes suffisent, puis ferme et rouvre ton terminal.",
      "Étape 3. Ajoute les bibliothèques de dessin et de son avec la commande pip, dans le dossier de ton film.",
      "Étape 4. Décris ta pub comme à une agence : le produit, l'ambiance, la durée, le format. Demande aussi le code source, pour pouvoir changer un mot et relancer.",
    ],
    image: "cinetic-motion-design",
    imageAlt: "Trois affiches de pub, un soda, un burger et une montre ouverte, avec un petit robot et une table de montage",
    links: [
      {
        label: "Cinetic sur GitHub",
        url: "https://github.com/Leonxlnx/cinetic",
        note: "Le dépôt officiel, avec les films de lancement et la documentation.",
      },
    ],
    prompts: [
      {
        title: "Installer dans Claude Code (une ligne à la fois)",
        text: "/plugin marketplace add Leonxlnx/cinetic\n/plugin install cinetic@cinetic",
      },
      {
        title: "Installer dans Codex (dans ton terminal)",
        text: "codex plugin marketplace add Leonxlnx/cinetic\ncodex plugin add cinetic@cinetic",
      },
      {
        title: "Python et FFmpeg sous Windows",
        text: "winget install Python.Python.3.12\nwinget install Gyan.FFmpeg",
      },
      {
        title: "Les bibliothèques Python",
        text: "python -m pip install numpy scipy skia-python uharfbuzz opencv-python-headless",
      },
      {
        title: "Ta première pub",
        text: "Utilise Cinetic Studio pour créer une pub verticale de 15 secondes, en 1080 x 1920 et 60 images par seconde.\n\nProduit : [ton produit, en une phrase]\nAmbiance : [trois adjectifs et deux couleurs]\nMoment fort : [ce que l'on doit retenir, par exemple le produit qui s'ouvre pièce par pièce]\nTexte à l'écran : [ton slogan]\n\nMontre-moi d'abord le déroulé et une image de chaque plan. Attends mon accord avant le rendu. Livre la vidéo, le code source et la liste des sons avec leur licence.",
      },
      {
        title: "Changer un détail et relancer",
        text: "Garde tout le film. Change seulement [la couleur, le goût, le slogan] : mets [nouvelle valeur]. Montre-moi une image avant et après, puis relance le rendu.",
      },
    ],
    useCases: [
      "Une pub de produit pour une petite marque",
      "Le film de lancement d'une application",
      "Une vidéo courte à proposer à tes clients",
    ],
    notice: {
      title: "Avant de commencer",
      text: "Cinetic est gratuit, mais il te faut un abonnement à Claude ou à Codex pour faire travailler l'agent. Une première version demande souvent plusieurs corrections. Les trois pubs de la vidéo sont les nôtres, pour des marques inventées : elles utilisent aussi three.js pour la 3D. Les films officiels de Leon Lin ne sont pas libres de droits : ne les réutilise pas comme les tiens.",
    },
    date: "2027-01-01",
    published: true,
    tags: ["Claude Code", "Vidéo", "Motion design"],
  },
  {
    id: "r-11-skills-youtube",
    slug: "11-skills-youtube",
    title: "11 skills gratuites pour ta chaîne YouTube",
    excerpt:
      "Un seul dépôt, onze skills : idées, script, montage, titre, chapitres, commentaires. Claude suit ta chaîne du premier brouillon jusqu'à l'analyse après publication.",
    body: [
      "Le dépôt couvre les trois moments d'une vidéo. Avant de filmer : /yt-viral, /yt-plan et /yt-script. Pendant le montage : /yt-edit, /yt-package, /yt-chapters et /yt-seo. Après la publication : /yt-retention, /yt-shorts, /yt-comment et /yt-audit.",
      "Il n'y a ni clé ni inscription, et rien n'est publié à ta place. Commence par le fichier voice.md : c'est lui qui apprend à Claude ta façon de parler. Sans lui, tous les textes se ressemblent.",
    ],
    image: "11-skills-youtube",
    imageAlt: "Une équipe de petits robots autour d'une chaîne YouTube",
    links: [
      {
        label: "youtube-agent-skill",
        url: "https://github.com/Jakeschincariol/youtube-agent-skill",
        note: "Gratuit, licence MIT, sans clé d'API.",
      },
    ],
    prompts: [
      {
        title: "Installer dans Claude Code",
        text: "/plugin marketplace add Jakeschincariol/youtube-agent-skill\n/plugin install youtube-agent",
      },
      {
        title: "À faire en premier : ta voix",
        text: "Voici le texte de trois de mes vidéos : [textes]. Remplis mon fichier voice.md avec ma façon de parler : mes mots, la longueur de mes phrases, ce que je ne dis jamais.",
      },
    ],
    date: "2026-12-23",
    published: true,
    tags: ["YouTube", "skills Claude", "open source", "gratuit"],
  },

  {
    id: "r-monter-avec-claude-etape-par-etape",
    slug: "monter-avec-claude-etape-par-etape",
    title: "Monter ta vidéo avec Claude, étape par étape",
    excerpt:
      "Trois éditeurs gratuits où Claude et toi touchez la même timeline. Tu vois chaque coupe, tu corriges un passage, et il ne recommence pas tout.",
    body: [
      "Quand tu demandes un montage complet en une fois, tu attends, tu découvres un défaut, et tout repart de zéro. Ces trois outils règlent le problème de la même façon : le projet reste ouvert, et l'IA modifie seulement ce que tu désignes.",
      "FableCut s'ouvre dans ton navigateur. Kadr est une application de bureau avec Claude Code à l'intérieur. HyperFrames sert plutôt aux animations, aux titres et aux schémas.",
    ],
    image: "monter-avec-claude-etape-par-etape",
    imageAlt: "Un petit robot devant une timeline de montage",
    links: [
      {
        label: "FableCut",
        url: "https://github.com/ronak-create/FableCut",
        note: "Dans le navigateur. Licence MIT.",
      },
      {
        label: "Kadr",
        url: "https://github.com/HelpFreedom/kadr",
        note: "Application de bureau. Licence GPL-3.0.",
      },
      {
        label: "HyperFrames",
        url: "https://github.com/heygen-com/hyperframes",
        note: "Animations et titres. Licence Apache 2.0.",
      },
    ],
    prompts: [
      {
        title: "Installer FableCut",
        text: "npx -y fablecut\nclaude mcp add -s user fablecut -- npx -y fablecut mcp",
      },
      {
        title: "Installer Kadr",
        text: "git clone https://github.com/HelpFreedom/kadr.git\ncd kadr\nnpm ci\nnpm run dev",
      },
      {
        title: "Installer HyperFrames",
        text: "npx skills add heygen-com/hyperframes",
      },
      {
        title: "Le prompt",
        text: "On monte cette vidéo par étapes. Étape 1 : la coupe. Étape 2 : le texte. Étape 3 : le son. Après chaque étape, arrête-toi, montre-moi le résultat et attends mon accord avant de continuer. Si je demande une correction, change seulement ce passage.",
      },
    ],
    date: "2026-12-23",
    published: true,
    tags: ["montage vidéo", "Claude Code", "open source", "gratuit"],
  },

  {
    id: "r-postiz-calendrier-de-contenu",
    slug: "postiz-calendrier-de-contenu",
    title: "Postiz : ton calendrier de contenu tenu par Claude",
    excerpt:
      "Un outil open source qui se branche à Claude avec un connecteur officiel. L'IA prépare tes posts en brouillon, tu relis, puis tu programmes.",
    body: [
      "Tu connectes Postiz depuis les connecteurs de Claude, puis tu relies tes réseaux : Instagram, TikTok, YouTube, LinkedIn et bien d'autres. Ensuite, tu demandes ta semaine en une phrase.",
      "Donne d'abord trois de tes anciens posts à Claude, pour qu'il parte de ta façon d'écrire. Et garde la relecture : une IA peut inventer un chiffre, et c'est ton nom qui est dessus.",
    ],
    image: "postiz-calendrier-de-contenu",
    imageAlt: "Un petit robot devant un calendrier de publications",
    links: [
      {
        label: "Postiz pour Claude",
        url: "https://postiz.com/claude",
        note: "Open source. Vérifie le prix de la version hébergée avant de t'engager.",
      },
    ],
    prompts: [
      {
        title: "Préparer la semaine",
        text: "Avec Postiz, prépare mon calendrier de la semaine prochaine : [nombre] posts sur [sujets], pour [réseaux]. Enregistre tout en brouillon. Ne programme rien et ne publie rien. Donne-moi un tableau : jour, heure, réseau, texte.",
      },
      {
        title: "Une fois relu",
        text: "Programme seulement les posts que je viens de valider : [liste].",
      },
    ],
    notice: {
      title: "Pour garder la main",
      text: "Laisse Claude en brouillon, relis chaque post, et ne connecte que les comptes dont tu as besoin.",
    },
    date: "2026-12-23",
    published: true,
    tags: ["réseaux sociaux", "connecteur Claude", "open source"],
  },

  {
    id: "r-claude-code-ordinateur-ferme",
    slug: "claude-code-ordinateur-ferme",
    title: "Claude Code travaille, ton ordinateur fermé",
    excerpt:
      "Les sessions dans le cloud : tu lances une mission, tu fermes l'écran, et tu relis le résultat plus tard. Avec la commande et la forme d'une bonne mission.",
    body: [
      "D'habitude, quand tu rabats l'écran, l'agent s'arrête. Avec une session dans le cloud, ton projet est copié sur une machine d'Anthropic et le travail continue là-bas. Tu le suis depuis ton navigateur ou ton téléphone.",
      "Tu peux aussi programmer une tâche, chaque nuit ou chaque lundi (aperçu de recherche). Une bonne mission tient en trois points : un seul but, la façon de vérifier, et quand s'arrêter.",
    ],
    image: "claude-code-ordinateur-ferme",
    imageAlt: "La nuit, un petit robot travaille pendant que l'ordinateur est fermé",
    links: [
      {
        label: "Claude Code sur le web",
        url: "https://code.claude.com/docs/en/claude-code-on-the-web",
        note: "La documentation officielle, en anglais.",
      },
      {
        label: "Les tâches programmées",
        url: "https://code.claude.com/docs/en/routines",
        note: "Aperçu de recherche : le fonctionnement peut changer.",
      },
    ],
    prompts: [
      {
        title: "Lancer une mission depuis le terminal",
        text: "claude --cloud \"Corrige le bug [décris-le]. Lance les tests. Ouvre une pull request et explique ce que tu as changé.\"",
      },
    ],
    notice: {
      title: "Ce qu'il faut avoir",
      text: "Un abonnement Claude payant et un projet sur GitHub. Le travail compte dans les limites de ton abonnement. Relis la pull request avant de la fusionner.",
    },
    date: "2026-12-23",
    published: true,
    tags: ["Claude Code", "cloud", "automatisation"],
  },

  {
    id: "r-cartes-animees-avec-claude",
    slug: "cartes-animees-avec-claude",
    title: "Des cartes animées avec Claude",
    excerpt:
      "Un fond de carte libre de droits, un style, un trajet et trois étiquettes : le prompt pour raconter une histoire sur une carte, en vidéo.",
    body: [
      "Une bonne carte animée ne montre pas un lieu, elle montre un mouvement. Il te faut quatre choses : un vrai fond de carte, un style avec une seule couleur forte, une ligne que la caméra suit, et des étiquettes très courtes.",
      "Le plus important est le fond. Natural Earth donne gratuitement des cartes du monde entier, dans le domaine public. Demande à Claude de s'en servir plutôt que de dessiner les frontières de mémoire.",
    ],
    image: "cartes-animees-avec-claude",
    imageAlt: "Une carte ancienne avec un trajet animé",
    links: [
      {
        label: "Natural Earth",
        url: "https://www.naturalearthdata.com",
        note: "Fonds de carte gratuits, domaine public.",
      },
    ],
    prompts: [
      {
        title: "Le prompt",
        text: "Fais une carte animée en code (SVG), de 10 secondes, au format 9:16.\n1. Fond de carte : les données Natural Earth de [région]. Ne dessine pas les frontières de mémoire.\n2. Style : papier ancien, couleurs passées, une seule couleur forte pour [pays].\n3. Trajet : une ligne va de [lieu A] à [lieu B], la caméra la suit.\n4. Étiquettes : [date], [nom], [chiffre]. Pas de phrase.\nMontre-moi une image par seconde avant de faire la vidéo.",
      },
    ],
    notice: {
      title: "Avant de publier",
      text: "Compare les frontières avec une vraie carte, et vérifie la date et le chiffre dans deux sources.",
    },
    date: "2026-12-23",
    published: true,
    tags: ["motion design", "carte", "prompt", "gratuit"],
  },

  {
    id: "r-3-repos-pour-animer-tes-videos",
    slug: "3-repos-pour-animer-tes-videos",
    title: "3 repos gratuits pour animer tes vidéos avec Claude",
    excerpt:
      "Bang Motion pour les ouvertures, Papercraft pour les décors en papier, Stick Scene pour les personnages. Trois dépôts libres et leurs commandes d'installation.",
    body: [
      "Chacun s'occupe d'une partie différente de ta vidéo. Bang Motion fait les titres qui bougent, les promos et les démos de produit, avec une caméra qui traverse un seul décor. Papercraft construit un monde en papier qui se déplie. Stick Scene anime un petit bonhomme bâton.",
      "N'installe pas les trois d'un coup. Commence par celui qui manque le plus à tes vidéos.",
    ],
    image: "3-repos-pour-animer-tes-videos",
    imageAlt: "Trois blocs de dépôts gratuits et un petit robot animateur",
    links: [
      {
        label: "Bang Motion",
        url: "https://github.com/bangtutorial/bang-motion",
        note: "Les ouvertures. Licence MIT.",
      },
      {
        label: "Papercraft",
        url: "https://github.com/xikhar/papercraft",
        note: "Les décors en papier. Licence MIT.",
      },
      {
        label: "Stick Scene",
        url: "https://github.com/nilbuild/stick-scene",
        note: "Le bonhomme bâton. Licence MIT.",
      },
    ],
    prompts: [
      {
        title: "Bang Motion, dans Claude Code",
        text: "/plugin marketplace add bangtutorial/bang-motion\n/plugin install bang-motion@bang-motion",
      },
      {
        title: "Papercraft et Stick Scene, dans le terminal",
        text: "npx skills add xikhar/papercraft\nnpx skills add nilbuild/stick-scene",
      },
    ],
    date: "2026-12-23",
    published: true,
    tags: ["motion design", "open source", "gratuit"],
  },

  {
    id: "r-ai-fluency-formation-anthropic",
    slug: "ai-fluency-formation-anthropic",
    title: "AI Fluency, la formation IA gratuite d'Anthropic",
    excerpt:
      "14 leçons, environ 4 heures, gratuit. Pas une liste de prompts à copier, mais quatre réflexes qui marchent avec toutes les IA.",
    body: [
      "La formation part vraiment de zéro. Elle apprend à déléguer (choisir ce que tu donnes à l'IA), à décrire (dire clairement le résultat attendu), à discerner (repérer ce qui est faux ou inventé) et à rester responsable de ce que tu publies.",
      "Elle se termine par un quiz et un badge de réussite. Ce n'est pas un diplôme, mais tu peux le partager. Le bon rythme : une leçon par jour, appliquée le jour même sur ton travail.",
    ],
    image: "ai-fluency-formation-anthropic",
    imageAlt: "Un petit robot professeur devant un tableau de cours",
    links: [
      {
        label: "AI Fluency",
        url: "https://www.anthropic.com/ai-fluency",
        note: "Gratuit, en anglais. Badge de réussite à la fin.",
      },
    ],
    prompts: [
      {
        title: "Les 4 réflexes, en un prompt",
        text: "Avant de commencer, aide-moi à : 1) déléguer : qu'est-ce que je te donne, qu'est-ce que je garde ? 2) décrire : que te manque-t-il pour bien faire ? 3) discerner : qu'est-ce qui pourrait être faux dans ta réponse ? 4) rester responsable : qu'est-ce que je dois vérifier moi-même avant de m'en servir ? La tâche : [ta tâche].",
      },
    ],
    date: "2026-12-23",
    published: true,
    tags: ["formation", "débutant", "gratuit"],
  },

  {
    id: "r-reels-d-essai-instagram",
    slug: "reels-d-essai-instagram",
    title: "Les reels d'essai d'Instagram",
    excerpt:
      "Montre ton reel à des inconnus avant tes abonnés, puis demande à Claude pourquoi une version gagne. Avec les deux prompts du test.",
    body: [
      "Un reel d'essai part d'abord chez des gens qui ne te suivent pas, et n'apparaît pas sur la grille de ton profil. Après 24 heures, tu regardes les premiers chiffres, puis tu décides de le partager ou non à tes abonnés.",
      "La bonne façon de tester : la même vidéo, trois débuts différents, et rien d'autre qui change. Sinon, tu ne sauras pas ce qui a fait la différence.",
    ],
    image: "reels-d-essai-instagram",
    imageAlt: "Un téléphone montre un reel testé sur des inconnus",
    links: [
      {
        label: "L'explication d'Instagram",
        url: "https://creators.instagram.com/blog/instagram-trial-reels",
        note: "La page officielle, en anglais.",
      },
    ],
    prompts: [
      {
        title: "Préparer le test",
        text: "Voici le texte de mon reel : [texte]. Écris trois débuts différents pour la même vidéo : une question, un chiffre, le résultat d'abord. Ne change rien d'autre.",
      },
      {
        title: "Après 24 heures",
        text: "Voici les chiffres des trois versions : [chiffres]. Qu'est-ce que la gagnante a de plus que les deux autres ? Dis-moi aussi si l'écart est trop petit pour conclure.",
      },
    ],
    notice: {
      title: "Tu ne vois pas l'option ?",
      text: "La fonction n'est pas ouverte à tous les comptes : il faut un compte public et un minimum d'abonnés, qui peut changer.",
    },
    date: "2026-12-23",
    published: true,
    tags: ["Instagram", "reels", "prompt", "gratuit"],
  },

  {
    id: "r-papercraft",
    slug: "papercraft",
    title: "Papercraft : un monde en papier avec une phrase",
    excerpt:
      "Une skill gratuite qui apprend à Claude les plis, les charnières et les ombres d'un livre pop-up. Tu décris la scène, elle se déplie en 3D.",
    body: [
      "Une skill, c'est un mode d'emploi que Claude lit avant de travailler. Celle-ci lui apprend le papier : les maisons se lèvent, les arbres se déplient, et le bord de l'image est flou comme sur une photo de maquette.",
      "Tu peux sortir la scène en 16:9 ou en 9:16. Demande d'abord trois images fixes : tu verras tout de suite si le décor te plaît, avant de lancer le rendu.",
    ],
    image: "papercraft",
    imageAlt: "Un livre pop-up ouvert sur un village en papier",
    links: [
      {
        label: "Papercraft",
        url: "https://github.com/xikhar/papercraft",
        note: "Gratuit, licence MIT.",
      },
    ],
    prompts: [
      {
        title: "Installer",
        text: "npx skills add xikhar/papercraft",
      },
      {
        title: "Le prompt",
        text: "Avec Papercraft, fais une scène pop-up de 8 secondes au format vertical : [ta scène, par exemple un village sous la neige]. Les maisons se lèvent l'une après l'autre, la caméra avance doucement. Montre-moi d'abord trois images fixes.",
      },
    ],
    notice: {
      title: "À savoir",
      text: "C'est de la 3D. Avec une petite carte graphique, le rendu est lent : commence par une scène courte.",
    },
    date: "2026-12-23",
    published: true,
    tags: ["motion design", "3D", "skill Claude", "gratuit"],
  },

  {
    id: "r-7-types-d-agents-ia",
    slug: "7-types-d-agents-ia",
    title: "Les 7 agents que tu peux lancer dans Claude",
    excerpt:
      "Routeur, à la chaîne, en parallèle, critique, autonome, programmé, chef d'orchestre : à quoi sert chacun, avec un prompt prêt à copier.",
    body: [
      "Tout le monde dit de créer un agent, mais il en existe plusieurs sortes, et elles ne servent pas à la même chose. Prends toujours le plus simple qui marche : un agent de plus, c'est du temps, du coût et des erreurs en plus.",
      "Ce classement en sept est le mien. Il s'appuie sur l'article d'Anthropic qui décrit les grandes façons de construire un agent, plus les tâches programmées.",
    ],
    image: "7-types-d-agents-ia",
    imageAlt: "Sept petits robots, chacun avec son rôle",
    links: [
      {
        label: "Building effective agents",
        url: "https://www.anthropic.com/engineering/building-effective-agents",
        note: "L'article d'Anthropic, en anglais.",
      },
      {
        label: "Les tâches programmées",
        url: "https://code.claude.com/docs/en/routines",
        note: "Pour l'agent numéro 6.",
      },
    ],
    prompts: [
      {
        title: "1. Le routeur",
        text: "Lis ce message et classe-le : facture, merci ou panne. Donne seulement la catégorie.",
      },
      {
        title: "2. À la chaîne",
        text: "Résume ce mail, puis rédige une réponse, puis traduis-la. Montre chaque étape.",
      },
      {
        title: "3. En parallèle",
        text: "Lance trois sous-agents en même temps : [tâche 1], [tâche 2], [tâche 3]. Réunis les résultats.",
      },
      {
        title: "4. Le critique",
        text: "Relis cette réponse avec ces critères : [critères]. Si elle est faible, renvoie-la avec la liste des corrections.",
      },
      {
        title: "5. L'autonome",
        text: "Atteins ce but : [but]. Choisis tes étapes. Arrête-toi après [limite] et demande avant toute action irréversible.",
      },
      {
        title: "6. Le programmé",
        text: "Chaque matin à 7 h, [tâche]. Envoie-moi seulement ce qui a changé.",
      },
      {
        title: "7. Le chef d'orchestre",
        text: "Découpe ce projet, distribue les morceaux à des sous-agents, puis vérifie et assemble.",
      },
    ],
    date: "2026-12-23",
    published: true,
    tags: ["agents IA", "Claude", "prompts", "gratuit"],
  },

  {
    id: "r-stick-scene",
    slug: "stick-scene",
    title: "Stick Scene : un bonhomme bâton qui explique ton produit",
    excerpt:
      "Une skill gratuite pour Claude. Tu décris une scène en une ligne, et un petit bonhomme la joue sur ton site.",
    body: [
      "Claude lit ton projet et te propose deux ou trois idées. Tu en choisis une, il la dessine image par image, puis il vérifie que rien ne se chevauche et que rien n'est coupé.",
      "L'animation tient dans la page, sans bibliothèque à ajouter. Elle peut démarrer quand on la voit, au clic, au survol, ou tourner en boucle. Commence par ta page d'accueil.",
    ],
    image: "stick-scene",
    imageAlt: "Un bonhomme bâton joue une scène sur une page web",
    links: [
      {
        label: "Stick Scene",
        url: "https://github.com/nilbuild/stick-scene",
        note: "Gratuit, licence MIT.",
      },
    ],
    prompts: [
      {
        title: "Installer, dans le dossier de ton site",
        text: "npx skills add nilbuild/stick-scene",
      },
      {
        title: "Le prompt",
        text: "/stick-scene un bonhomme apporte un colis et le pose devant la maison",
      },
    ],
    date: "2026-12-23",
    published: true,
    tags: ["animation", "site web", "skill Claude", "gratuit"],
  },

  {
    id: "r-bruitages-gratuits",
    slug: "bruitages-gratuits",
    title: "3 sources de bruitages gratuits pour tes vidéos",
    excerpt:
      "Mixkit, Freesound et Mirli : des sons à télécharger ou à fabriquer, avec la licence à vérifier et la règle à donner à Claude.",
    body: [
      "Claude anime bien, mais il n'entend pas les sons qu'il place. Donne-lui donc de vrais bruitages, rangés dans un dossier avec des noms clairs.",
      "Sur Mixkit, les clics, impacts et transitions s'utilisent dans tes vidéos sans citer personne. Sur Freesound, filtre la licence Creative Commons 0. Avec Mirli, tu décris un son et ton ordinateur le fabrique.",
    ],
    image: "bruitages-gratuits",
    imageAlt: "Un petit robot avec un casque et des ondes sonores",
    links: [
      {
        label: "Mixkit",
        url: "https://mixkit.co/free-sound-effects/",
        note: "Gratuit, sans mention obligatoire dans tes vidéos.",
      },
      {
        label: "Freesound",
        url: "https://freesound.org",
        note: "Choisis la licence Creative Commons 0.",
      },
      {
        label: "Mirli",
        url: "https://github.com/mirli-ai/soundbox",
        note: "Licence MIT. Lent sans carte graphique. Vérifie la licence du modèle choisi.",
      },
    ],
    prompts: [
      {
        title: "La règle à donner à Claude",
        text: "Voici mon dossier de sons : [dossier]. Utilise seulement ces fichiers. Mets un son uniquement quand quelque chose bouge à l'écran. Cale le pic du son sur l'image exacte de l'impact. La voix reste devant : bruitages plus bas, musique encore plus bas. Donne-moi la liste : seconde, son, raison.",
      },
    ],
    date: "2026-12-23",
    published: true,
    tags: ["son", "montage vidéo", "gratuit"],
  },

  {
    id: "r-pourquoi-ta-video-a-perce",
    slug: "pourquoi-ta-video-a-perce",
    title: "Pourquoi cette vidéo a percé, et pas les autres",
    excerpt:
      "Le prompt qui compare ta meilleure vidéo à cinq autres sur le même sujet, et qui exige une preuve pour chaque réponse.",
    body: [
      "Prends ta meilleure vidéo et cinq autres sur le même sujet. Pour chacune, récupère le texte, la durée et la courbe de rétention. Le même sujet, c'est important : sinon, tu compares des choses qui n'ont rien à voir.",
      "La bonne question n'est pas « qu'est-ce qu'elle fait bien ? » mais « qu'est-ce qu'elle est la seule à faire ? ». Et garde en tête qu'une seule vidéo qui perce, ça peut aussi être de la chance.",
    ],
    image: "pourquoi-ta-video-a-perce",
    imageAlt: "Une vidéo dépasse les autres, un petit robot l'étudie à la loupe",
    links: [
      {
        label: "Claude",
        url: "https://claude.ai",
        note: "Le prompt marche aussi avec ChatGPT ou Gemini.",
      },
    ],
    prompts: [
      {
        title: "Comparer",
        text: "Voici six vidéos sur le même sujet. La première a beaucoup mieux marché. Qu'est-ce qu'elle est la seule à faire ? Ne me dis pas ce qu'elle fait bien : seulement ce que les cinq autres ne font pas. Pour chaque point, cite la phrase exacte et la seconde exacte. Si tu n'as pas de preuve, enlève le point.",
      },
      {
        title: "Tester",
        text: "Écris trois nouveaux scripts sur le même sujet qui reprennent seulement ce détail : [détail].",
      },
    ],
    date: "2026-12-23",
    published: true,
    tags: ["création de contenu", "analyse", "prompt", "gratuit"],
  },

  {
    id: "r-nouveautes-claude-decembre-2026",
    slug: "nouveautes-claude-decembre-2026",
    title: "Tout ce que Claude a reçu en décembre 2026",
    excerpt:
      "Six nouveautés en une semaine, dans l'ordre, et un prompt pour trouver la seule qui te ferait vraiment gagner du temps.",
    body: [
      "Le 17 : Claude Conjectures, des pistes de recherche en biologie. Le 18 : l'envoi de fichiers vers tes applis connectées, et les connexions enregistrées pour les tâches dans le navigateur (bêta).",
      "Le 21 : Claude Opus 5.6 et Claude Sonnet 5.6, puis les objets en 3D (bêta). Le 22 : les projets qui s'envoient des messages (bêta, selon l'abonnement).",
      "Cette liste a été relevée le 23 décembre 2026. Pour la suite, regarde les pages officielles ci-contre.",
    ],
    image: "nouveautes-claude-decembre-2026",
    imageAlt: "Un petit robot ouvre les cadeaux de décembre",
    links: [
      {
        label: "Les annonces d'Anthropic",
        url: "https://www.anthropic.com/news",
        note: "La page officielle, en anglais.",
      },
      {
        label: "Le journal des versions de Claude",
        url: "https://claude.com/changelog",
        note: "Chaque changement, date par date.",
      },
    ],
    prompts: [
      {
        title: "Le prompt",
        text: "Voici mes tâches de la semaine : [liste]. Voici six nouveautés de Claude : [colle la liste]. Laquelle me ferait gagner le plus de temps ? Une seule, et dis pourquoi. Si aucune ne sert, dis-le.",
      },
    ],
    date: "2026-12-23",
    published: true,
    tags: ["Claude", "actualité"],
  },

  {
    id: "r-tableau-blanc-et-tableur-claude",
    slug: "tableau-blanc-et-tableur-claude",
    title: "Un tableau blanc et un tableur dans Claude",
    excerpt:
      "Claude Whiteboards pour trier les idées, Claude Sheets pour les chiffrer. Les deux prompts pour passer d'un tas de notes à un budget.",
    body: [
      "Au lieu d'un pavé de texte, Claude pose des notes, des flèches et des blocs sur une grande toile, et tu les déplaces à la souris. De l'autre côté, le tableur construit les colonnes, les formules et les menus. Tu changes un chiffre, le total suit.",
      "Les deux sont en bêta depuis novembre 2026, et l'accès dépend de ton abonnement. Le tableur s'exporte vers Excel.",
    ],
    image: "tableau-blanc-et-tableur-claude",
    imageAlt: "Un petit robot entre un tableau blanc et un tableur",
    links: [
      {
        label: "Claude",
        url: "https://claude.ai",
        note: "En bêta, selon ton abonnement.",
      },
    ],
    prompts: [
      {
        title: "1. Trier les idées",
        text: "Ouvre un tableau blanc. Mets chacune de ces idées sur une note : [idées]. Regroupe celles qui vont ensemble et donne un nom à chaque groupe.",
      },
      {
        title: "2. Chiffrer",
        text: "Fais un tableur de budget à partir de ces groupes : une ligne par dépense, un total avec une vraie formule, et un menu pour l'état (à faire, payé).",
      },
    ],
    notice: {
      title: "Pour garder la main",
      text: "Clique sur chaque total et vérifie la formule avant de t'en servir.",
    },
    date: "2026-12-23",
    published: true,
    tags: ["Claude", "organisation", "prompt"],
  },

  {
    id: "r-sellbird",
    slug: "sellbird",
    title: "Sellbird : un commercial IA gratuit et open source",
    excerpt:
      "Il trouve des entreprises, vérifie les adresses, écrit un message différent pour chacune, puis attend ton accord avant d'envoyer.",
    body: [
      "Sellbird tourne sur ton propre ordinateur, avec l'abonnement Claude ou ChatGPT que tu as déjà. Tu décris ton client idéal, il cherche les entreprises qui correspondent et la personne à contacter.",
      "Par défaut, rien ne part sans toi : tu ouvres la liste, tu corriges, tu valides ou tu refuses. Prévois une boîte mail pour l'envoi et un vérificateur d'adresses.",
    ],
    image: "sellbird",
    imageAlt: "Un oiseau commercial prépare des mails de prospection",
    links: [
      {
        label: "Sellbird",
        url: "https://github.com/ethanplusai/sellbird",
        note: "Gratuit, licence AGPL-3.0.",
      },
    ],
    prompts: [
      {
        title: "Installer",
        text: "git clone https://github.com/ethanplusai/sellbird.git\ncd sellbird\nclaude",
      },
      {
        title: "Puis, dans Claude",
        text: "set up Sellbird for me",
      },
    ],
    notice: {
      title: "La loi et le bon sens",
      text: "En France, un mail de prospection à un professionnel doit concerner son métier, dire qui tu es et permettre de refuser facilement. Vérifie les règles de ton pays avant d'envoyer. Garde la validation activée, et commence par dix messages, pas mille.",
    },
    date: "2026-12-23",
    published: true,
    tags: ["prospection", "e-mail", "open source", "gratuit"],
  },

  {
    id: "r-plan-avant-claude-code",
    slug: "plan-avant-claude-code",
    title: "Fais ton plan avant d'ouvrir Claude Code",
    excerpt:
      "Une page suffit : le but, les fonctions, le parcours, les écrans. Le prompt qui te pose les bonnes questions avant la première ligne de code.",
    body: [
      "« Fais-moi une appli de réservation » laisse l'IA deviner tout le reste. Qui réserve ? Comment on annule ? Et si deux clients prennent la même heure ? Un plan répond à ces questions avant de coder.",
      "Manyfast rédige ce plan avec toi et se branche à Claude Code. Il a une version gratuite. La méthode marche aussi avec un simple fichier texte.",
    ],
    image: "plan-avant-claude-code",
    imageAlt: "Un petit robot dessine le plan d'une appli",
    links: [
      {
        label: "Manyfast",
        url: "https://manyfast.io",
        note: "Version gratuite disponible.",
      },
    ],
    prompts: [
      {
        title: "Le plan",
        text: "Ne code pas encore. Je veux créer [ton idée]. Pose-moi dix questions sur mon projet, une par une. Ensuite, écris un plan d'une page : le but, les fonctions, le parcours, les écrans. Ajoute ce qu'on ne fait pas dans la première version.",
      },
      {
        title: "Quand le plan est corrigé",
        text: "Construis seulement la première fonction du plan. Arrête-toi quand elle marche et montre-moi comment la tester.",
      },
    ],
    date: "2026-12-23",
    published: true,
    tags: ["Claude Code", "application", "prompt", "gratuit"],
  },

  {
    id: "r-lead-finder",
    slug: "lead-finder",
    title: "Lead Finder : trouve ceux qui cherchent déjà ce que tu vends",
    excerpt:
      "Une skill gratuite qui lit les posts publics d'Instagram, TikTok, Facebook et YouTube, et te donne la phrase exacte et le lien de chaque personne qui a ton problème à résoudre.",
    body: [
      "Tu donnes l'adresse de ton site. Claude comprend à qui tu vends, puis cherche dans ton navigateur les gens qui décrivent leur problème avec leurs propres mots. Pour chacun, il prépare un message à partir de ce que la personne a dit.",
      "La skill n'envoie rien : c'est toi qui cliques. Reddit n'est pas inclus.",
    ],
    image: "lead-finder",
    imageAlt: "Un petit robot repère des demandes de clients en public",
    links: [
      {
        label: "Lead Finder",
        url: "https://github.com/maverickmaltin/lead-finder",
        note: "Gratuit. Demande l'onglet Code de Claude (abonnement payant) et un navigateur que Claude peut utiliser.",
      },
    ],
    prompts: [
      {
        title: "Installer",
        text: "git clone https://github.com/maverickmaltin/lead-finder ~/.claude/skills/lead-finder",
      },
      {
        title: "Lancer",
        text: "/lead-finder ton-site.com",
      },
    ],
    notice: {
      title: "Reste correct",
      text: "Réponds là où la personne a demandé, aide avant de vendre, et lis les règles du groupe.",
    },
    date: "2026-12-23",
    published: true,
    tags: ["prospection", "skill Claude", "gratuit"],
  },

  {
    id: "r-4-skills-claude-surprenantes",
    slug: "4-skills-claude-surprenantes",
    title: "4 skills Claude qui ont l'air interdites",
    excerpt:
      "Lire un contrat, passer un film en 3D, démonter une vidéo, trouver des clients : quatre skills légales et gratuites, et le prompt pour les vérifier avant d'installer.",
    body: [
      "La première repère les clauses risquées d'un contrat et les explique simplement. La deuxième transforme une vidéo en 3D pour lunettes rouge et cyan. La troisième donne la recette d'un montage. La quatrième trouve des gens qui cherchent ce que tu vends.",
      "Avant d'installer une skill, quelle qu'elle soit, demande d'abord à Claude de la lire sans l'exécuter. Le prompt est juste en dessous.",
    ],
    image: "4-skills-claude-surprenantes",
    imageAlt: "Quatre cartes de skills Claude surprenantes",
    links: [
      {
        label: "contract-review",
        url: "https://github.com/anthropics/knowledge-work-plugins",
        note: "Dans les plugins d'Anthropic. Licence Apache 2.0.",
      },
      {
        label: "Make it 3D",
        url: "https://github.com/thesarthakkumar/make-it-3d",
        note: "Licence MIT.",
      },
      {
        label: "Reverse Video",
        url: "https://github.com/kelano86/reverse-video",
        note: "Licence MIT.",
      },
      {
        label: "Lead Finder",
        url: "https://github.com/maverickmaltin/lead-finder",
        note: "Gratuit.",
      },
    ],
    prompts: [
      {
        title: "Avant d'installer une skill",
        text: "Lis cette skill sans l'exécuter : [lien]. Dis-moi en mots simples ce qu'elle fait, quels fichiers elle lit, ce qu'elle envoie sur internet, et ce qui te paraît risqué.",
      },
    ],
    notice: {
      title: "Deux limites",
      text: "La lecture d'un contrat par l'IA ne remplace pas un avocat. Et la recette d'une vidéo n'est pas le droit de la recopier.",
    },
    date: "2026-12-23",
    published: true,
    tags: ["skills Claude", "open source", "gratuit"],
  },

  {
    id: "r-campagne-influence-avec-claude",
    slug: "campagne-influence-avec-claude",
    title: "Une campagne d'influence à partir d'un site web",
    excerpt:
      "Jaice, l'assistant d'Upfluence, prépare une campagne à partir d'une adresse. Voici la même méthode avec Claude, côté marque et côté créateur.",
    body: [
      "Jaice lit le site de la marque, remplit son profil, propose un objectif, puis rédige le brief, les mails et les relances. C'est un outil pour les entreprises, et son prix est sur demande.",
      "Tu peux copier la méthode : un objectif, un brief d'une page, trois mails. Et si tu es créateur, retourne l'idée. Celui qui arrive avec un plan passe devant celui qui arrive avec un tarif.",
    ],
    image: "campagne-influence-avec-claude",
    imageAlt: "Un site web se transforme en campagne avec des créateurs",
    links: [
      {
        label: "Upfluence",
        url: "https://www.upfluence.com",
        note: "L'outil qui contient Jaice. Prix sur demande.",
      },
    ],
    prompts: [
      {
        title: "Si tu es une marque",
        text: "Lis ce site : [adresse]. Fais le profil de la marque : produit, clients, ton. L'objectif : [un seul objectif]. Écris une page de brief pour un créateur, puis trois mails : le premier contact, une relance, une dernière relance polie.",
      },
      {
        title: "Si tu es créateur",
        text: "Voici la marque avec laquelle je veux travailler : [adresse]. Prépare une page : l'idée de vidéo, pourquoi elle va à leurs clients, ce que je livre et quand. Pas de tarif dans la première page.",
      },
    ],
    notice: {
      title: "Avant d'envoyer",
      text: "Vérifie chaque phrase sur la marque : l'IA peut se tromper sur un produit ou un prix.",
    },
    date: "2026-12-23",
    published: true,
    tags: ["influence", "marques", "prompt"],
  },

  {
    id: "r-make-it-3d",
    slug: "make-it-3d",
    title: "Make it 3D : transforme ta vidéo en 3D",
    excerpt:
      "Un plugin gratuit pour Claude Code qui donne du relief à une vidéo plate, pour des lunettes rouge et cyan, une télé 3D ou un casque de réalité virtuelle.",
    body: [
      "Le plugin regarde chaque image et devine ce qui est près et ce qui est loin. Il fabrique ensuite deux vues, une pour chaque œil, et ton cerveau fait le reste.",
      "Tout tourne sur ton ordinateur. Il te faut ffmpeg et Python 3.9 ou plus. Sans carte graphique, ça marche, mais c'est lent : fais d'abord un essai de dix secondes.",
    ],
    image: "make-it-3d",
    imageAlt: "Un petit robot avec des lunettes 3D regarde une vidéo en relief",
    links: [
      {
        label: "Make it 3D",
        url: "https://github.com/thesarthakkumar/make-it-3d",
        note: "Gratuit, licence MIT. Windows, macOS et Linux.",
      },
    ],
    prompts: [
      {
        title: "Installer dans Claude Code",
        text: "/plugin marketplace add thesarthakkumar/make-it-3d\n/plugin install make-it-3d@make-it-3d",
      },
      {
        title: "Le prompt",
        text: "Rends cette vidéo en 3D, pour des lunettes rouge et cyan : [fichier]. Fais d'abord un essai de dix secondes.",
      },
    ],
    notice: {
      title: "Quelles vidéos utiliser",
      text: "Les tiennes : un mariage, un match, un voyage. Pas le film d'un autre.",
    },
    date: "2026-12-23",
    published: true,
    tags: ["vidéo", "3D", "Claude Code", "gratuit"],
  },

  {
    id: "r-claude-et-l-hypothese-de-riemann",
    slug: "claude-et-l-hypothese-de-riemann",
    title: "Claude et l'hypothèse de Riemann : ce qui est prouvé",
    excerpt:
      "Un problème ouvert depuis 1859, un prix d'un million de dollars, et beaucoup de titres exagérés. Ce qui est établi, ce qui ne l'est pas, et le prompt pour exiger une preuve.",
    body: [
      "Ce qui est établi, selon la page d'Anthropic d'août 2026 : la part des zéros placés sur la fameuse ligne passe d'au moins 41,6 % à au moins 67,2 %, avec une preuve vérifiée par ordinateur. Le modèle est une version de recherche, pas celle que tu utilises. Et ce n'est pas la solution du problème.",
      "Ce qui ne l'est pas, au 23 décembre 2026 : une preuve complète a été annoncée en novembre, mais elle n'est pas validée par les autres mathématiciens.",
      "La leçon vaut pour toutes les réponses d'une IA : même brillante, on lui demande la preuve.",
    ],
    image: "claude-et-l-hypothese-de-riemann",
    imageAlt: "Un petit robot face à un tableau de mathématiques",
    links: [
      {
        label: "La page d'Anthropic",
        url: "https://www.anthropic.com/research/riemann-zeta",
        note: "Août 2026, en anglais.",
      },
    ],
    prompts: [
      {
        title: "Le prompt à garder",
        text: "Donne ta réponse, puis la preuve. Sépare ce qui est vérifié, ce qui est probable et ce que tu supposes. Dis-moi comment je peux vérifier moi-même.",
      },
    ],
    date: "2026-12-23",
    published: true,
    tags: ["Claude", "mathématiques", "actualité"],
  },

  {
    id: "r-riverside-et-claude",
    slug: "riverside-et-claude",
    title: "Riverside : monte ton podcast en parlant à Claude",
    excerpt:
      "Un studio d'enregistrement dans le navigateur, relié à Claude par un connecteur officiel. Tu demandes les coupes, les sous-titres et les clips en langage courant.",
    body: [
      "Tu enregistres dans Riverside, seul ou avec un invité à distance. Dans Claude, tu ouvres les connecteurs et tu ajoutes Riverside. Ensuite, tu décris le montage au lieu de le faire à la main.",
      "Il y a une limite à connaître : Claude lit le texte de l'enregistrement, il ne regarde pas l'image. Regarde donc la version finale en entier avant de publier.",
    ],
    image: "riverside-et-claude",
    imageAlt: "Un petit robot monte un podcast au micro",
    links: [
      {
        label: "Le connecteur Riverside",
        url: "https://claude.com/connectors/riverside",
        note: "À ajouter depuis Claude.",
      },
      {
        label: "Riverside pour Claude",
        url: "https://riverside.com/mcp",
        note: "Les limites dépendent de ton abonnement Riverside.",
      },
    ],
    prompts: [
      {
        title: "Le montage",
        text: "Dans mon dernier enregistrement Riverside, enlève l'introduction et garde l'histoire du premier client. Nettoie le son et ajoute des sous-titres. Avant chaque coupe, montre-moi la phrase avant et la phrase après.",
      },
      {
        title: "Les clips",
        text: "Trouve les trois meilleurs moments de moins de 60 secondes. Pour chacun : la première phrase et pourquoi on resterait.",
      },
    ],
    date: "2026-12-23",
    published: true,
    tags: ["podcast", "montage vidéo", "connecteur Claude"],
  },

  {
    id: "r-fotor-agent",
    slug: "fotor-agent",
    title: "Fotor Agent : une vidéo IA que tu peux encore modifier",
    excerpt:
      "Il écrit la vidéo en code au lieu d'inventer des pixels. Chaque titre, chaque forme et chaque logo reste sur son propre calque.",
    body: [
      "Avec une IA vidéo classique, changer un mot oblige à tout refaire. Ici, tu cliques sur le titre, tu le changes, et le reste ne bouge pas. C'est utile pour un lancement, une pub ou des chiffres à présenter.",
      "Pour un visage ou un paysage réaliste, prends plutôt une IA vidéo classique.",
    ],
    image: "fotor-agent",
    imageAlt: "Une vidéo séparée en calques que l'on peut déplacer",
    links: [
      {
        label: "Fotor Agent",
        url: "https://www.fotor.com/agent",
        note: "Fonctionne avec des crédits : vérifie le prix avant une vidéo longue.",
      },
    ],
    prompts: [
      {
        title: "Le prompt",
        text: "Fais une vidéo de dix secondes pour [produit], au format 9:16. Trois scènes : le problème, le produit, le résultat. Garde chaque titre, chaque forme et le logo sur un calque séparé. Mes couleurs : [couleurs].",
      },
      {
        title: "La correction",
        text: "Change seulement le titre de la scène 2 : « [nouveau texte] ». Ne touche à rien d'autre.",
      },
    ],
    date: "2026-12-23",
    published: true,
    tags: ["vidéo animée", "motion design", "publicité"],
  },

  {
    id: "r-singularite-ia-expliquee",
    slug: "singularite-ia-expliquee",
    title: "La singularité de l'IA, expliquée simplement",
    excerpt:
      "Ce que le mot veut dire, qui y croit, qui n'y croit pas, et un prompt pour garder la tête froide devant une annonce sur l'IA.",
    body: [
      "Le mot vient de la physique : au centre d'un trou noir, nos lois ne permettent plus de prédire ce qui se passe. Pour l'IA, l'idée est la même. Une machine améliore la suivante, qui améliore la suivante, jusqu'à ce que ça aille trop vite pour nous.",
      "En 2026, les avis s'opposent. Sam Altman (OpenAI) dit que nous y sommes déjà. Demis Hassabis (Google DeepMind) parle du pied de la montagne. Jensen Huang (Nvidia) n'y croit pas.",
      "Il n'existe pas de mesure pour trancher, et ceux qui parlent vendent aussi de l'IA. Garde donc le réflexe ci-dessous.",
    ],
    image: "singularite-ia-expliquee",
    imageAlt: "Un petit robot au bord d'un trou noir",
    links: [
      {
        label: "Claude",
        url: "https://claude.ai",
        note: "Le prompt marche aussi avec ChatGPT ou Gemini.",
      },
    ],
    prompts: [
      {
        title: "Garder la tête froide",
        text: "On m'annonce ceci sur l'IA : « [phrase] ». Dis-moi : qui parle, ce que cette personne vend, ce qui est mesuré, ce qui est une opinion, et ce que ça change pour moi cette semaine.",
      },
    ],
    date: "2026-12-23",
    published: true,
    tags: ["comprendre l'IA", "actualité", "prompt"],
  },

  {
    id: "r-trouver-tes-propres-accroches",
    slug: "trouver-tes-propres-accroches",
    title: "Trouve tes propres accroches",
    excerpt:
      "Donner cent accroches virales à Claude lui apprend le moule de tout le monde. La méthode en trois étapes pour partir de ta façon de parler.",
    body: [
      "Tout le monde donne les mêmes exemples à l'IA, alors tout le monde reçoit le même texte. Donne-lui plutôt ce que les autres n'ont pas : tes messages vocaux, tes réponses à tes clients, tes erreurs.",
      "D'abord, enregistre-toi trois minutes, comme si tu parlais à un ami, et garde le texte brut. Ensuite, utilise le prompt ci-dessous. Enfin, lis à voix haute : tout ce que tu ne dirais pas, tu l'enlèves.",
    ],
    image: "trouver-tes-propres-accroches",
    imageAlt: "Un petit robot jette des accroches toutes faites",
    links: [
      {
        label: "Claude",
        url: "https://claude.ai",
        note: "Le prompt marche aussi avec ChatGPT ou Gemini.",
      },
    ],
    prompts: [
      {
        title: "Le prompt",
        text: "Voici mon texte brut : [texte]. Trouve la phrase la plus surprenante et mets-la au début, telle quelle. Ensuite, coupe. N'ajoute rien et ne reformule rien.",
      },
    ],
    date: "2026-12-23",
    published: true,
    tags: ["création de contenu", "écriture", "prompt", "gratuit"],
  },

  {
    id: "r-obsidian-memoire-pour-tes-ia",
    slug: "obsidian-memoire-pour-tes-ia",
    title: "Obsidian : une seule mémoire pour toutes tes IA",
    excerpt:
      "Une appli de notes gratuite, avec des connecteurs officiels pour les agents IA. Claude et ChatGPT lisent le même dossier, et tu n'expliques ton projet qu'une fois.",
    body: [
      "Dans Obsidian, tes notes sont de simples fichiers rangés sur ton ordinateur, dans un dossier appelé coffre. Commence par trois notes : qui tu es, tes projets, et ta façon de travailler.",
      "Ensuite, dans Claude, cherche Obsidian dans les plugins et ajoute-le. Fais pareil dans ChatGPT, avec le même dossier. Une décision prise avec l'un le matin, l'autre la retrouve le soir.",
      "L'agent peut aussi écrire : créer des notes, les relier entre elles, construire des tableaux et des cartes visuelles.",
    ],
    image: "obsidian-memoire-pour-tes-ia",
    imageAlt: "Trois robots reliés à la même mémoire Obsidian",
    links: [
      {
        label: "Obsidian",
        url: "https://obsidian.md",
        note: "L'appli de notes, gratuite.",
      },
      {
        label: "Les connecteurs officiels",
        url: "https://obsidian.md/help/connectors",
        note: "Le mode d'emploi pour chaque IA, en anglais.",
      },
      {
        label: "Les skills Obsidian",
        url: "https://github.com/obsidianmd/obsidian-skills",
        note: "Le dépôt officiel sur GitHub.",
      },
    ],
    prompts: [
      {
        title: "Le réflexe à donner à ton agent",
        text: "Avant de répondre, lis mes notes dans le coffre : qui je suis, mes projets, ma façon de travailler. Si on prend une décision, écris-la dans une note datée et relie-la au projet.",
      },
    ],
    notice: {
      title: "Pas de mots de passe dans tes notes",
      text: "Ce que ton agent lit passe par son modèle. Garde les mots de passe et les données sensibles ailleurs.",
    },
    date: "2026-12-22",
    published: true,
    tags: ["mémoire", "Claude", "ChatGPT", "gratuit"],
  },

  {
    id: "r-sitemap-concurrent-plan-de-contenu",
    slug: "sitemap-concurrent-plan-de-contenu",
    title: "Le plan de contenu de ton concurrent est public",
    excerpt:
      "Beaucoup de sites publient la liste de leurs pages dans un fichier sitemap.xml. Trois prompts pour en faire ton plan de contenu avec Claude.",
    body: [
      "Le sitemap est écrit pour Google, mais tout le monde peut le lire. Tape l'adresse du site suivie de /sitemap.xml, copie toute la page et colle-la dans Claude.",
      "Rien ne s'affiche ? Essaie /robots.txt et cherche la ligne « Sitemap: ». Si la page est une liste d'autres sitemaps, ouvre celui des articles, souvent nommé « post » ou « blog ».",
      "Le but n'est pas de copier ses pages, mais de voir les sujets qu'il a oubliés.",
    ],
    image: "sitemap-concurrent-plan-de-contenu",
    imageAlt: "Un petit robot lit le sitemap d'un concurrent à la loupe",
    links: [
      {
        label: "Claude",
        url: "https://claude.ai",
        note: "Les prompts marchent aussi avec ChatGPT ou Gemini.",
      },
    ],
    prompts: [
      {
        title: "1. Trier le site du concurrent",
        text: "Voici le sitemap d'un concurrent. Range toutes les pages par thème, avec le nombre de pages et trois exemples par thème. Classe les thèmes du plus gros au plus petit. Puis donne-moi les sujets importants pour ses clients qu'il n'a pas traités. Appuie-toi seulement sur les adresses et dis-moi quand tu n'es pas sûr.\n\n[colle le sitemap ici]",
      },
      {
        title: "2. Comparer avec le tien",
        text: "Voici maintenant mon propre sitemap. Compare les deux : les thèmes que nous avons tous les deux, ceux qu'il a et pas moi, ceux que j'ai et pas lui.",
      },
      {
        title: "3. Faire le calendrier",
        text: "Fais-moi un calendrier de quatre semaines : un sujet par semaine, avec un titre et un angle qui vient de mon expérience. Ne reprends aucune phrase de ses pages.",
      },
    ],
    date: "2026-12-22",
    published: true,
    tags: ["création de contenu", "concurrence", "prompts", "gratuit"],
  },

  {
    id: "r-reels-animes-en-code",
    slug: "reels-animes-en-code",
    title: "Des reels animés codés par Claude, sans crédit vidéo",
    excerpt:
      "HyperFrames et Remotion rendent la vidéo sur ton ordinateur à partir du code que Claude écrit. Changer une phrase ne coûte pas un nouvel essai.",
    body: [
      "Un générateur de vidéos facture chaque essai. Ici, chaque mot et chaque mouvement est une ligne de code : tu changes la ligne, tu relances le rendu, et le reste ne bouge pas.",
      "HyperFrames est gratuit et open source. Remotion est gratuit pour les particuliers et les petites équipes. Dans les deux cas, il faut Claude Code, donc un abonnement payant.",
      "Demande toujours une planche d'images avant le rendu complet. C'est là qu'on voit les textes trop petits.",
    ],
    image: "reels-animes-en-code",
    imageAlt: "Un petit robot écrit des reels animés en code",
    links: [
      {
        label: "HyperFrames",
        url: "https://github.com/heygen-com/hyperframes",
        note: "Gratuit et open source.",
      },
      {
        label: "Remotion",
        url: "https://www.remotion.dev",
        note: "Gratuit pour les particuliers et les petites équipes.",
      },
    ],
    prompts: [
      {
        title: "1. Installer HyperFrames",
        text: "npx skills add heygen-com/hyperframes",
      },
      {
        title: "2. Demander le reel",
        text: "Utilise HyperFrames. Crée un reel vertical 1080 × 1920 de 20 secondes sur ce sujet : [ton sujet]. Une seule idée par écran, gros texte, lisible sur un téléphone. Avant de rendre la vidéo, montre-moi une planche avec une image toutes les deux secondes.",
      },
      {
        title: "3. Corriger",
        text: "Sur la planche, le titre de l'image 5 est trop petit. Agrandis-le, ne change rien d'autre, puis refais la planche.",
      },
      {
        title: "4. Réutiliser",
        text: "Garde ce projet comme modèle. Remplace seulement les textes par ceux-ci : [nouveaux textes].",
      },
    ],
    date: "2026-12-22",
    published: true,
    tags: ["motion design", "reels", "Claude Code"],
  },

  {
    id: "r-7-skills-3d-interactive",
    slug: "7-skills-3d-interactive",
    title: "7 skills pour créer de la 3D interactive avec Claude",
    excerpt:
      "Décris une machine en une phrase, et fais-la tourner à la souris dans ton navigateur. Deux dépôts gratuits, sans Blender.",
    body: [
      "Machine construit une simulation que tu peux ouvrir et démonter. Open 3D Skills en ajoute six autres : Exploded View sépare un objet pièce par pièce, Three JS Scene crée des décors, Scroll Film fait avancer une scène au défilement, et Cursor Rig, Render Reel et Site Check complètent l'ensemble.",
      "Commence par un seul objet simple. Et avant de publier, demande à Claude d'où vient chaque chiffre affiché : il peut en inventer.",
    ],
    image: "7-skills-3d-interactive",
    imageAlt: "Un petit robot fait tourner un objet en 3D",
    links: [
      {
        label: "Machine",
        url: "https://github.com/AirsupHQ/machine-skill",
        note: "Gratuit, licence MIT.",
      },
      {
        label: "Open 3D Skills",
        url: "https://github.com/Moh4696/open-3d-skills",
        note: "Gratuit, licence MIT.",
      },
    ],
    prompts: [
      {
        title: "Installer",
        text: "npx skills add AirsupHQ/machine-skill\nnpx skills add Moh4696/open-3d-skills",
      },
      {
        title: "Pour commencer",
        text: "/machine Construis [ton objet] en 3D interactive. Je veux pouvoir le tourner, l'ouvrir et voir chaque pièce avec son nom. Explique en une phrase simple à quoi sert chaque pièce.",
      },
      {
        title: "Avant de publier",
        text: "Liste tous les chiffres affichés dans la page. Pour chacun, dis d'où il vient. Retire ceux que tu ne peux pas justifier.",
      },
    ],
    date: "2026-12-22",
    published: true,
    tags: ["3D", "site web", "skills Claude", "gratuit"],
  },

  {
    id: "r-5-certifications-ia",
    slug: "5-certifications-ia",
    title: "5 certifications en IA, de la plus facile à la plus difficile",
    excerpt:
      "Google, Amazon et Microsoft : le prix, le format et le public de chaque examen. Et les cours gratuits d'Anthropic, avec attestation.",
    body: [
      "1. Generative AI Leader, de Google Cloud : 90 minutes, 99 $, aucune base technique demandée.",
      "2. AWS Certified AI Practitioner : 65 questions, 100 $.",
      "3. Azure AI Fundamentals, de Microsoft : l'examen AI-901 (l'AI-900 a été retiré le 30 juin 2026).",
      "4. Microsoft, examen AI-103 : là, on code. Tu construis des agents en Python.",
      "5. AWS Generative AI Developer, Professional : 180 minutes, 300 $, deux ans d'expérience conseillés.",
      "Ne les passe pas toutes. Choisis-en une seule, selon le métier que tu vises, prépare-la avec les cours officiels, et paie l'examen seulement quand tu es prêt.",
    ],
    image: "5-certifications-ia",
    imageAlt: "Un escalier de cinq certifications, de la plus facile à la plus difficile",
    links: [
      {
        label: "Generative AI Leader",
        url: "https://cloud.google.com/learn/certification/generative-ai-leader",
        note: "Google Cloud. 99 $.",
      },
      {
        label: "AWS AI Practitioner",
        url: "https://aws.amazon.com/certification/certified-ai-practitioner/",
        note: "Amazon. 100 $.",
      },
      {
        label: "Certifications Microsoft",
        url: "https://learn.microsoft.com/credentials/",
        note: "Cherche AI-901 et AI-103.",
      },
      {
        label: "AWS Generative AI Developer",
        url: "https://aws.amazon.com/certification/certified-generative-ai-developer-professional/",
        note: "Amazon. 300 $.",
      },
      {
        label: "Les cours d'Anthropic",
        url: "https://anthropic.skilljar.com",
        note: "Gratuits, avec attestation, en anglais.",
      },
    ],
    notice: {
      title: "Vérifie avant de t'inscrire",
      text: "Les prix et les formats ont été lus le 22 décembre 2026 et peuvent changer. L'ordre de difficulté est le mien.",
    },
    date: "2026-12-22",
    published: true,
    tags: ["certification", "formation", "carrière"],
  },

  {
    id: "r-pyramide-du-prompt",
    slug: "pyramide-du-prompt",
    title: "La pyramide du prompt : le modèle à copier",
    excerpt:
      "Quatre étages, une phrase chacun : le résultat, le contexte, l'exemple, la limite. De meilleures réponses en écrivant moins.",
    body: [
      "La plupart des gens empilent les consignes et oublient l'essentiel : à quoi ressemble le résultat fini. « Écris un mail de cinq lignes » vaut mieux que « aide-moi pour un mail ».",
      "Quand la réponse est mauvaise, ne recommence pas tout. Cherche l'étage qui manque, ajoute-le, et garde le reste.",
      "La pyramide est une image pour retenir la méthode. Les conseils derrière viennent du guide d'Anthropic.",
    ],
    image: "pyramide-du-prompt",
    imageAlt: "Une pyramide à quatre étages tenue par un petit robot",
    links: [
      {
        label: "Le guide d'Anthropic",
        url: "https://claude.com/blog/best-practices-for-prompt-engineering",
        note: "Les conseils officiels, en anglais.",
      },
    ],
    prompts: [
      {
        title: "Le modèle",
        text: "Résultat : écris [quoi, quelle longueur, quel format].\nContexte : c'est pour [qui], parce que [pourquoi].\nExemple : reprends le ton de ce texte : [colle un texte que tu aimes].\nLimite : évite [trop long, trop vendeur, trop de jargon].",
      },
      {
        title: "L'exemple de la vidéo",
        text: "Écris un post de six lignes sur mon restaurant, pour les familles du quartier, dans le ton du texte ci-dessous, sans promotion.\n\n[texte]",
      },
    ],
    date: "2026-12-22",
    published: true,
    tags: ["prompts", "débutant", "gratuit"],
  },

  {
    id: "r-4-skills-site-web-sans-look-ia",
    slug: "4-skills-site-web-sans-look-ia",
    title: "4 skills pour un site qui ne fait pas « IA »",
    excerpt:
      "Dégradé violet, même police partout, cartes dans des cartes : quatre skills gratuites pour en sortir, et les prompts pour créer, critiquer et finir.",
    body: [
      "L'IA choisit ce style quand tu ne lui dis rien. Frontend Design, d'Anthropic, lui demande une direction avant le code. Taste Skill choisit la mise en page et contrôle le résultat dans un navigateur.",
      "Impeccable corrige un site qui existe déjà et classe les défauts. Les skills d'Emil Kowalski s'occupent des animations.",
      "N'utilise qu'une seule skill de création à la fois, sinon elles se contredisent. Et donne tes vraies photos : aucune skill ne les remplace.",
    ],
    image: "4-skills-site-web-sans-look-ia",
    imageAlt: "Un petit robot repeint un site web sans violet",
    links: [
      {
        label: "Frontend Design",
        url: "https://github.com/anthropics/skills",
        note: "Par Anthropic, dans son dépôt de skills.",
      },
      {
        label: "Taste Skill",
        url: "https://github.com/Leonxlnx/taste-skill",
        note: "Gratuit, licence MIT.",
      },
      {
        label: "Impeccable",
        url: "https://github.com/pbakaus/impeccable",
        note: "Gratuit, licence Apache 2.0.",
      },
      {
        label: "Les skills d'Emil Kowalski",
        url: "https://github.com/emilkowalski/skills",
        note: "Gratuit, licence MIT.",
      },
    ],
    prompts: [
      {
        title: "Créer",
        text: "Crée la page de [mon activité]. Voici mes vraies photos, mes textes et mes prix. N'invente ni avis, ni chiffre, ni photo.",
      },
      {
        title: "Critiquer",
        text: "Utilise Impeccable. Fais une critique de cette page et classe les défauts du plus grave au moins grave. Ne corrige rien avant mon accord.",
      },
      {
        title: "Finir",
        text: "Utilise les skills d'Emil Kowalski. Vérifie chaque animation : vitesse, courbe, utilité. Retire celles qui ne servent à rien.",
      },
    ],
    date: "2026-12-22",
    published: true,
    tags: ["site web", "design", "skills Claude", "gratuit"],
  },

  {
    id: "r-creator-os",
    slug: "creator-os",
    title: "Creator OS : une équipe de contenu dans Claude",
    excerpt:
      "Un projet open source pour Claude Code : un poste pour les idées, un pour la production, un pour le contrôle. Et rien n'est publié sans ton accord.",
    body: [
      "Le poste des idées cherche ce qui monte dans ton domaine. La production écrit le script, coupe la voix, anime et ajoute le son. Au contrôle, une deuxième IA note la vidéo sur dix : selon le projet, elle repart en correction en dessous de huit.",
      "Commence petit : une marque, une idée, un seul reel.",
    ],
    image: "creator-os",
    imageAlt: "Trois petits robots forment une équipe de contenu",
    links: [
      {
        label: "Creator OS",
        url: "https://github.com/CamiloRincon96/creator-os",
        note: "Gratuit, licence MIT. Demande Claude Code, donc un abonnement payant.",
      },
    ],
    prompts: [
      {
        title: "Installer dans Claude Code",
        text: "/plugin marketplace add CamiloRincon96/creator-os\n/plugin install creator-os@creator-os\n/creator-os:start",
      },
      {
        title: "Pour garder la main",
        text: "Ne publie rien et ne te connecte à aucun compte sans mon accord écrit. Montre-moi le script, puis la vidéo et sa note, et attends ma réponse.",
      },
    ],
    notice: {
      title: "Un projet très jeune",
      text: "Lis le code avant de lui confier un compte. Et vérifie le lien : plusieurs outils portent le nom Creator OS.",
    },
    date: "2026-12-22",
    published: true,
    tags: ["création de contenu", "Claude Code", "open source"],
  },

  {
    id: "r-reverse-video",
    slug: "reverse-video",
    title: "Reverse Video : démonte le montage d'une vidéo",
    excerpt:
      "Colle un lien, et Claude mesure les plans, les sous-titres, la musique et les bruitages. Tu reçois une fiche en douze parties pour tes propres vidéos.",
    body: [
      "La skill est gratuite et tout tourne sur ton ordinateur. Elle mesure la longueur des plans et les mots par minute, regarde les textes et les mouvements de caméra, puis écoute la musique et les effets.",
      "Prends trois vidéos du même créateur, pas une seule : ce qui revient dans les trois, c'est son style. Le reste, c'est le hasard d'une vidéo.",
    ],
    image: "reverse-video",
    imageAlt: "Un petit robot démonte une vidéo pièce par pièce",
    links: [
      {
        label: "Reverse Video",
        url: "https://github.com/kelano86/reverse-video",
        note: "Gratuit, licence MIT. Environ 10 minutes d'installation et 3 Go de place.",
      },
    ],
    prompts: [
      {
        title: "1. Démonter une vidéo",
        text: "reverse [lien de la vidéo]",
      },
      {
        title: "2. Trouver le style",
        text: "Voici les fiches de trois vidéos du même créateur. Garde seulement ce qui revient dans les trois : rythme, sous-titres, sons, structure.",
      },
      {
        title: "3. L'appliquer à ton sujet",
        text: "Écris un plan de montage pour ma vidéo sur [sujet], avec ce rythme. N'utilise aucune de ses images ni de ses phrases.",
      },
    ],
    date: "2026-12-22",
    published: true,
    tags: ["montage vidéo", "analyse", "skill Claude", "gratuit"],
  },

  {
    id: "r-tinyfish-trouver-des-clients",
    slug: "tinyfish-trouver-des-clients",
    title: "TinyFish : trouve des clients avec ton IA",
    excerpt:
      "Un connecteur pour Claude et ChatGPT qui cherche sur internet et lit les pages. La recherche et la lecture sont gratuites, sans carte bancaire.",
    body: [
      "Décris ton client idéal avec trois éléments : un métier, une ville, et un signe qu'il a besoin de toi. Par exemple, les restaurants dont le site n'affiche pas le menu.",
      "Demande toujours le lien qui prouve le problème, puis ouvre cinq lignes au hasard pour vérifier : sans preuve, l'IA peut inventer. Dix messages précis valent mieux que mille mails copiés-collés.",
    ],
    image: "tinyfish-trouver-des-clients",
    imageAlt: "Un petit robot pêche des clients sur le web",
    links: [
      {
        label: "TinyFish",
        url: "https://www.tinyfish.ai",
        note: "Recherche et lecture gratuites. L'agent qui clique à ta place est payant. Lu le 22 décembre 2026.",
      },
    ],
    prompts: [
      {
        title: "1. Chercher",
        text: "Avec TinyFish, trouve 20 [métier] à [ville] qui ont ce problème : [signe visible sur leur site]. Fais un tableau : nom, site, problème, lien exact de la page qui le prouve, contact professionnel publié sur leur site. Si tu n'as pas de preuve, ne mets pas la ligne.",
      },
      {
        title: "2. Écrire",
        text: "Écris un message de cinq lignes pour [nom]. Commence par le problème vu sur sa page, propose une seule solution, finis par une question simple. Ne parle pas de moi avant la dernière ligne.",
      },
    ],
    notice: {
      title: "Reste correct",
      text: "Des contacts professionnels, pas d'envoi en masse, et respecte tout de suite une demande d'arrêt.",
    },
    date: "2026-12-22",
    published: true,
    tags: ["prospection", "connecteur", "gratuit"],
  },

  {
    id: "r-luma-visite-de-maison",
    slug: "luma-visite-de-maison",
    title: "Luma Skills : une visite vidéo à partir de photos",
    excerpt:
      "Une photo par pièce, et la caméra avance dans la maison sans rien filmer. Voici le skill prêt à coller dans Luma.",
    body: [
      "Prends une photo par pièce, bien droite et bien éclairée, et range-les dans l'ordre d'une vraie visite : l'entrée, le salon, la cuisine, la chambre. Dans Luma, ouvre le menu Skills, puis Créer, et colle les étapes ci-dessous.",
      "La règle la plus importante est de ne rien changer à la maison. Une visite qui ajoute une fenêtre trompe l'acheteur.",
    ],
    image: "luma-visite-de-maison",
    imageAlt: "Des photos de pièces deviennent une visite vidéo de maison",
    links: [
      {
        label: "Luma",
        url: "https://lumalabs.ai",
        note: "Formule Plus à 30 $ par mois, soit environ 100 clips de 5 secondes. Lu le 22 décembre 2026.",
      },
    ],
    prompts: [
      {
        title: "Le skill à coller",
        text: "Nom : Visite de maison\nDescription : transforme les photos d'une maison en visite calme, pièce par pièce.\n\n1. Prends les photos dans l'ordre où je les donne.\n2. Pour chaque photo, fais un clip de cinq secondes. La caméra avance lentement, à hauteur des yeux.\n3. N'ajoute, ne retire et ne déplace aucun meuble, aucune porte, aucune fenêtre.\n4. Garde la lumière de la photo.\n5. Donne-moi les clips dans l'ordre, un par pièce.",
      },
    ],
    notice: {
      title: "Avant de publier",
      text: "Compare chaque clip avec sa photo, et écris « Vidéo créée à partir de photos ».",
    },
    date: "2026-12-22",
    published: true,
    tags: ["immobilier", "vidéo IA", "skill"],
  },

  {
    id: "r-7-agents-pour-architecte",
    slug: "7-agents-pour-architecte",
    title: "7 agents IA pour un cabinet d'architecture",
    excerpt:
      "Sept consignes prêtes à coller dans Claude : l'accueil, la proposition, la réunion, le règlement, les matériaux, le suivi et la vitrine.",
    body: [
      "Dans Claude, crée un projet par agent, colle la consigne, puis ajoute tes documents. N'en lance pas sept d'un coup : commence par le numéro 3, dès ta prochaine réunion.",
      "Une seule règle pour tous : l'agent prépare, l'architecte relit et signe. Tu n'es pas architecte ? Garde les sept postes et change le métier.",
    ],
    image: "7-agents-pour-architecte",
    imageAlt: "Sept petits robots autour d'une maquette d'architecte",
    links: [
      {
        label: "Claude",
        url: "https://claude.ai",
        note: "Un projet par agent, avec sa consigne et ses documents.",
      },
    ],
    prompts: [
      {
        title: "1. L'accueil",
        text: "Réponds à une demande de client. Pose les questions qui manquent sur le terrain, le budget et le délai. Ne donne aucun prix.",
      },
      {
        title: "2. La proposition",
        text: "À partir de mes anciens projets, prépare un brouillon d'honoraires par phase. Indique le projet qui sert de base.",
      },
      {
        title: "3. La réunion",
        text: "Transforme mes notes en compte rendu : décisions, puis un tableau qui fait quoi pour quand. Signale ce qui n'est pas clair.",
      },
      {
        title: "4. Le règlement",
        text: "Réponds seulement avec les documents du projet. Cite le document et la page. Si tu ne trouves pas, dis-le.",
      },
      {
        title: "5. Les matériaux",
        text: "Compare ces fiches techniques dans un seul tableau. Laisse vide ce qui n'est pas écrit dans la fiche.",
      },
      {
        title: "6. Le suivi",
        text: "Voici mes échanges. Liste les réponses en attente, la date et une relance courte pour chacune.",
      },
      {
        title: "7. La vitrine",
        text: "Avec ce projet terminé, écris une page de site, un post et un texte de dossier. N'invente rien.",
      },
    ],
    notice: {
      title: "Avant d'ajouter des documents",
      text: "Vérifie l'accord de tes clients avant de mettre leurs dossiers dans une IA.",
    },
    date: "2026-12-22",
    published: true,
    tags: ["agents IA", "architecture", "prompts"],
  },

  {
    id: "r-livre-anime-avec-l-ia",
    slug: "livre-anime-avec-l-ia",
    title: "Une pub en livre animé avec l'IA : le guide complet",
    excerpt:
      "Le guide en 14 pages, avec tous les prompts à copier : de la vidéo de référence au MP4 prêt à poster, sans After Effects ni monteur.",
    body: [
      "Claude Code écrit la vidéo comme une page web, le navigateur en prend une photo trente fois par seconde, et ffmpeg assemble le tout. Le guide suit cet ordre : analyser la référence, résumer la marque, écrire le script, générer la voix, construire le livre, ajouter le son, rendre.",
      "Le plus utile est l'étape zéro : un fichier de règles donné à l'IA dès le départ, qui lui interdit le look générique. Et la planche contact, où elle se note sur dix avant le rendu.",
      "Compte deux à quatre heures pour la première vidéo, installation comprise, et moins d'une heure ensuite.",
    ],
    image: "livre-anime-avec-l-ia",
    imageAlt: "Un livre ouvert dont les pages s'animent",
    links: [
      {
        label: "Télécharger le guide (PDF)",
        url: "/gratuits/guide-livre-anime-ia.pdf",
        note: "Gratuit, 14 pages, sans inscription.",
      },
      {
        label: "Google AI Studio",
        url: "https://aistudio.google.com",
        note: "Pour la clé gratuite de la voix off.",
      },
      {
        label: "Claude Code",
        url: "https://claude.com/product/claude-code",
        note: "Demande un abonnement Pro ou Max.",
      },
    ],
    prompts: [
      {
        title: "La boucle de qualité",
        text: "Fais une planche contact : une image par moment clé. Regarde-la vraiment, puis note de 1 à 10 : accroche des 2 premières secondes, lisibilité sur téléphone, qualité du mouvement, variété, fidélité à la marque, synchro du son. Liste les 3 pires problèmes, corrige-les, refais la planche. Recommence jusqu'à 8 ou plus partout. Ensuite seulement, montre-moi la planche.",
      },
    ],
    notice: {
      title: "Ta clé d'API",
      text: "Garde-la dans un fichier hors du projet. Ne la colle jamais dans un prompt ni dans une vidéo.",
    },
    date: "2026-11-11",
    published: true,
    tags: ["motion design", "publicité", "Claude Code", "guide"],
  },

  {
    id: "r-5-repos-github-pour-vendre-des-services",
    slug: "5-repos-github-pour-vendre-des-services",
    title: "5 repos GitHub pour vendre des services avec l'IA",
    excerpt:
      "Cinq projets gratuits et open source, et pour chacun le service concret que tu peux proposer à une entreprise.",
    body: [
      "OpenHands fait travailler des agents de code et lance des automatisations à heure fixe. Le service : la maintenance des outils d'une entreprise, avec un rapport chaque semaine.",
      "Screenshot to Code écrit le code d'un site à partir d'une capture ou d'une vidéo. Le service : refaire le site vieillot d'une petite entreprise.",
      "CrewAI monte une équipe d'agents avec un rôle chacun. Le service : automatiser la prospection ou les rapports, avec un suivi mensuel.",
      "PPTAgent transforme un document en PowerPoint modifiable. Le service : des présentations pour les cabinets et les consultants.",
      "Open-AI-UGC génère une pub vidéo verticale à partir d'un script et d'images produit. Le service : des pubs pour les marques, sans tournage.",
    ],
    image: "5-repos-github-pour-vendre-des-services",
    imageAlt: "Une mallette étoilée, symbole des services à vendre",
    links: [
      {
        label: "OpenHands",
        url: "https://github.com/OpenHands/OpenHands",
        note: "Agents de code et automatisations.",
      },
      {
        label: "Screenshot to Code",
        url: "https://github.com/abi/screenshot-to-code",
        note: "D'une capture au code.",
      },
      {
        label: "CrewAI",
        url: "https://github.com/crewAIInc/crewAI",
        note: "Des équipes d'agents.",
      },
      {
        label: "PPTAgent",
        url: "https://github.com/icip-cas/PPTAgent",
        note: "D'un document à une présentation.",
      },
      {
        label: "Open-AI-UGC",
        url: "https://github.com/Anil-matcha/Open-AI-UGC",
        note: "Des pubs vidéo verticales.",
      },
    ],
    notice: {
      title: "Avant de facturer",
      text: "Les outils sont gratuits, sous licence MIT, mais il te faut tes propres clés d'IA et la génération est payante. Tu restes responsable de la qualité livrée.",
    },
    date: "2026-10-26",
    published: true,
    tags: ["services", "open source", "business", "gratuit"],
  },

  {
    id: "r-abacus-ai-bot",
    slug: "abacus-ai-bot",
    title: "Abacus AI Bot",
    excerpt:
      "Un agent de code et un assistant de travail gratuits et open source, présentés comme l'alternative à Claude Code et Cursor. Plus de 100 modèles gratuits, plus de 100 connecteurs.",
    body: [
      "Abacus AI Bot s'installe sur macOS, Windows ou Linux et se comporte comme un collègue : tu lui donnes une tâche en une phrase, il la découpe en étapes et revient avec le résultat.",
      "Côté code, il relit tes pull requests et signale les bugs ligne par ligne, construit un site complet ou transforme un dépôt en schéma lisible. Côté bureau, il nettoie un tableur, compare des billets d'avion ou prépare un brief de réunion.",
      "Il pioche dans plus de 100 modèles gratuits (Gemini, DeepSeek, Mistral, Groq, OpenRouter…) et se branche sur plus de 100 outils : Gmail, Slack, Notion, Canva, Figma, WhatsApp, Google Agenda. Des modèles prêts à l'emploi existent pour les tâches courantes : tri de la boîte mail, résumé du matin, suivi des relances.",
    ],
    image: "abacus-ai",
    imageAlt:
      "La page d'Abacus AI Bot : « Code for Free. Forever. », entourée des logos des modèles et des connecteurs",
    links: [
      {
        label: "Abacus AI Bot",
        url: "https://bot.abacus.ai/ins",
        note: "Gratuit et open source. Application pour macOS, Windows et Linux.",
      },
    ],
    useCases: [
      "Faire relire ton code avant de le publier",
      "Nettoyer et résumer un tableur en une demande",
      "Préparer chaque matin la liste de ce qui compte",
    ],
    date: "2026-10-26",
    published: true,
    tags: ["agent de code", "open source", "gratuit"],
  },

  {
    id: "r-capcut-x-codex",
    slug: "capcut-x-codex",
    title: "CapCut × Codex",
    excerpt:
      "Le plugin officiel qui relie CapCut à Codex dans l'application ChatGPT : tu décris ta vidéo, l'IA monte un premier jet, et tu le retouches en discutant ou dans l'éditeur.",
    body: [
      "Le principe : tu installes le plugin CapCut dans Codex, tu ouvres une tâche et tu décris ton idée. L'IA génère les images, les plans et un premier montage. Tu peux aussi partir de tes propres rushs.",
      "Ensuite, tu corriges en parlant : raccourcir une scène, changer l'ordre des plans, remplacer un visuel, décaler un texte, changer la musique. Pour le détail, un clic ouvre l'éditeur CapCut sur le même projet.",
      "Tu as accès à la bibliothèque de CapCut (modèles, musiques, vidéos d'illustration), aux sous-titres automatiques en plusieurs langues, aux transitions et aux effets. L'export se fait depuis CapCut.",
    ],
    image: "capcut-x-codex",
    imageAlt:
      "La page CapCut × ChatGPT avec la commande d'installation du plugin à coller dans Codex",
    links: [
      {
        label: "CapCut × Codex",
        url: "https://www.capcut.com/tools/capcut-x-codex?preview_id=7680487312291168273&utm_medium=social&utm_source=instagram&utm_campaign=insiderforce",
        note: "Plugin gratuit. Fonctionne dans l'application ChatGPT pour ordinateur.",
      },
    ],
    useCases: [
      "Sortir un premier montage à partir d'une simple idée",
      "Sous-titrer une vidéo en plusieurs langues",
      "Appliquer un modèle CapCut puis y mettre tes images",
    ],
    notice: {
      title: "À savoir avant d'installer",
      text: "L'installation consiste à donner à Codex un lien vers un fichier d'instructions. Copie ce lien depuis la page officielle de CapCut, jamais depuis un commentaire ou un message. La disponibilité varie selon le pays et la version de l'application.",
    },
    date: "2026-10-26",
    published: true,
    tags: ["montage vidéo", "ChatGPT", "plugin"],
  },

  {
    id: "r-agentvolt",
    slug: "agentvolt",
    title: "AgentVolt",
    excerpt:
      "Une place de marché de plus de 1 000 skills pour agents IA, construits par des experts et vérifiés avant publication. Compatible Claude, ChatGPT, Cursor, Codex et Gemini.",
    body: [
      "Un skill, c'est un dossier d'instructions qui apprend à ton agent une tâche précise : monter une vidéo, rédiger une page de vente, auditer un site. AgentVolt en rassemble plus de mille, rangés par tâche, par agent et par catégorie.",
      "Chaque skill passe un contrôle de sécurité : commandes dangereuses, mots de passe laissés dans le code, code masqué, connexions réseau suspectes. Ils suivent le format ouvert SKILL.md, donc ils fonctionnent avec plus de 20 agents.",
      "L'installation prend une demi-minute : tu décompresses le dossier dans le répertoire des skills de ton agent (pour Claude Code, ~/.claude/skills/), et il est disponible à la session suivante.",
    ],
    image: "agentvolt",
    imageAlt:
      "La page d'AgentVolt : « One Click to Give Your AI All the Skills Top Experts Use », sur fond noir et or",
    links: [
      {
        label: "AgentVolt",
        url: "https://www.agentvolt.ai/",
        note: "Certains skills sont gratuits. L'abonnement Pro débloque tout le catalogue.",
      },
    ],
    notice: {
      title: "Gratuit ou payant",
      text: "Une partie des skills se récupère gratuitement après inscription. Le reste est inclus dans l'abonnement Pro, à 49 $ par mois, sans engagement.",
    },
    date: "2026-10-26",
    published: true,
    tags: ["skills", "agents IA", "Claude"],
  },

  {
    id: "r-korpi",
    slug: "korpi",
    title: "Korpi AI",
    excerpt:
      "Un générateur de vidéos sans visage pour TikTok, YouTube Shorts et Reels : tu choisis une niche parmi 182 qui marchent déjà, Korpi écrit, double, illustre et sous-titre la vidéo.",
    body: [
      "Korpi part d'un constat simple : certaines niches font des vues de façon régulière. Il en propose 182, avec de nouvelles chaque semaine. Tu en choisis une, et il produit la vidéo entière : script, voix off, visuels et sous-titres.",
      "Autour, une boîte à outils complète : Auto Clipper découpe une longue vidéo en extraits courts notés de 0 à 99, Niche Maker refait une vidéo virale à partir de son lien pour ta niche, Story Studio part de ton propre script, et un éditeur permet de couper et sous-titrer.",
      "Il peut aussi publier automatiquement sur tes comptes connectés, et propose des animations faites avec Claude.",
    ],
    image: "korpi",
    imageAlt:
      "La page de Korpi AI : « What will you go viral with? » sur une mosaïque de vidéos générées",
    links: [
      {
        label: "Korpi AI",
        url: "https://korpi.ai/",
        note: "20 crédits offerts à l'inscription, de quoi faire 2 vidéos. Sans carte bancaire.",
      },
    ],
    useCases: [
      "Lancer une chaîne sans montrer ton visage",
      "Découper un long live ou un podcast en Shorts",
      "Adapter une vidéo virale à ton sujet",
    ],
    date: "2026-10-26",
    published: true,
    tags: ["vidéo courte", "sans visage", "TikTok"],
  },

  {
    id: "r-webcmd",
    slug: "webcmd",
    title: "Webcmd",
    excerpt:
      "Un navigateur pour agents IA qui apprend les sites qu'il visite et s'en souvient. Résultat annoncé : jusqu'à 90 % de jetons en moins. Gratuit, open source.",
    body: [
      "Quand un agent IA navigue sur le web, il redécouvre chaque site à chaque fois : où cliquer, quel bouton, quelle page. Ça coûte du temps et des jetons. Webcmd enregistre ce qu'il apprend dans une mémoire locale, une carte des pages, des actions et des chemins, et la réutilise au passage suivant.",
      "L'agent peut inspecter une page, cliquer, taper, extraire des données et capturer les appels réseau. Chaque profil garde ses propres cookies, donc tes sessions restent séparées.",
      "Le projet compte 2 800 étoiles sur GitHub, sous licence Apache 2.0. Il s'installe avec Node.js 20.6 ou plus récent, en deux commandes : npm install -g @agentrhq/webcmd, puis webcmd skills add.",
    ],
    image: "webcmd",
    imageAlt: "La page GitHub de webcmd : « Self-learning agent browser », 2,8 k étoiles",
    links: [
      {
        label: "Webcmd sur GitHub",
        url: "https://github.com/agentrhq/webcmd",
        note: "Code source, licence Apache 2.0, instructions d'installation.",
      },
    ],
    notice: {
      title: "Pour qui",
      text: "C'est un outil en ligne de commande, pensé pour ceux qui font déjà travailler un agent comme Claude Code ou Codex. Les chiffres de performance sont ceux publiés par le projet.",
    },
    date: "2026-10-26",
    published: true,
    tags: ["navigateur", "agents IA", "open source"],
  },

  {
    id: "r-surething",
    slug: "surething",
    title: "SureThing",
    excerpt:
      "Pas un chatbot : une équipe d'agents IA pour petite entreprise, qui gère tes réseaux sociaux, améliore ton site et lance tes publicités. 150 crédits gratuits par jour.",
    body: [
      "SureThing fonctionne comme une petite agence : un directeur des opérations, un responsable marketing, un chercheur et un ingénieur, tous des agents, qui partagent la même mémoire de ton entreprise.",
      "Tu leur parles depuis Slack, Teams ou par e-mail. Ils travaillent en arrière-plan sur des tâches en plusieurs étapes et te rendent un livrable fini : rapport, campagne, tableau de bord. Avant toute action irréversible, ils te demandent ton accord.",
      "Il se connecte à plus de 1 000 applications, dont Gmail, Notion, Google Sheets, HubSpot, Stripe, Google Ads, Meta Ads, Instagram et LinkedIn. La mise en place annoncée prend 5 minutes.",
    ],
    image: "surething",
    imageAlt:
      "La page de SureThing : « Not a chatbot. AI agents that get work done. » au-dessus d'une grille d'applications",
    links: [
      {
        label: "SureThing",
        url: "https://surething.io/",
        note: "150 crédits gratuits par jour, sans carte bancaire. Formules payantes dès 30 $ par mois.",
      },
    ],
    useCases: [
      "Programmer tes publications sur les réseaux",
      "Recevoir chaque semaine un rapport sur ton trafic",
      "Surveiller tes concurrents et trouver des prospects",
    ],
    date: "2026-10-26",
    published: true,
    tags: ["agents IA", "marketing", "petite entreprise"],
  },

  {
    id: "r-glasser",
    slug: "glasser",
    title: "Glasser",
    excerpt:
      "Une seule phrase donne à ton agent IA accès à plus de 2 000 sources de données : SEO, entreprises, personnes, réseaux sociaux. Sans abonnement, tu paies à l'appel.",
    body: [
      "Un agent IA raisonne bien, mais il manque souvent de vraies données. Glasser lui ouvre plus de 2 000 points d'accès : Google, YouTube, Amazon, LinkedIn, TikTok, Instagram, Google Maps, et des fournisseurs comme Ahrefs, Semrush, Apollo ou Hunter.",
      "Pour l'installer, tu envoies à ton agent la phrase « set up https://glasser.ai/SKILL.md ». Il se configure, puis il choisit lui-même la bonne source quand tu poses une question. Ça marche avec Claude Code, Codex, Cursor et Claude.ai.",
      "Un seul solde couvre tous les fournisseurs, et le prix de chaque appel s'affiche avant qu'il parte : par exemple 0,0011 $ pour des statistiques de mots-clés Semrush.",
    ],
    image: "glasser",
    imageAlt:
      "La page de Glasser : « One prompt gives your agent the real data it needs. » avec la commande d'installation",
    links: [
      {
        label: "Glasser",
        url: "https://glasser.ai/",
        note: "1 $ de crédit offert pour commencer. Ensuite, paiement à l'appel, sans abonnement.",
      },
    ],
    useCases: [
      "Trouver les mots-clés de tes concurrents",
      "Constituer une liste de prospects avec leurs coordonnées",
      "Suivre les avis Google Maps d'un commerce",
    ],
    date: "2026-10-26",
    published: true,
    tags: ["données", "agents IA", "SEO"],
  },

  {
    id: "r-google-flow",
    slug: "google-flow",
    title: "Google Flow",
    excerpt:
      "Le studio de création IA de Google pour la vidéo et l'image, construit sur ses modèles génératifs les plus avancés.",
    body: [
      "Flow est l'atelier de Google pour fabriquer des vidéos et des images à partir d'une description. Tu écris ta scène, tu choisis le modèle, et tu enchaînes les plans pour construire une séquence.",
      "Il réunit au même endroit les modèles génératifs de Google, des outils de création et des outils personnalisés. La page d'accueil montre la variété de ce qui en sort : animaux, personnages en pâte à modeler, scènes de cinéma, plans aériens.",
      "La connexion se fait avec ton compte Google. Les fonctions disponibles dépendent de ton abonnement Google AI, de l'appareil (web ou mobile) et de ton pays. Il faut avoir 18 ans.",
    ],
    image: "google-flow",
    imageAlt: "La page de Google Flow : le titre en grand sur une mosaïque de vidéos générées",
    links: [
      {
        label: "Google Flow",
        url: "https://flow.google.com/?pli=1",
        note: "Connexion avec un compte Google. Fonctions selon l'abonnement Google AI et le pays.",
      },
    ],
    date: "2026-10-26",
    published: true,
    tags: ["vidéo IA", "image IA", "Google"],
  },

  {
    id: "r-bloome",
    slug: "bloome",
    title: "Bloome",
    excerpt:
      "Une messagerie de groupe où humains et agents IA travaillent ensemble : les agents se relisent, se contredisent et corrigent jusqu'à ce que le résultat soit juste.",
    body: [
      "Dans Bloome, tu crées une conversation et tu y invites plusieurs IA : Claude, ChatGPT, Gemini, DeepSeek, Grok, Llama, Qwen, ou tes propres agents. Elles rédigent, critiquent le travail des autres et l'améliorent dans le même fil.",
      "Les agents de code y ont aussi leur place : Claude Code, Codex, Gemini CLI et OpenCode. Chaque tâche tourne dans son propre espace isolé, et tu règles pour chaque agent ce qu'il a le droit de lire et d'écrire.",
      "Les échanges, les versions et les décisions restent dans un espace partagé que ton équipe peut retrouver. Disponible en ligne et en application sur macOS, Windows, iOS et Android.",
    ],
    image: "bloome",
    imageAlt:
      "La page de Bloome : « Accelerating the world's transition to human-agent teams. » avec des illustrations de personnages",
    links: [
      {
        label: "Bloome",
        url: "https://bloome.im/",
        note: "Gratuit à l'essai. Web, macOS, Windows, iOS et Android.",
      },
    ],
    useCases: [
      "Faire relire un texte par trois IA différentes",
      "Préparer une étude de marché à plusieurs agents",
      "Travailler en équipe avec les mêmes agents",
    ],
    date: "2026-10-26",
    published: true,
    tags: ["agents IA", "travail d'équipe", "multi-modèles"],
  },

  {
    id: "r-gooseworks",
    slug: "gooseworks",
    title: "Gooseworks Ads",
    excerpt:
      "Tu choisis une publicité qui marche dans une galerie, tu donnes l'adresse de ton site, et Goose en fait une version à ta marque. Tes 10 premières pubs sont offertes.",
    body: [
      "La page Ads de Gooseworks est une galerie de publicités performantes, en image et en vidéo, partagées par la communauté. Tu en choisis une, tu entres l'adresse de ton site, et l'outil la refait avec tes produits, tes couleurs et ton ton.",
      "Derrière, Goose est un assistant marketing qui se branche sur ton agent IA : Claude et la plupart des autres. Il garde en mémoire ta marque, tes produits et tes résultats, et propose 14 méthodes de travail, de l'étude de marché au rapport.",
      "Tu peux aussi lui envoyer une pub, un TikTok ou un Reel qui te plaît : il en fait ta version. Rien n'est publié sans ton accord.",
    ],
    image: "gooseworks",
    imageAlt:
      "La page Gooseworks Ads : « Remix high-performing ads » au-dessus d'une galerie de publicités",
    links: [
      {
        label: "Gooseworks Ads",
        url: "https://gooseworks.ai/ads",
        note: "Les 10 premières publicités sont gratuites. Formules à partir de 29 $ par mois.",
      },
    ],
    useCases: [
      "Adapter une pub qui cartonne à ton produit",
      "Produire une série de visuels publicitaires d'un coup",
      "Refaire un Reel viral à ta marque",
    ],
    date: "2026-10-26",
    published: true,
    tags: ["publicité", "marketing", "agents IA"],
  },

  {
    id: "r-prompts-chat",
    slug: "prompts-chat",
    title: "prompts.chat",
    excerpt:
      "La plus ancienne bibliothèque de prompts d'internet, devenue une plateforme où la communauté publie, note et partage ses demandes. Gratuite, open source, sans compte pour lire.",
    body: [
      "Celle-ci est née en décembre 2022, quelques jours après l'ouverture de ChatGPT au public. C'était la première liste de prompts partagée publiquement, et elle est devenue l'une des pages les plus suivies de GitHub avec plus de 173 000 étoiles. Elle est aujourd'hui une plateforme complète, toujours gratuite.",
      "Le principe est simple : des gens publient les demandes qui leur ont donné de bons résultats, les autres les récupèrent, les notent et les améliorent. Tu cherches par thème, tu ouvres une fiche, tu copies, tu colles dans ton assistant.",
      "Il y a du texte et de l'image. Les prompts d'image sont souvent les plus instructifs : ils décrivent la lumière, le cadrage, le style, la matière, et ils finissent par la liste de ce qu'il ne faut pas produire. C'est exactement la structure qu'on apprend à écrire, vue sur des centaines d'exemples réels.",
      "Comment m'en servir sans perdre mon temps. Ne lis pas la bibliothèque, cherche. Tape le mot de ton besoin, ouvre trois fiches, regarde ce qu'elles ont en commun : la façon d'assigner un rôle, de poser le cadre, de dire le format attendu. C'est ce squelette qui se réutilise, pas le texte complet.",
      "La limite à connaître : presque tout est en anglais. Les assistants comprennent un prompt anglais et répondent en français si tu le demandes, donc ce n'est pas bloquant. Mais traduire un prompt mot à mot donne souvent un résultat plus faible que de le réécrire dans tes mots, pour ta situation.",
      "Rien à payer, rien à installer, pas de compte à créer pour lire. Le compte ne sert qu'à publier tes propres prompts et à constituer ta collection.",
    ],
    image: "prompts-chat",
    imageAlt:
      "La page d'accueil de prompts.chat : « The Free Social Platform for AI Prompts », en noir et dégradé de couleurs",
    links: [
      {
        label: "prompts.chat",
        url: "https://prompts.chat/",
        note: "Gratuit, sans compte pour consulter. Open source, hébergeable sur ton propre serveur.",
      },
    ],
    useCases: [
      "Trouver un point de départ quand la page blanche bloque",
      "Voir comment un bon prompt d'image est construit, sur des exemples réels",
      "Comparer trois formulations d'un même besoin et garder le squelette",
      "Récupérer un rôle à assigner à l'assistant pour un métier précis",
    ],
    notice: {
      title: "Le réflexe à garder",
      text: "Un prompt copié tel quel donne un résultat générique, parce qu'il a été écrit pour la situation de quelqu'un d'autre. Garde sa structure, remplace son contenu par le tien. C'est tout l'écart entre un résultat correct et un résultat utilisable.",
    },
    date: "2026-10-20",
    published: true,
    tags: ["prompts", "bibliothèque", "open source", "communauté", "gratuit"],
  },

  {
    id: "r-jcode",
    slug: "jcode",
    title: "jcode",
    excerpt:
      "Un terminal pour faire travailler des dizaines d'agents IA en même temps sur le même projet, sans saturer l'ordinateur. Gratuit, open source, écrit en Rust.",
    body: [
      "Celui-ci n'est pas pour tout le monde, et autant le dire tout de suite : il s'adresse à ceux qui codent déjà, ou qui utilisent un assistant en ligne de commande et le trouvent lourd. Si tu débutes avec l'IA, commence plutôt par Blink et Lovable.",
      "jcode est un atelier qui fait tourner des agents de code. Ce qu'il change, c'est l'échelle : au lieu d'un assistant qui travaille sur une tâche, tu en lances dix ou vingt en parallèle sur le même dépôt, et le serveur les coordonne tout seul.",
      "Quand l'agent A modifie un fichier que l'agent B vient de lire, B est prévenu et peut aller voir la différence avant de continuer. Les agents se parlent, en privé ou en groupe. Un agent peut même recruter sa propre équipe : il devient coordinateur, les autres deviennent ouvriers. C'est ce que le projet appelle le swarm.",
      "L'argument central est la consommation. D'après les mesures publiées par le projet, chaque session supplémentaire coûte environ 6 Mo de mémoire à jcode, contre environ 169 Mo à Claude Code. Le temps avant de pouvoir taper la première lettre est de 49 millisecondes, contre plusieurs secondes ailleurs. Ce sont les chiffres du projet, pas les miens : la méthode et le code pour les reproduire sont publiés, ce qui est déjà plus honnête que la moyenne.",
      "Deux détails qui comptent à l'usage. Son outil de recherche, agentgrep, renvoie la structure du fichier autour de chaque résultat, donc l'agent comprend un fichier sans le lire en entier et tu paies moins de contexte. Et il sait modifier son propre code source : tu lui demandes de se corriger, il se recompile et redémarre.",
      "Il se connecte aux comptes Claude et OpenAI existants, donc tu n'as pas de nouvel abonnement à prendre. L'installation tient en une ligne à coller dans un terminal.",
    ],
    image: "jcode",
    imageAlt:
      "La page GitHub de jcode : le titre, la description, le nombre d'étoiles et des captures du terminal",
    links: [
      {
        label: "jcode sur GitHub",
        url: "https://github.com/1jehuang/jcode",
        note: "Code source, licence MIT, instructions d'installation pour macOS, Linux et Windows.",
      },
      {
        label: "jcode.sh",
        url: "https://jcode.sh/",
        note: "Le site du projet : documentation, mesures détaillées et galerie de captures.",
      },
    ],
    useCases: [
      "Lancer plusieurs agents sur le même dépôt sans qu'ils se marchent dessus",
      "Faire relire et corriger un projet entier par une équipe d'agents",
      "Travailler sur une machine modeste, là où les autres outils rament",
      "Garder ton abonnement Claude ou OpenAI existant",
    ],
    notice: {
      title: "À savoir avant de l'installer",
      text: "C'est un projet indépendant, sans lien avec Anthropic ni OpenAI, même s'il se connecte à leurs comptes. L'installation passe par une commande à coller dans un terminal : si cette phrase ne te dit rien, cet outil n'est pas ton point de départ.",
    },
    date: "2026-10-20",
    published: true,
    tags: ["agent de code", "terminal", "open source", "Rust", "gratuit"],
  },

  {
    id: "r-prompt-motion",
    slug: "prompt-motion",
    title: "Prompt Motion",
    excerpt:
      "Une galerie de centaines de vidéos animées faites avec Claude, et sous chacune le prompt exact qui l'a produite. Tu regardes, tu copies, tu adaptes.",
    body: [
      "Le plus dur, en motion design, n'est pas de faire bouger quelque chose. C'est de savoir à quoi doit ressembler le résultat avant de commencer. Tant que tu n'as pas cette image en tête, tu demandes « fais-moi une belle animation » et tu reçois un titre centré sur un dégradé.",
      "Prompt Motion règle exactement ce problème. C'est un mur de vidéos animées, toutes produites avec Claude, et chacune est publiée avec la demande qui l'a générée. Tu ne devines pas comment l'auteur a obtenu ce rendu : c'est écrit sous la vidéo.",
      "Le tri se fait par type de mouvement : interface produit, téléphone, graphiques, schémas, typographie animée, formes, particules, personnages, photos, musique, code. Si tu cherches à animer un graphique de ventes, tu cliques sur « Charts » et tu as des dizaines d'exemples avec leur recette.",
      "La bonne façon de s'en servir : trouve une vidéo dont le style ressemble à ce que tu veux, copie son prompt, remplace son contenu par le tien, et ne touche à rien d'autre au premier essai. Tu verras immédiatement si la direction te convient. Changer dix choses d'un coup est le meilleur moyen de ne plus savoir ce qui a marché.",
      "Certaines entrées sont marquées « Skill » plutôt que « Prompt » : ce sont des jeux de règles complets, à installer une fois, qui s'appliquent ensuite à toutes tes demandes. Elles valent le détour quand tu produis plusieurs vidéos dans le même style.",
      "Rien à payer, rien à installer, pas de compte à créer pour regarder. L'inscription par e-mail ne sert qu'à recevoir les nouveautés.",
    ],
    image: "prompt-motion",
    imageAlt:
      "La galerie Prompt Motion : des vignettes de vidéos animées classées par catégorie, chacune avec son prompt",
    links: [
      {
        label: "Prompt Motion",
        url: "https://prompt-motion.com/",
        note: "Gratuit, sans compte. Chaque vidéo est publiée avec le prompt ou le skill qui l'a produite.",
      },
    ],
    useCases: [
      "Trouver un style avant d'écrire ta première demande",
      "Copier le prompt d'une vidéo qui te plaît et y mettre ton contenu",
      "Animer un graphique ou un schéma sans partir de zéro",
      "Comprendre pourquoi un mouvement paraît cher plutôt que bon marché",
      "Montrer un exemple concret à un client avant de produire",
    ],
    notice: {
      title: "Le piège à éviter",
      text: "Les vidéos annoncées « faites en un seul prompt » le sont rarement. Compte plusieurs allers-retours pour arriver au rendu publié. C'est normal, et c'est ce qui sépare la vidéo moyenne de celle qu'on partage.",
    },
    date: "2026-10-20",
    published: true,
    tags: ["motion design", "vidéo animée", "Claude", "prompts", "gratuit"],
  },

  {
    id: "r-blink-lovable",
    slug: "blink-et-lovable",
    title: "Blink et Lovable",
    /** Le chapô porte la précision que le titre ne doit pas porter. */
    excerpt:
      "Deux plateformes qui transforment une description en français en application ou en site web qui fonctionne vraiment, avec sa base de données, ses comptes et son hébergement. Sans écrire une ligne de code.",
    body: [
      "Jusqu'ici, pour avoir une application, il fallait un développeur, un budget et plusieurs mois. Ces deux plateformes changent le point de départ : tu décris ce que tu veux en langage courant, et elles construisent le logiciel pendant que tu regardes.",
      "Je les mets ensemble parce qu'elles font la même chose avec deux tempéraments différents. Blink va vite et vise large : applications web, sites, applications mobiles iOS et Android à partir d'un seul prompt, extensions de navigateur, agents. Lovable soigne davantage le détail et l'itération : tu retravailles le design jusqu'à ce qu'il te convienne, puis tu publies.",
      "Les deux gèrent ce qui fait peur quand on débute : la base de données, la connexion des utilisateurs, les rôles, l'hébergement avec un vrai nom de domaine, et les paiements. Tu n'as rien à installer sur ton ordinateur.",
      "Ce qu'il faut savoir avant de t'enthousiasmer : ces outils produisent du vrai code, donc ils produisent aussi de vrais bugs. Ils sont excellents pour une première version, un outil interne, un prototype à montrer à un client ou une boutique simple. Dès que ton projet gère de l'argent ou des données sensibles, fais-le relire par quelqu'un qui sait lire ce code. C'est exactement le genre de travail que je fais.",
      "Commence par le plus simple que tu puisses décrire en trois phrases. Un formulaire de réservation, un catalogue, un suivi de commandes. Tu verras en vingt minutes si l'outil te convient.",
    ],
    image: "blink-lovable",
    imageAlt: "Les logos de Blink et de Lovable, côte à côte",
    links: [
      {
        label: "Blink",
        url: "https://blink.new/",
        note: "Applications web et mobiles, sites, agents. Gratuit pour commencer, sans carte bancaire.",
      },
      {
        label: "Lovable",
        url: "https://lovable.dev/",
        note: "Applications web soignées, avec hébergement, authentification et paiements inclus.",
      },
    ],
    useCases: [
      "Un outil interne pour remplacer un tableur partagé",
      "Un portail où tes clients suivent leurs commandes",
      "Une boutique simple avec paiement en ligne",
      "Un prototype à montrer avant d'investir dans du développement",
      "Une application mobile à partir de la même description",
    ],
    notice: {
      title: "Si Blink te demande un code d'invitation",
      text: "Utilise awwdxi0i. Le code s'entre à l'inscription, avant la création du compte.",
    },
    date: "2026-10-17",
    published: true,
    tags: ["sans code", "application", "site web", "prototype", "gratuit"],
  },
];
