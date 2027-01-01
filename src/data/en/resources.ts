import type { Resource } from "../resources";

/* La version anglaise des fiches outils : une entrée par identifiant de
   ../resources.ts. Seuls les champs écrits ici changent en anglais ; les liens
   sont repris en entier quand leur texte change. */

export const RESOURCES_EN: Record<string, Partial<Resource>> = {

  "r-cinetic": {
    title: "Cinetic: pro motion design with Claude",
    excerpt:
      "Install Cinetic in Claude Code or Codex, get Python and FFmpeg ready, then ask for your first ad with a ready-to-copy prompt.",
    body: [
      "Cinetic is a free, open source plugin (MIT licence) by Leon Lin. It gives your agent an art director's rules: story, rhythm, transitions, sound and picture checks.",
      "Step 1. Install the plugin. In Claude Code, type the two commands below one after the other. For Codex, type the commands in your terminal.",
      "Step 2. Install Python 3.10 or newer and FFmpeg. They build the video file on your computer. On Windows, two commands are enough; then close and reopen your terminal.",
      "Step 3. Add the drawing and sound libraries with the pip command, in your film's folder.",
      "Step 4. Describe your ad as you would to an agency: the product, the mood, the length, the format. Ask for the source code too, so you can change one word and run it again.",
    ],
    imageAlt: "The Cinetic v3 logo, \"Motion design for coding agents\", surrounded by pictures from its launch film",
    links: [
      {
        label: "Cinetic on GitHub",
        url: "https://github.com/Leonxlnx/cinetic",
        note: "The official repository, with the launch films and the documentation.",
      },
    ],
    prompts: [
      {
        title: "Install in Claude Code (one line at a time)",
        text: "/plugin marketplace add Leonxlnx/cinetic\n/plugin install cinetic@cinetic",
      },
      {
        title: "Install in Codex (in your terminal)",
        text: "codex plugin marketplace add Leonxlnx/cinetic\ncodex plugin add cinetic@cinetic",
      },
      {
        title: "Python and FFmpeg on Windows",
        text: "winget install Python.Python.3.12\nwinget install Gyan.FFmpeg",
      },
      {
        title: "The Python libraries",
        text: "python -m pip install numpy scipy skia-python uharfbuzz opencv-python-headless",
      },
      {
        title: "Your first ad",
        text: "Use Cinetic Studio to make a 15-second vertical ad, 1080 x 1920 at 60 frames per second.\n\nProduct: [your product, in one sentence]\nMood: [three adjectives and two colours]\nKey moment: [what people should remember, for example the product coming apart piece by piece]\nOn-screen text: [your slogan]\n\nFirst show me the outline and one picture of each shot. Wait for my approval before rendering. Deliver the video, the source code and the list of sounds with their licences.",
      },
      {
        title: "Change one detail and run it again",
        text: "Keep the whole film. Change only [the colour, the flavour, the slogan] to [new value]. Show me one picture before and after, then render again.",
      },
    ],
    useCases: [
      "A product ad for a small brand",
      "The launch film of an app",
      "A short video to offer your clients",
    ],
    notice: {
      title: "Before you start",
      text: "Cinetic is free, but you need a Claude or Codex subscription to run the agent. A first version often needs several corrections. The three ads in the video are ours, for invented brands: they also use three.js for the 3D. Leon Lin's official films are not free to reuse: don't present them as yours.",
    },
    tags: ["Claude Code", "Video", "Motion design"],
  },
  "r-11-skills-youtube": {
    title: "11 free skills for your YouTube channel",
    excerpt:
      "One repository, eleven skills: ideas, script, editing, title, chapters, comments. Claude follows your channel from the first draft to the review after publishing.",
    body: [
      "The repository covers the three stages of a video. Before filming: /yt-viral, /yt-plan and /yt-script. While editing: /yt-edit, /yt-package, /yt-chapters and /yt-seo. After publishing: /yt-retention, /yt-shorts, /yt-comment and /yt-audit.",
      "There is no key and no sign-up, and nothing is published for you. Start with the voice.md file: it teaches Claude how you speak. Without it, every text sounds the same.",
    ],
    imageAlt: "A team of small robots around a YouTube channel",
    links: [
      {
        label: "youtube-agent-skill",
        url: "https://github.com/Jakeschincariol/youtube-agent-skill",
        note: "Free, MIT licence, no API key.",
      },
    ],
    prompts: [
      {
        title: "Install in Claude Code",
        text: "/plugin marketplace add Jakeschincariol/youtube-agent-skill\n/plugin install youtube-agent",
      },
      {
        title: "Do this first: your voice",
        text: "Here is the text of three of my videos: [texts]. Fill in my voice.md file with the way I speak: my words, the length of my sentences, what I never say.",
      },
    ],
    tags: ["YouTube", "Claude skills", "open source", "free"],
  },

  "r-monter-avec-claude-etape-par-etape": {
    title: "Edit your video with Claude, step by step",
    excerpt:
      "Three free editors where you and Claude work on the same timeline. You see every cut, you fix one passage, and it doesn't start over.",
    body: [
      "When you ask for a full edit in one go, you wait, you spot a flaw, and everything starts again from zero. These three tools solve it the same way: the project stays open, and the AI only changes what you point at.",
      "FableCut opens in your browser. Kadr is a desktop app with Claude Code inside. HyperFrames is better suited to animations, titles and diagrams.",
    ],
    imageAlt: "A small robot in front of an editing timeline",
    links: [
      {
        label: "FableCut",
        url: "https://github.com/ronak-create/FableCut",
        note: "In the browser. MIT licence.",
      },
      {
        label: "Kadr",
        url: "https://github.com/HelpFreedom/kadr",
        note: "Desktop app. GPL-3.0 licence.",
      },
      {
        label: "HyperFrames",
        url: "https://github.com/heygen-com/hyperframes",
        note: "Animations and titles. Apache 2.0 licence.",
      },
    ],
    prompts: [
      {
        title: "Install FableCut",
        text: "npx -y fablecut\nclaude mcp add -s user fablecut -- npx -y fablecut mcp",
      },
      {
        title: "Install Kadr",
        text: "git clone https://github.com/HelpFreedom/kadr.git\ncd kadr\nnpm ci\nnpm run dev",
      },
      {
        title: "Install HyperFrames",
        text: "npx skills add heygen-com/hyperframes",
      },
      {
        title: "The prompt",
        text: "We're editing this video in steps. Step 1: the cut. Step 2: the text. Step 3: the sound. After each step, stop, show me the result and wait for my approval before going on. If I ask for a correction, change only that passage.",
      },
    ],
    tags: ["video editing", "Claude Code", "open source", "free"],
  },

  "r-postiz-calendrier-de-contenu": {
    title: "Postiz: your content calendar, run by Claude",
    excerpt:
      "An open-source tool that plugs into Claude with an official connector. The AI prepares your posts as drafts, you review, then you schedule.",
    body: [
      "You connect Postiz from Claude's connectors, then link your accounts: Instagram, TikTok, YouTube, LinkedIn and many more. After that, you ask for your week in one sentence.",
      "First give Claude three of your older posts, so it starts from the way you write. And keep the review step: an AI can make up a figure, and your name is on it.",
    ],
    imageAlt: "A small robot in front of a publishing calendar",
    links: [
      {
        label: "Postiz for Claude",
        url: "https://postiz.com/claude",
        note: "Open source. Check the price of the hosted version before you commit.",
      },
    ],
    prompts: [
      {
        title: "Prepare the week",
        text: "With Postiz, prepare my calendar for next week: [number] posts about [topics], for [networks]. Save everything as a draft. Don't schedule or publish anything. Give me a table: day, time, network, text.",
      },
      {
        title: "Once reviewed",
        text: "Schedule only the posts I have just approved: [list].",
      },
    ],
    notice: {
      title: "Stay in control",
      text: "Keep Claude in draft mode, read every post, and only connect the accounts you need.",
    },
    tags: ["social media", "Claude connector", "open source"],
  },

  "r-claude-code-ordinateur-ferme": {
    title: "Claude Code works while your computer is off",
    excerpt:
      "Cloud sessions: you start a task, close the lid, and review the result later. With the command and the shape of a good task.",
    body: [
      "Usually, when you close the lid, the agent stops. With a cloud session, your project is copied to an Anthropic machine and the work carries on there. You follow it from your browser or your phone.",
      "You can also schedule a task, every night or every Monday (research preview). A good task has three parts: one goal, how to check it, and when to stop.",
    ],
    imageAlt: "At night, a small robot works while the computer is closed",
    links: [
      {
        label: "Claude Code on the web",
        url: "https://code.claude.com/docs/en/claude-code-on-the-web",
        note: "The official documentation.",
      },
      {
        label: "Scheduled tasks",
        url: "https://code.claude.com/docs/en/routines",
        note: "Research preview: it may change.",
      },
    ],
    prompts: [
      {
        title: "Start a task from the terminal",
        text: "claude --cloud \"Fix the bug [describe it]. Run the tests. Open a pull request and explain what you changed.\"",
      },
    ],
    notice: {
      title: "What you need",
      text: "A paid Claude plan and a project on GitHub. The work counts toward your plan's limits. Read the pull request before you merge it.",
    },
    tags: ["Claude Code", "cloud", "automation"],
  },

  "r-cartes-animees-avec-claude": {
    title: "Animated maps with Claude",
    excerpt:
      "A public-domain base map, a style, a route and three labels: the prompt to tell a story on a map, as a video.",
    body: [
      "A good animated map doesn't show a place, it shows a movement. You need four things: a real base map, a style with a single strong colour, a line the camera follows, and very short labels.",
      "The base matters most. Natural Earth gives away maps of the whole world, in the public domain. Ask Claude to use them rather than draw borders from memory.",
    ],
    imageAlt: "An old-style map with an animated route",
    links: [
      {
        label: "Natural Earth",
        url: "https://www.naturalearthdata.com",
        note: "Free base maps, public domain.",
      },
    ],
    prompts: [
      {
        title: "The prompt",
        text: "Make an animated map in code (SVG), 10 seconds long, in 9:16.\n1. Base map: the Natural Earth data for [region]. Don't draw borders from memory.\n2. Style: old paper, faded colours, one strong colour for [country].\n3. Route: a line goes from [place A] to [place B], and the camera follows it.\n4. Labels: [date], [name], [figure]. No sentences.\nShow me one frame per second before you make the video.",
      },
    ],
    notice: {
      title: "Before you publish",
      text: "Compare the borders with a real map, and check the date and the figure in two sources.",
    },
    tags: ["motion design", "map", "prompt", "free"],
  },

  "r-3-repos-pour-animer-tes-videos": {
    title: "3 free repos to animate your videos with Claude",
    excerpt:
      "Bang Motion for openers, Papercraft for paper sets, Stick Scene for characters. Three open repositories and their install commands.",
    body: [
      "Each one handles a different part of your video. Bang Motion makes moving titles, promos and product demos, with a camera that travels through a single set. Papercraft builds a paper world that unfolds. Stick Scene animates a little stick figure.",
      "Don't install all three at once. Start with the one your videos need most.",
    ],
    imageAlt: "Three free repository blocks and a small animator robot",
    links: [
      {
        label: "Bang Motion",
        url: "https://github.com/bangtutorial/bang-motion",
        note: "Openers. MIT licence.",
      },
      {
        label: "Papercraft",
        url: "https://github.com/xikhar/papercraft",
        note: "Paper sets. MIT licence.",
      },
      {
        label: "Stick Scene",
        url: "https://github.com/nilbuild/stick-scene",
        note: "The stick figure. MIT licence.",
      },
    ],
    prompts: [
      {
        title: "Bang Motion, in Claude Code",
        text: "/plugin marketplace add bangtutorial/bang-motion\n/plugin install bang-motion@bang-motion",
      },
      {
        title: "Papercraft and Stick Scene, in the terminal",
        text: "npx skills add xikhar/papercraft\nnpx skills add nilbuild/stick-scene",
      },
    ],
    tags: ["motion design", "open source", "free"],
  },

  "r-ai-fluency-formation-anthropic": {
    title: "AI Fluency, Anthropic's free AI course",
    excerpt:
      "14 lessons, about 4 hours, free. Not a list of prompts to copy, but four habits that work with every AI.",
    body: [
      "The course really starts from zero. It teaches you to delegate (choose what you hand to the AI), to describe (state clearly the result you expect), to discern (spot what is wrong or made up) and to stay responsible for what you publish.",
      "It ends with a quiz and a completion badge. It isn't a diploma, but you can share it. A good pace: one lesson a day, applied to your work the same day.",
    ],
    imageAlt: "A small teacher robot in front of a class board",
    links: [
      {
        label: "AI Fluency",
        url: "https://www.anthropic.com/ai-fluency",
        note: "Free. Completion badge at the end.",
      },
    ],
    prompts: [
      {
        title: "The 4 habits, in one prompt",
        text: "Before we start, help me: 1) delegate: what do I give you, what do I keep? 2) describe: what are you missing to do this well? 3) discern: what could be wrong in your answer? 4) stay responsible: what should I check myself before using it? The task: [your task].",
      },
    ],
    tags: ["course", "beginner", "free"],
  },

  "r-reels-d-essai-instagram": {
    title: "Instagram trial reels",
    excerpt:
      "Show your reel to strangers before your followers, then ask Claude why one version wins. With both prompts for the test.",
    body: [
      "A trial reel goes first to people who don't follow you, and doesn't appear on your profile grid. After 24 hours you look at the first numbers, then decide whether to share it with your followers.",
      "The right way to test: the same video, three different openings, and nothing else changed. Otherwise you won't know what made the difference.",
    ],
    imageAlt: "A phone shows a reel being tested on strangers",
    links: [
      {
        label: "Instagram's explanation",
        url: "https://creators.instagram.com/blog/instagram-trial-reels",
        note: "The official page.",
      },
    ],
    prompts: [
      {
        title: "Prepare the test",
        text: "Here is the text of my reel: [text]. Write three different openings for the same video: a question, a figure, the result first. Don't change anything else.",
      },
      {
        title: "After 24 hours",
        text: "Here are the numbers for the three versions: [numbers]. What does the winner have that the other two don't? Also tell me if the gap is too small to draw a conclusion.",
      },
    ],
    notice: {
      title: "Can't see the option?",
      text: "It isn't open to every account: you need a public account and a minimum number of followers, which can change.",
    },
    tags: ["Instagram", "reels", "prompt", "free"],
  },

  "r-papercraft": {
    title: "Papercraft: a paper world from one sentence",
    excerpt:
      "A free skill that teaches Claude the folds, hinges and shadows of a pop-up book. You describe the scene, it unfolds in 3D.",
    body: [
      "A skill is a set of instructions Claude reads before working. This one teaches it paper: houses rise, trees unfold, and the edge of the picture is blurred like a photo of a scale model.",
      "You can export the scene in 16:9 or 9:16. Ask for three still frames first: you'll see right away whether you like the set, before starting the render.",
    ],
    imageAlt: "A pop-up book open on a paper village",
    links: [
      {
        label: "Papercraft",
        url: "https://github.com/xikhar/papercraft",
        note: "Free, MIT licence.",
      },
    ],
    prompts: [
      {
        title: "Install",
        text: "npx skills add xikhar/papercraft",
      },
      {
        title: "The prompt",
        text: "With Papercraft, make an 8-second pop-up scene in vertical format: [your scene, for example a village in the snow]. The houses rise one after the other, the camera moves forward slowly. Show me three still frames first.",
      },
    ],
    notice: {
      title: "Good to know",
      text: "This is 3D. On a small graphics card, rendering is slow: start with a short scene.",
    },
    tags: ["motion design", "3D", "Claude skill", "free"],
  },

  "r-7-types-d-agents-ia": {
    title: "The 7 agents you can run in Claude",
    excerpt:
      "Router, chain, parallel, critic, autonomous, scheduled, orchestrator: what each one is for, with a prompt ready to copy.",
    body: [
      "Everyone tells you to build an agent, but there are several kinds, and they don't do the same job. Always take the simplest one that works: one more agent means more time, more cost and more mistakes.",
      "This list of seven is mine. It builds on Anthropic's article about the main ways to build an agent, plus scheduled tasks.",
    ],
    imageAlt: "Seven small robots, each with its own role",
    links: [
      {
        label: "Building effective agents",
        url: "https://www.anthropic.com/engineering/building-effective-agents",
        note: "Anthropic's article.",
      },
      {
        label: "Scheduled tasks",
        url: "https://code.claude.com/docs/en/routines",
        note: "For agent number 6.",
      },
    ],
    prompts: [
      {
        title: "1. The router",
        text: "Read this message and sort it: invoice, thank-you or breakdown. Give only the category.",
      },
      {
        title: "2. The chain",
        text: "Summarise this email, then write a reply, then translate it. Show each step.",
      },
      {
        title: "3. In parallel",
        text: "Start three sub-agents at the same time: [task 1], [task 2], [task 3]. Bring the results together.",
      },
      {
        title: "4. The critic",
        text: "Review this answer against these criteria: [criteria]. If it is weak, send it back with the list of corrections.",
      },
      {
        title: "5. The autonomous one",
        text: "Reach this goal: [goal]. Choose your own steps. Stop after [limit] and ask before any action that can't be undone.",
      },
      {
        title: "6. The scheduled one",
        text: "Every morning at 7, [task]. Send me only what has changed.",
      },
      {
        title: "7. The orchestrator",
        text: "Break this project down, hand the pieces to sub-agents, then check and assemble.",
      },
    ],
    tags: ["AI agents", "Claude", "prompts", "free"],
  },

  "r-stick-scene": {
    title: "Stick Scene: a stick figure that explains your product",
    excerpt:
      "A free skill for Claude. You describe a scene in one line, and a little stick figure plays it on your site.",
    body: [
      "Claude reads your project and suggests two or three ideas. You pick one, it draws it frame by frame, then checks that nothing overlaps and nothing is cut off.",
      "The animation lives in the page, with no library to add. It can start when it comes into view, on click, on hover, or loop. Start with your home page.",
    ],
    imageAlt: "A stick figure plays a scene on a web page",
    links: [
      {
        label: "Stick Scene",
        url: "https://github.com/nilbuild/stick-scene",
        note: "Free, MIT licence.",
      },
    ],
    prompts: [
      {
        title: "Install, in your site's folder",
        text: "npx skills add nilbuild/stick-scene",
      },
      {
        title: "The prompt",
        text: "/stick-scene a stick figure brings a parcel and puts it down in front of the house",
      },
    ],
    tags: ["animation", "website", "Claude skill", "free"],
  },

  "r-bruitages-gratuits": {
    title: "3 free sound-effect sources for your videos",
    excerpt:
      "Mixkit, Freesound and Mirli: sounds to download or generate, with the licence to check and the rule to give Claude.",
    body: [
      "Claude animates well, but it can't hear the sounds it places. So give it real sound effects, kept in a folder with clear names.",
      "On Mixkit, clicks, impacts and transitions can be used in your videos without crediting anyone. On Freesound, filter by the Creative Commons 0 licence. With Mirli, you describe a sound and your computer makes it.",
    ],
    imageAlt: "A small robot with headphones and sound waves",
    links: [
      {
        label: "Mixkit",
        url: "https://mixkit.co/free-sound-effects/",
        note: "Free, no credit required in your videos.",
      },
      {
        label: "Freesound",
        url: "https://freesound.org",
        note: "Choose the Creative Commons 0 licence.",
      },
      {
        label: "Mirli",
        url: "https://github.com/mirli-ai/soundbox",
        note: "MIT licence. Slow without a graphics card. Check the licence of the model you pick.",
      },
    ],
    prompts: [
      {
        title: "The rule to give Claude",
        text: "Here is my sound folder: [folder]. Use only these files. Add a sound only when something moves on screen. Line up the peak of the sound with the exact frame of the impact. The voice stays in front: effects lower, music lower still. Give me the list: second, sound, reason.",
      },
    ],
    tags: ["sound", "video editing", "free"],
  },

  "r-pourquoi-ta-video-a-perce": {
    title: "Why this video took off and the others didn't",
    excerpt:
      "The prompt that compares your best video with five others on the same topic, and demands proof for every answer.",
    body: [
      "Take your best video and five others on the same topic. For each one, collect the text, the length and the retention curve. The same topic matters: otherwise you're comparing things that have nothing in common.",
      "The right question isn't \"what does it do well?\" but \"what is it the only one to do?\". And keep in mind that a single video taking off can also be luck.",
    ],
    imageAlt: "One video rises above the others while a small robot studies it",
    links: [
      {
        label: "Claude",
        url: "https://claude.ai",
        note: "The prompt also works with ChatGPT or Gemini.",
      },
    ],
    prompts: [
      {
        title: "Compare",
        text: "Here are six videos on the same topic. The first one did much better. What is it the only one to do? Don't tell me what it does well: only what the other five don't do. For each point, quote the exact sentence and the exact second. If you have no proof, remove the point.",
      },
      {
        title: "Test",
        text: "Write three new scripts on the same topic that reuse only this detail: [detail].",
      },
    ],
    tags: ["content creation", "analysis", "prompt", "free"],
  },

  "r-nouveautes-claude-decembre-2026": {
    title: "Everything Claude got in December 2026",
    excerpt:
      "Six new features in one week, in order, and a prompt to find the one that would really save you time.",
    body: [
      "On the 17th: Claude Conjectures, research leads in biology. On the 18th: sending files to your connected apps, and saved logins for browser tasks (beta).",
      "On the 21st: Claude Opus 5.6 and Claude Sonnet 5.6, then 3D objects (beta). On the 22nd: projects that message each other (beta, depending on your plan).",
      "This list was taken on 23 December 2026. For what came next, check the official pages linked here.",
    ],
    imageAlt: "A small robot opens December's presents",
    links: [
      {
        label: "Anthropic's announcements",
        url: "https://www.anthropic.com/news",
        note: "The official page.",
      },
      {
        label: "Claude's changelog",
        url: "https://claude.com/changelog",
        note: "Every change, date by date.",
      },
    ],
    prompts: [
      {
        title: "The prompt",
        text: "Here are my tasks for the week: [list]. Here are six new Claude features: [paste the list]. Which one would save me the most time? Only one, and say why. If none helps, say so.",
      },
    ],
    tags: ["Claude", "news"],
  },

  "r-tableau-blanc-et-tableur-claude": {
    title: "A whiteboard and a spreadsheet inside Claude",
    excerpt:
      "Claude Whiteboards to sort ideas, Claude Sheets to put numbers on them. Two prompts to go from a pile of notes to a budget.",
    body: [
      "Instead of a wall of text, Claude places notes, arrows and blocks on a large canvas, and you move them with the mouse. On the other side, the spreadsheet builds the columns, formulas and menus. You change a figure, the total follows.",
      "Both have been in beta since November 2026, and access depends on your plan. The spreadsheet exports to Excel.",
    ],
    imageAlt: "A small robot between a whiteboard and a spreadsheet",
    links: [
      {
        label: "Claude",
        url: "https://claude.ai",
        note: "In beta, depending on your plan.",
      },
    ],
    prompts: [
      {
        title: "1. Sort the ideas",
        text: "Open a whiteboard. Put each of these ideas on a note: [ideas]. Group the ones that belong together and give each group a name.",
      },
      {
        title: "2. Add the numbers",
        text: "Make a budget spreadsheet from these groups: one row per expense, a total with a real formula, and a menu for the status (to do, paid).",
      },
    ],
    notice: {
      title: "Stay in control",
      text: "Click on each total and check the formula before you rely on it.",
    },
    tags: ["Claude", "organisation", "prompt"],
  },

  "r-sellbird": {
    title: "Sellbird: a free, open-source AI sales rep",
    excerpt:
      "It finds companies, checks addresses, writes a different message for each one, then waits for your approval before sending.",
    body: [
      "Sellbird runs on your own computer, with the Claude or ChatGPT plan you already have. You describe your ideal client, it looks for matching companies and the person to contact.",
      "By default nothing goes out without you: you open the list, correct, approve or refuse. Plan for a mailbox to send from and an address checker.",
    ],
    imageAlt: "A sales bird prepares outreach emails",
    links: [
      {
        label: "Sellbird",
        url: "https://github.com/ethanplusai/sellbird",
        note: "Free, AGPL-3.0 licence.",
      },
    ],
    prompts: [
      {
        title: "Install",
        text: "git clone https://github.com/ethanplusai/sellbird.git\ncd sellbird\nclaude",
      },
      {
        title: "Then, in Claude",
        text: "set up Sellbird for me",
      },
    ],
    notice: {
      title: "The law and common sense",
      text: "In France, a sales email to a professional must relate to their job, say who you are and make it easy to refuse. Check the rules in your country before sending. Keep approval switched on, and start with ten messages, not a thousand.",
    },
    tags: ["outreach", "email", "open source", "free"],
  },

  "r-plan-avant-claude-code": {
    title: "Make your plan before opening Claude Code",
    excerpt:
      "One page is enough: the goal, the features, the journey, the screens. The prompt that asks you the right questions before the first line of code.",
    body: [
      "\"Make me a booking app\" leaves the AI to guess everything else. Who books? How do you cancel? What if two clients pick the same time? A plan answers these questions before any code.",
      "Manyfast writes this plan with you and connects to Claude Code. It has a free version. The method also works with a plain text file.",
    ],
    imageAlt: "A small robot draws the plan of an app",
    links: [
      {
        label: "Manyfast",
        url: "https://manyfast.io",
        note: "Free version available.",
      },
    ],
    prompts: [
      {
        title: "The plan",
        text: "Don't code yet. I want to create [your idea]. Ask me ten questions about my project, one at a time. Then write a one-page plan: the goal, the features, the journey, the screens. Add what we are leaving out of the first version.",
      },
      {
        title: "Once the plan is corrected",
        text: "Build only the first feature in the plan. Stop when it works and show me how to test it.",
      },
    ],
    tags: ["Claude Code", "app", "prompt", "free"],
  },

  "r-lead-finder": {
    title: "Lead Finder: find people already looking for what you sell",
    excerpt:
      "A free skill that reads public posts on Instagram, TikTok, Facebook and YouTube, and gives you the exact sentence and link for each person with a problem you solve.",
    body: [
      "You give it your site's address. Claude works out who you sell to, then looks in your browser for people describing their problem in their own words. For each one, it prepares a message based on what the person said.",
      "The skill sends nothing: you do the clicking. Reddit is not included.",
    ],
    imageAlt: "A small robot spots public customer requests",
    links: [
      {
        label: "Lead Finder",
        url: "https://github.com/maverickmaltin/lead-finder",
        note: "Free. Needs Claude's Code tab (paid plan) and a browser Claude can use.",
      },
    ],
    prompts: [
      {
        title: "Install",
        text: "git clone https://github.com/maverickmaltin/lead-finder ~/.claude/skills/lead-finder",
      },
      {
        title: "Run",
        text: "/lead-finder your-site.com",
      },
    ],
    notice: {
      title: "Be decent",
      text: "Reply where the person asked, help before you sell, and read the group's rules.",
    },
    tags: ["outreach", "Claude skill", "free"],
  },

  "r-4-skills-claude-surprenantes": {
    title: "4 Claude skills that look forbidden",
    excerpt:
      "Read a contract, turn a film into 3D, take a video apart, find clients: four legal, free skills, and the prompt to check them before installing.",
    body: [
      "The first spots risky clauses in a contract and explains them simply. The second turns a video into 3D for red-cyan glasses. The third gives you the recipe of an edit. The fourth finds people looking for what you sell.",
      "Before installing any skill, first ask Claude to read it without running it. The prompt is just below.",
    ],
    imageAlt: "Four surprising Claude skill cards",
    links: [
      {
        label: "contract-review",
        url: "https://github.com/anthropics/knowledge-work-plugins",
        note: "In Anthropic's plugins. Apache 2.0 licence.",
      },
      {
        label: "Make it 3D",
        url: "https://github.com/thesarthakkumar/make-it-3d",
        note: "MIT licence.",
      },
      {
        label: "Reverse Video",
        url: "https://github.com/kelano86/reverse-video",
        note: "MIT licence.",
      },
      {
        label: "Lead Finder",
        url: "https://github.com/maverickmaltin/lead-finder",
        note: "Free.",
      },
    ],
    prompts: [
      {
        title: "Before installing a skill",
        text: "Read this skill without running it: [link]. Tell me in plain words what it does, which files it reads, what it sends over the internet, and what looks risky to you.",
      },
    ],
    notice: {
      title: "Two limits",
      text: "An AI reading a contract doesn't replace a lawyer. And a video's recipe isn't permission to copy it.",
    },
    tags: ["Claude skills", "open source", "free"],
  },

  "r-campagne-influence-avec-claude": {
    title: "An influencer campaign from a website",
    excerpt:
      "Jaice, Upfluence's assistant, prepares a campaign from a web address. Here is the same method with Claude, for brands and for creators.",
    body: [
      "Jaice reads the brand's site, fills in its profile, suggests a goal, then writes the brief, the emails and the follow-ups. It's a tool for companies, and its price is on request.",
      "You can copy the method: one goal, a one-page brief, three emails. And if you're a creator, flip the idea. Whoever arrives with a plan goes ahead of whoever arrives with a rate card.",
    ],
    imageAlt: "A website turns into a campaign with creators",
    links: [
      {
        label: "Upfluence",
        url: "https://www.upfluence.com",
        note: "The tool that includes Jaice. Price on request.",
      },
    ],
    prompts: [
      {
        title: "If you are a brand",
        text: "Read this site: [address]. Write the brand's profile: product, customers, tone. The goal: [one goal only]. Write a one-page brief for a creator, then three emails: first contact, a follow-up, and a last polite follow-up.",
      },
      {
        title: "If you are a creator",
        text: "Here is the brand I want to work with: [address]. Prepare one page: the video idea, why it suits their customers, what I deliver and when. No rates on the first page.",
      },
    ],
    notice: {
      title: "Before you send",
      text: "Check every sentence about the brand: the AI can get a product or a price wrong.",
    },
    tags: ["influencer marketing", "brands", "prompt"],
  },

  "r-make-it-3d": {
    title: "Make it 3D: turn your video into 3D",
    excerpt:
      "A free Claude Code plugin that adds depth to a flat video, for red-cyan glasses, a 3D TV or a VR headset.",
    body: [
      "The plugin looks at each frame and works out what is near and what is far. It then makes two views, one for each eye, and your brain does the rest.",
      "Everything runs on your computer. You need ffmpeg and Python 3.9 or later. Without a graphics card it works, but slowly: try ten seconds first.",
    ],
    imageAlt: "A small robot with 3D glasses watches a video in relief",
    links: [
      {
        label: "Make it 3D",
        url: "https://github.com/thesarthakkumar/make-it-3d",
        note: "Free, MIT licence. Windows, macOS and Linux.",
      },
    ],
    prompts: [
      {
        title: "Install in Claude Code",
        text: "/plugin marketplace add thesarthakkumar/make-it-3d\n/plugin install make-it-3d@make-it-3d",
      },
      {
        title: "The prompt",
        text: "Render this video in 3D, for red-cyan glasses: [file]. Do a ten-second test first.",
      },
    ],
    notice: {
      title: "Which videos to use",
      text: "Your own: a wedding, a match, a trip. Not someone else's film.",
    },
    tags: ["video", "3D", "Claude Code", "free"],
  },

  "r-claude-et-l-hypothese-de-riemann": {
    title: "Claude and the Riemann hypothesis: what is proven",
    excerpt:
      "A problem open since 1859, a million-dollar prize, and plenty of exaggerated headlines. What is established, what isn't, and the prompt to demand proof.",
    body: [
      "What is established, according to Anthropic's August 2026 page: the share of zeros on the famous line goes from at least 41.6% to at least 67.2%, with a computer-checked proof. The model is a research version, not the one you use. And it is not the solution to the problem.",
      "What isn't, as of 23 December 2026: a full proof was announced in November, but other mathematicians have not validated it.",
      "The lesson applies to every AI answer: however brilliant, ask for the proof.",
    ],
    imageAlt: "A small robot facing a board of mathematics",
    links: [
      {
        label: "Anthropic's page",
        url: "https://www.anthropic.com/research/riemann-zeta",
        note: "August 2026.",
      },
    ],
    prompts: [
      {
        title: "The prompt to keep",
        text: "Give your answer, then the proof. Separate what is verified, what is likely and what you are assuming. Tell me how I can check it myself.",
      },
    ],
    tags: ["Claude", "mathematics", "news"],
  },

  "r-riverside-et-claude": {
    title: "Riverside: edit your podcast by talking to Claude",
    excerpt:
      "A recording studio in the browser, linked to Claude by an official connector. You ask for cuts, captions and clips in plain language.",
    body: [
      "You record in Riverside, alone or with a remote guest. In Claude, you open the connectors and add Riverside. Then you describe the edit instead of doing it by hand.",
      "There is one limit to know: Claude reads the transcript, it doesn't watch the picture. So watch the whole final version before publishing.",
    ],
    imageAlt: "A small robot edits a podcast at the microphone",
    links: [
      {
        label: "The Riverside connector",
        url: "https://claude.com/connectors/riverside",
        note: "Add it from Claude.",
      },
      {
        label: "Riverside for Claude",
        url: "https://riverside.com/mcp",
        note: "Limits depend on your Riverside plan.",
      },
    ],
    prompts: [
      {
        title: "The edit",
        text: "In my latest Riverside recording, remove the introduction and keep the story of the first client. Clean up the sound and add captions. Before each cut, show me the sentence before and the sentence after.",
      },
      {
        title: "The clips",
        text: "Find the three best moments under 60 seconds. For each one: the first sentence and why people would stay.",
      },
    ],
    tags: ["podcast", "video editing", "Claude connector"],
  },

  "r-fotor-agent": {
    title: "Fotor Agent: an AI video you can still edit",
    excerpt:
      "It writes the video in code instead of making up pixels. Every title, shape and logo stays on its own layer.",
    body: [
      "With a regular video AI, changing one word means redoing everything. Here, you click the title, change it, and the rest stays put. It's useful for a launch, an ad or figures to present.",
      "For a realistic face or landscape, use a regular video AI instead.",
    ],
    imageAlt: "A video split into layers you can move",
    links: [
      {
        label: "Fotor Agent",
        url: "https://www.fotor.com/agent",
        note: "Runs on credits: check the price before a long video.",
      },
    ],
    prompts: [
      {
        title: "The prompt",
        text: "Make a ten-second video for [product], in 9:16. Three scenes: the problem, the product, the result. Keep every title, every shape and the logo on a separate layer. My colours: [colours].",
      },
      {
        title: "The correction",
        text: "Change only the title of scene 2: \"[new text]\". Don't touch anything else.",
      },
    ],
    tags: ["animated video", "motion design", "advertising"],
  },

  "r-singularite-ia-expliquee": {
    title: "The AI singularity, explained simply",
    excerpt:
      "What the word means, who believes in it, who doesn't, and a prompt to keep a cool head in front of an AI announcement.",
    body: [
      "The word comes from physics: at the centre of a black hole, our laws can no longer predict what happens. For AI, the idea is the same. One machine improves the next, which improves the next, until it goes too fast for us.",
      "In 2026, opinions clash. Sam Altman (OpenAI) says we are already there. Demis Hassabis (Google DeepMind) speaks of the foothills. Jensen Huang (Nvidia) doesn't believe in it.",
      "There is no measure to settle it, and the people speaking also sell AI. So keep the habit below.",
    ],
    imageAlt: "A small robot at the edge of a black hole",
    links: [
      {
        label: "Claude",
        url: "https://claude.ai",
        note: "The prompt also works with ChatGPT or Gemini.",
      },
    ],
    prompts: [
      {
        title: "Keep a cool head",
        text: "I'm being told this about AI: \"[sentence]\". Tell me: who is speaking, what that person sells, what is measured, what is an opinion, and what it changes for me this week.",
      },
    ],
    tags: ["understanding AI", "news", "prompt"],
  },

  "r-trouver-tes-propres-accroches": {
    title: "Find your own hooks",
    excerpt:
      "Giving Claude a hundred viral hooks teaches it everyone's template. A three-step method that starts from the way you speak.",
    body: [
      "Everyone gives AI the same examples, so everyone gets the same text. Give it what others don't have instead: your voice messages, your replies to clients, your mistakes.",
      "First, record yourself for three minutes, as if talking to a friend, and keep the raw text. Then use the prompt below. Finally, read it aloud: whatever you wouldn't say, cut it.",
    ],
    imageAlt: "A small robot throws away ready-made hooks",
    links: [
      {
        label: "Claude",
        url: "https://claude.ai",
        note: "The prompt also works with ChatGPT or Gemini.",
      },
    ],
    prompts: [
      {
        title: "The prompt",
        text: "Here is my raw text: [text]. Find the most surprising sentence and put it at the start, exactly as it is. Then cut. Add nothing and rephrase nothing.",
      },
    ],
    tags: ["content creation", "writing", "prompt", "free"],
  },

  "r-obsidian-memoire-pour-tes-ia": {
    title: "Obsidian: one memory for all your AIs",
    excerpt:
      "A free note-taking app with official connectors for AI agents. Claude and ChatGPT read the same folder, and you explain your project only once.",
    body: [
      "In Obsidian, your notes are plain files kept on your computer, in a folder called a vault. Start with three notes: who you are, your projects, and how you work.",
      "Then, in Claude, look for Obsidian in the plugins and add it. Do the same in ChatGPT, with the same folder. A decision made with one in the morning is there for the other in the evening.",
      "The agent can also write: create notes, link them together, build tables and visual maps.",
    ],
    imageAlt: "Three robots connected to the same Obsidian memory",
    links: [
      {
        label: "Obsidian",
        url: "https://obsidian.md",
        note: "The note-taking app, free.",
      },
      {
        label: "The official connectors",
        url: "https://obsidian.md/help/connectors",
        note: "Instructions for each AI.",
      },
      {
        label: "Obsidian skills",
        url: "https://github.com/obsidianmd/obsidian-skills",
        note: "The official GitHub repository.",
      },
    ],
    prompts: [
      {
        title: "The habit to give your agent",
        text: "Before you answer, read my notes in the vault: who I am, my projects, how I work. If we make a decision, write it in a dated note and link it to the project.",
      },
    ],
    notice: {
      title: "No passwords in your notes",
      text: "What your agent reads goes through its model. Keep passwords and sensitive data somewhere else.",
    },
    tags: ["memory", "Claude", "ChatGPT", "free"],
  },

  "r-sitemap-concurrent-plan-de-contenu": {
    title: "Your competitor's content plan is public",
    excerpt:
      "Many sites publish the list of their pages in a sitemap.xml file. Three prompts to turn it into your own content plan with Claude.",
    body: [
      "The sitemap is written for Google, but anyone can read it. Type the site's address followed by /sitemap.xml, copy the whole page and paste it into Claude.",
      "Nothing shows up? Try /robots.txt and look for the \"Sitemap:\" line. If the page is a list of other sitemaps, open the one for articles, often named \"post\" or \"blog\".",
      "The point isn't to copy their pages, but to see the topics they missed.",
    ],
    imageAlt: "A small robot reads a competitor's sitemap with a magnifying glass",
    links: [
      {
        label: "Claude",
        url: "https://claude.ai",
        note: "The prompts also work with ChatGPT or Gemini.",
      },
    ],
    prompts: [
      {
        title: "1. Sort the competitor's site",
        text: "Here is a competitor's sitemap. Sort all the pages by theme, with the number of pages and three examples per theme. Rank the themes from largest to smallest. Then give me the topics that matter to their customers and that they haven't covered. Rely only on the addresses and tell me when you aren't sure.\n\n[paste the sitemap here]",
      },
      {
        title: "2. Compare it with yours",
        text: "Now here is my own sitemap. Compare the two: the themes we both have, the ones they have and I don't, the ones I have and they don't.",
      },
      {
        title: "3. Build the calendar",
        text: "Make me a four-week calendar: one topic per week, with a title and an angle that comes from my experience. Don't reuse any sentence from their pages.",
      },
    ],
    tags: ["content creation", "competition", "prompts", "free"],
  },

  "r-reels-animes-en-code": {
    title: "Animated reels coded by Claude, no video credits",
    excerpt:
      "HyperFrames and Remotion render the video on your computer from the code Claude writes. Changing a sentence doesn't cost another try.",
    body: [
      "A video generator charges for every try. Here, each word and each movement is a line of code: you change the line, run the render again, and the rest stays put.",
      "HyperFrames is free and open source. Remotion is free for individuals and small teams. Either way you need Claude Code, which means a paid plan.",
      "Always ask for a contact sheet before the full render. That's where you spot text that is too small.",
    ],
    imageAlt: "A small robot writes animated reels in code",
    links: [
      {
        label: "HyperFrames",
        url: "https://github.com/heygen-com/hyperframes",
        note: "Free and open source.",
      },
      {
        label: "Remotion",
        url: "https://www.remotion.dev",
        note: "Free for individuals and small teams.",
      },
    ],
    prompts: [
      {
        title: "1. Install HyperFrames",
        text: "npx skills add heygen-com/hyperframes",
      },
      {
        title: "2. Ask for the reel",
        text: "Use HyperFrames. Create a 20-second vertical reel, 1080 × 1920, on this topic: [your topic]. One idea per screen, large text, readable on a phone. Before rendering the video, show me a contact sheet with one frame every two seconds.",
      },
      {
        title: "3. Correct",
        text: "On the contact sheet, the title in frame 5 is too small. Make it bigger, change nothing else, then redo the sheet.",
      },
      {
        title: "4. Reuse",
        text: "Keep this project as a template. Replace only the text with this: [new text].",
      },
    ],
    tags: ["motion design", "reels", "Claude Code"],
  },

  "r-7-skills-3d-interactive": {
    title: "7 skills to create interactive 3D with Claude",
    excerpt:
      "Describe a machine in one sentence, and spin it with your mouse in the browser. Two free repositories, no Blender.",
    body: [
      "Machine builds a simulation you can open and take apart. Open 3D Skills adds six more: Exploded View separates an object piece by piece, Three JS Scene creates sets, Scroll Film moves a scene forward as you scroll, and Cursor Rig, Render Reel and Site Check complete the set.",
      "Start with one simple object. And before publishing, ask Claude where every displayed figure comes from: it can make them up.",
    ],
    imageAlt: "A small robot spins a 3D object",
    links: [
      {
        label: "Machine",
        url: "https://github.com/AirsupHQ/machine-skill",
        note: "Free, MIT licence.",
      },
      {
        label: "Open 3D Skills",
        url: "https://github.com/Moh4696/open-3d-skills",
        note: "Free, MIT licence.",
      },
    ],
    prompts: [
      {
        title: "Install",
        text: "npx skills add AirsupHQ/machine-skill\nnpx skills add Moh4696/open-3d-skills",
      },
      {
        title: "To start",
        text: "/machine Build [your object] in interactive 3D. I want to be able to turn it, open it and see each part with its name. Explain in one simple sentence what each part is for.",
      },
      {
        title: "Before publishing",
        text: "List every figure shown on the page. For each one, say where it comes from. Remove the ones you can't justify.",
      },
    ],
    tags: ["3D", "website", "Claude skills", "free"],
  },

  "r-5-certifications-ia": {
    title: "5 AI certifications, from easiest to hardest",
    excerpt:
      "Google, Amazon and Microsoft: the price, format and audience of each exam. Plus Anthropic's free courses, with a certificate of completion.",
    body: [
      "1. Generative AI Leader, from Google Cloud: 90 minutes, $99, no technical background required.",
      "2. AWS Certified AI Practitioner: 65 questions, $100.",
      "3. Azure AI Fundamentals, from Microsoft: exam AI-901 (AI-900 was retired on 30 June 2026).",
      "4. Microsoft, exam AI-103: this one involves code. You build agents in Python.",
      "5. AWS Generative AI Developer, Professional: 180 minutes, $300, two years of experience recommended.",
      "Don't take them all. Choose one, based on the job you want, prepare with the official courses, and pay for the exam only when you're ready.",
    ],
    imageAlt: "A staircase of five certifications, from easiest to hardest",
    links: [
      {
        label: "Generative AI Leader",
        url: "https://cloud.google.com/learn/certification/generative-ai-leader",
        note: "Google Cloud. $99.",
      },
      {
        label: "AWS AI Practitioner",
        url: "https://aws.amazon.com/certification/certified-ai-practitioner/",
        note: "Amazon. $100.",
      },
      {
        label: "Microsoft credentials",
        url: "https://learn.microsoft.com/credentials/",
        note: "Search for AI-901 and AI-103.",
      },
      {
        label: "AWS Generative AI Developer",
        url: "https://aws.amazon.com/certification/certified-generative-ai-developer-professional/",
        note: "Amazon. $300.",
      },
      {
        label: "Anthropic's courses",
        url: "https://anthropic.skilljar.com",
        note: "Free, with a certificate of completion.",
      },
    ],
    notice: {
      title: "Check before you register",
      text: "Prices and formats were read on 22 December 2026 and may change. The order of difficulty is mine.",
    },
    tags: ["certification", "course", "career"],
  },

  "r-pyramide-du-prompt": {
    title: "The prompt pyramid: the template to copy",
    excerpt:
      "Four levels, one sentence each: the result, the context, the example, the limit. Better answers with less writing.",
    body: [
      "Most people pile up instructions and forget what matters: what the finished result looks like. \"Write a five-line email\" beats \"help me with an email\".",
      "When the answer is bad, don't start over. Find the missing level, add it, and keep the rest.",
      "The pyramid is a picture to help you remember. The advice behind it comes from Anthropic's guide.",
    ],
    imageAlt: "A four-level pyramid held by a small robot",
    links: [
      {
        label: "Anthropic's guide",
        url: "https://claude.com/blog/best-practices-for-prompt-engineering",
        note: "The official advice.",
      },
    ],
    prompts: [
      {
        title: "The template",
        text: "Result: write [what, how long, which format].\nContext: it's for [whom], because [why].\nExample: use the tone of this text: [paste a text you like].\nLimit: avoid [too long, too salesy, too much jargon].",
      },
      {
        title: "The example from the video",
        text: "Write a six-line post about my restaurant, for local families, in the tone of the text below, without any promotion.\n\n[text]",
      },
    ],
    tags: ["prompts", "beginner", "free"],
  },

  "r-4-skills-site-web-sans-look-ia": {
    title: "4 skills for a site that doesn't look AI-made",
    excerpt:
      "Purple gradient, the same font everywhere, cards inside cards: four free skills to escape it, and the prompts to create, critique and finish.",
    body: [
      "AI picks that style when you tell it nothing. Anthropic's Frontend Design asks it for a direction before the code. Taste Skill chooses the layout and checks the result in a browser.",
      "Impeccable fixes an existing site and ranks its flaws. Emil Kowalski's skills take care of the animations.",
      "Use only one creation skill at a time, otherwise they contradict each other. And give it your real photos: no skill replaces them.",
    ],
    imageAlt: "A small robot repaints a website without the purple",
    links: [
      {
        label: "Frontend Design",
        url: "https://github.com/anthropics/skills",
        note: "By Anthropic, in its skills repository.",
      },
      {
        label: "Taste Skill",
        url: "https://github.com/Leonxlnx/taste-skill",
        note: "Free, MIT licence.",
      },
      {
        label: "Impeccable",
        url: "https://github.com/pbakaus/impeccable",
        note: "Free, Apache 2.0 licence.",
      },
      {
        label: "Emil Kowalski's skills",
        url: "https://github.com/emilkowalski/skills",
        note: "Free, MIT licence.",
      },
    ],
    prompts: [
      {
        title: "Create",
        text: "Create the page for [my business]. Here are my real photos, my text and my prices. Don't make up any review, figure or photo.",
      },
      {
        title: "Critique",
        text: "Use Impeccable. Critique this page and rank the flaws from most to least serious. Don't fix anything before I agree.",
      },
      {
        title: "Finish",
        text: "Use Emil Kowalski's skills. Check every animation: speed, curve, purpose. Remove the ones that serve no purpose.",
      },
    ],
    tags: ["website", "design", "Claude skills", "free"],
  },

  "r-creator-os": {
    title: "Creator OS: a content team inside Claude",
    excerpt:
      "An open-source project for Claude Code: one post for ideas, one for production, one for quality control. And nothing is published without your approval.",
    body: [
      "The ideas post looks for what is rising in your field. Production writes the script, cuts the voice, animates and adds sound. At quality control, a second AI scores the video out of ten: according to the project, anything under eight goes back for correction.",
      "Start small: one brand, one idea, a single reel.",
    ],
    imageAlt: "Three small robots form a content team",
    links: [
      {
        label: "Creator OS",
        url: "https://github.com/CamiloRincon96/creator-os",
        note: "Free, MIT licence. Needs Claude Code, so a paid plan.",
      },
    ],
    prompts: [
      {
        title: "Install in Claude Code",
        text: "/plugin marketplace add CamiloRincon96/creator-os\n/plugin install creator-os@creator-os\n/creator-os:start",
      },
      {
        title: "To stay in control",
        text: "Don't publish anything and don't connect to any account without my written approval. Show me the script, then the video and its score, and wait for my answer.",
      },
    ],
    notice: {
      title: "A very young project",
      text: "Read the code before trusting it with an account. And check the link: several tools are called Creator OS.",
    },
    tags: ["content creation", "Claude Code", "open source"],
  },

  "r-reverse-video": {
    title: "Reverse Video: take a video's edit apart",
    excerpt:
      "Paste a link, and Claude measures the shots, captions, music and sound effects. You get a twelve-part sheet for your own videos.",
    body: [
      "The skill is free and everything runs on your computer. It measures shot length and words per minute, looks at the text and camera moves, then listens to the music and effects.",
      "Take three videos from the same creator, not just one: what comes back in all three is their style. The rest is down to that one video.",
    ],
    imageAlt: "A small robot takes a video apart piece by piece",
    links: [
      {
        label: "Reverse Video",
        url: "https://github.com/kelano86/reverse-video",
        note: "Free, MIT licence. About 10 minutes to install and 3 GB of space.",
      },
    ],
    prompts: [
      {
        title: "1. Take a video apart",
        text: "reverse [video link]",
      },
      {
        title: "2. Find the style",
        text: "Here are the sheets for three videos from the same creator. Keep only what comes back in all three: pace, captions, sounds, structure.",
      },
      {
        title: "3. Apply it to your topic",
        text: "Write an edit plan for my video about [topic], with this pace. Don't use any of their images or sentences.",
      },
    ],
    tags: ["video editing", "analysis", "Claude skill", "free"],
  },

  "r-tinyfish-trouver-des-clients": {
    title: "TinyFish: find clients with your AI",
    excerpt:
      "A connector for Claude and ChatGPT that searches the web and reads pages. Search and reading are free, no card needed.",
    body: [
      "Describe your ideal client with three things: a trade, a city, and a sign that they need you. For example, restaurants whose site doesn't show the menu.",
      "Always ask for the link that proves the problem, then open five rows at random to check: without proof, the AI can make things up. Ten precise messages beat a thousand copy-pasted emails.",
    ],
    imageAlt: "A small robot fishes for clients on the web",
    links: [
      {
        label: "TinyFish",
        url: "https://www.tinyfish.ai",
        note: "Free search and reading. The agent that clicks for you is paid. Read on 22 December 2026.",
      },
    ],
    prompts: [
      {
        title: "1. Search",
        text: "With TinyFish, find 20 [trade] in [city] who have this problem: [sign visible on their site]. Make a table: name, site, problem, exact link to the page that proves it, professional contact published on their site. If you have no proof, leave the row out.",
      },
      {
        title: "2. Write",
        text: "Write a five-line message for [name]. Start with the problem seen on their page, offer a single solution, end with a simple question. Don't mention me before the last line.",
      },
    ],
    notice: {
      title: "Be decent",
      text: "Professional contacts only, no mass mailing, and respect a request to stop right away.",
    },
    tags: ["outreach", "connector", "free"],
  },

  "r-luma-visite-de-maison": {
    title: "Luma Skills: a video tour from photos",
    excerpt:
      "One photo per room, and the camera moves through the house without filming anything. Here is the skill, ready to paste into Luma.",
    body: [
      "Take one photo per room, straight and well lit, and put them in the order of a real visit: hallway, living room, kitchen, bedroom. In Luma, open the Skills menu, then Create, and paste the steps below.",
      "The most important rule is to change nothing in the house. A tour that adds a window misleads the buyer.",
    ],
    imageAlt: "Room photos become a video tour of a house",
    links: [
      {
        label: "Luma",
        url: "https://lumalabs.ai",
        note: "Plus plan at $30 a month, about 100 five-second clips. Read on 22 December 2026.",
      },
    ],
    prompts: [
      {
        title: "The skill to paste",
        text: "Name: House tour\nDescription: turns photos of a house into a calm tour, room by room.\n\n1. Take the photos in the order I give them.\n2. For each photo, make a five-second clip. The camera moves forward slowly, at eye level.\n3. Don't add, remove or move any furniture, door or window.\n4. Keep the light of the photo.\n5. Give me the clips in order, one per room.",
      },
    ],
    notice: {
      title: "Before you publish",
      text: "Compare each clip with its photo, and write \"Video created from photos\".",
    },
    tags: ["real estate", "AI video", "skill"],
  },

  "r-7-agents-pour-architecte": {
    title: "7 AI agents for an architecture firm",
    excerpt:
      "Seven instructions ready to paste into Claude: reception, proposal, meeting, regulations, materials, follow-up and showcase.",
    body: [
      "In Claude, create one project per agent, paste the instruction, then add your documents. Don't start all seven at once: begin with number 3, at your next meeting.",
      "One rule for all: the agent prepares, the architect reviews and signs. Not an architect? Keep the seven posts and change the trade.",
    ],
    imageAlt: "Seven small robots around an architect's model",
    links: [
      {
        label: "Claude",
        url: "https://claude.ai",
        note: "One project per agent, with its instruction and documents.",
      },
    ],
    prompts: [
      {
        title: "1. Reception",
        text: "Reply to a client request. Ask the missing questions about the site, the budget and the deadline. Don't give any price.",
      },
      {
        title: "2. The proposal",
        text: "From my past projects, prepare a draft fee proposal by phase. Say which project it is based on.",
      },
      {
        title: "3. The meeting",
        text: "Turn my notes into minutes: decisions, then a table of who does what by when. Flag anything unclear.",
      },
      {
        title: "4. The regulations",
        text: "Answer only from the project documents. Quote the document and the page. If you can't find it, say so.",
      },
      {
        title: "5. The materials",
        text: "Compare these data sheets in a single table. Leave blank anything that isn't written in the sheet.",
      },
      {
        title: "6. The follow-up",
        text: "Here are my exchanges. List the replies I'm waiting for, the date, and a short reminder for each.",
      },
      {
        title: "7. The showcase",
        text: "From this finished project, write a web page, a post and a portfolio text. Don't make anything up.",
      },
    ],
    notice: {
      title: "Before adding documents",
      text: "Check that your clients agree before putting their files into an AI.",
    },
    tags: ["AI agents", "architecture", "prompts"],
  },

  "r-livre-anime-avec-l-ia": {
    title: "An animated-book ad made with AI: the full guide",
    excerpt:
      "The 14-page guide, in French, with every prompt to copy: from the reference video to an MP4 ready to post, without After Effects or an editor.",
    body: [
      "Claude Code writes the video as a web page, the browser takes a picture of it thirty times a second, and ffmpeg puts it all together. The guide follows that order: study the reference, sum up the brand, write the script, generate the voice, build the book, add the sound, render.",
      "The most useful part is step zero: a rules file given to the AI from the start, which forbids the generic look. And the contact sheet, where it scores itself out of ten before rendering.",
      "Allow two to four hours for the first video, setup included, and under an hour after that.",
    ],
    imageAlt: "An open book with animated pages",
    links: [
      {
        label: "Download the guide (PDF)",
        url: "/gratuits/guide-livre-anime-ia.pdf",
        note: "Free, 14 pages, in French, no sign-up.",
      },
      {
        label: "Google AI Studio",
        url: "https://aistudio.google.com",
        note: "For the free voice-over key.",
      },
      {
        label: "Claude Code",
        url: "https://claude.com/product/claude-code",
        note: "Needs a Pro or Max plan.",
      },
    ],
    prompts: [
      {
        title: "The quality loop",
        text: "Make a contact sheet: one frame per key moment. Really look at it, then score from 1 to 10: hook in the first 2 seconds, readability on a phone, quality of movement, variety, brand fidelity, sound sync. List the 3 worst problems, fix them, redo the sheet. Repeat until everything is 8 or more. Only then show me the sheet.",
      },
    ],
    notice: {
      title: "Your API key",
      text: "Keep it in a file outside the project. Never paste it into a prompt or show it in a video.",
    },
    tags: ["motion design", "advertising", "Claude Code", "guide"],
  },

  "r-5-repos-github-pour-vendre-des-services": {
    title: "5 GitHub repos to sell AI services",
    excerpt:
      "Five free, open-source projects, and for each one the concrete service you can offer a company.",
    body: [
      "OpenHands puts coding agents to work and runs automations on a schedule. The service: maintaining a company's tools, with a weekly report.",
      "Screenshot to Code writes a site's code from a screenshot or a video. The service: rebuilding a small company's dated website.",
      "CrewAI sets up a team of agents, each with a role. The service: automating outreach or reports, with a monthly follow-up.",
      "PPTAgent turns a document into an editable PowerPoint. The service: presentations for firms and consultants.",
      "Open-AI-UGC generates a vertical video ad from a script and product images. The service: ads for brands, without a shoot.",
    ],
    imageAlt: "A briefcase with a star, for services to sell",
    links: [
      {
        label: "OpenHands",
        url: "https://github.com/OpenHands/OpenHands",
        note: "Coding agents and automations.",
      },
      {
        label: "Screenshot to Code",
        url: "https://github.com/abi/screenshot-to-code",
        note: "From screenshot to code.",
      },
      {
        label: "CrewAI",
        url: "https://github.com/crewAIInc/crewAI",
        note: "Teams of agents.",
      },
      {
        label: "PPTAgent",
        url: "https://github.com/icip-cas/PPTAgent",
        note: "From document to slides.",
      },
      {
        label: "Open-AI-UGC",
        url: "https://github.com/Anil-matcha/Open-AI-UGC",
        note: "Vertical video ads.",
      },
    ],
    notice: {
      title: "Before you invoice",
      text: "The tools are free, under the MIT licence, but you need your own AI keys and generation is paid. You are responsible for the quality you deliver.",
    },
    tags: ["services", "open source", "business", "free"],
  },

  "r-abacus-ai-bot": {
    excerpt:
      "A free, open-source coding agent and work assistant, pitched as the alternative to Claude Code and Cursor. Over 100 free models, over 100 connectors.",
    body: [
      "Abacus AI Bot installs on macOS, Windows or Linux and behaves like a colleague: you give it a task in one sentence, it breaks it into steps and comes back with the result.",
      "On the code side, it reviews your pull requests and flags bugs line by line, builds a full website, or turns a repository into a readable diagram. On the office side, it cleans up a spreadsheet, compares flights or prepares a meeting brief.",
      "It draws on over 100 free models (Gemini, DeepSeek, Mistral, Groq, OpenRouter…) and connects to over 100 tools: Gmail, Slack, Notion, Canva, Figma, WhatsApp, Google Calendar. Ready-made templates cover common tasks: inbox triage, morning summary, follow-up tracking.",
    ],
    imageAlt:
      "The Abacus AI Bot page: « Code for Free. Forever. », surrounded by model and connector logos",
    links: [
      {
        label: "Abacus AI Bot",
        url: "https://bot.abacus.ai/ins",
        note: "Free and open source. App for macOS, Windows and Linux.",
      },
    ],
    useCases: [
      "Have your code reviewed before you ship it",
      "Clean up and summarise a spreadsheet in one request",
      "Prepare a list of what matters every morning",
    ],
    tags: ["coding agent", "open source", "free"],
  },

  "r-capcut-x-codex": {
    excerpt:
      "The official plugin that connects CapCut to Codex in the ChatGPT app: you describe your video, the AI cuts a first draft, and you refine it by chatting or in the editor.",
    body: [
      "How it works: you install the CapCut plugin in Codex, open a task and describe your idea. The AI generates the images, the shots and a first edit. You can also start from your own footage.",
      "Then you fix things by talking: shorten a scene, reorder shots, swap a visual, shift a caption, change the music. For the details, one click opens the CapCut editor on the same project.",
      "You get CapCut's library (templates, music, stock footage), automatic subtitles in several languages, transitions and effects. Export happens in CapCut.",
    ],
    imageAlt: "The CapCut × ChatGPT page with the plugin install command to paste into Codex",
    links: [
      {
        label: "CapCut × Codex",
        url: "https://www.capcut.com/tools/capcut-x-codex?preview_id=7680487312291168273&utm_medium=social&utm_source=instagram&utm_campaign=insiderforce",
        note: "Free plugin. Works in the ChatGPT desktop app.",
      },
    ],
    useCases: [
      "Get a first edit from a simple idea",
      "Subtitle a video in several languages",
      "Apply a CapCut template, then drop in your images",
    ],
    notice: {
      title: "Before you install",
      text: "Installing means giving Codex a link to an instructions file. Copy that link from CapCut's official page, never from a comment or a message. Availability depends on your country and app version.",
    },
    tags: ["video editing", "ChatGPT", "plugin"],
  },

  "r-agentvolt": {
    excerpt:
      "A marketplace of over 1,000 skills for AI agents, built by experts and checked before publication. Works with Claude, ChatGPT, Cursor, Codex and Gemini.",
    body: [
      "A skill is a folder of instructions that teaches your agent a specific task: edit a video, write a sales page, audit a website. AgentVolt gathers over a thousand of them, sorted by task, agent and category.",
      "Every skill goes through a security check: dangerous commands, passwords left in the code, hidden code, suspicious network connections. They follow the open SKILL.md format, so they work with more than 20 agents.",
      "Installing takes half a minute: you unzip the folder into your agent's skills directory (for Claude Code, ~/.claude/skills/), and it's available in the next session.",
    ],
    imageAlt:
      "The AgentVolt page: « One Click to Give Your AI All the Skills Top Experts Use », in black and gold",
    links: [
      {
        label: "AgentVolt",
        url: "https://www.agentvolt.ai/",
        note: "Some skills are free. The Pro plan unlocks the whole catalogue.",
      },
    ],
    notice: {
      title: "Free or paid",
      text: "Some skills are free after signing up. The rest are included in the Pro plan, at $49 a month, cancel anytime.",
    },
    tags: ["skills", "AI agents", "Claude"],
  },

  "r-korpi": {
    excerpt:
      "A faceless video generator for TikTok, YouTube Shorts and Reels: pick one of 182 niches that already work, and Korpi writes, voices, illustrates and subtitles the video.",
    body: [
      "Korpi starts from a simple observation: some niches get views consistently. It offers 182 of them, with new ones every week. You pick one, and it produces the whole video: script, voiceover, visuals and subtitles.",
      "Around that, a full toolbox: Auto Clipper cuts a long video into short clips scored from 0 to 99, Niche Maker remakes a viral video from its link for your niche, Story Studio starts from your own script, and an editor lets you trim and subtitle.",
      "It can also post automatically to your connected accounts, and offers animations made with Claude.",
    ],
    imageAlt: "The Korpi AI page: « What will you go viral with? » over a mosaic of generated videos",
    links: [
      {
        label: "Korpi AI",
        url: "https://korpi.ai/",
        note: "20 free credits when you sign up, enough for 2 videos. No card needed.",
      },
    ],
    useCases: [
      "Launch a channel without showing your face",
      "Cut a long live or podcast into Shorts",
      "Adapt a viral video to your topic",
    ],
    tags: ["short video", "faceless", "TikTok"],
  },

  "r-webcmd": {
    excerpt:
      "A browser for AI agents that learns the sites it visits and remembers them. The claimed result: up to 90% fewer tokens. Free, open source.",
    body: [
      "When an AI agent browses the web, it rediscovers every site each time: where to click, which button, which page. That costs time and tokens. Webcmd stores what it learns in a local memory (a map of pages, actions and paths) and reuses it next time.",
      "The agent can inspect a page, click, type, extract data and capture network calls. Each profile keeps its own cookies, so your sessions stay separate.",
      "The project has 2,800 stars on GitHub, under the Apache 2.0 licence. It installs with Node.js 20.6 or newer, in two commands: npm install -g @agentrhq/webcmd, then webcmd skills add.",
    ],
    imageAlt: "The webcmd GitHub page: « Self-learning agent browser », 2.8k stars",
    links: [
      {
        label: "Webcmd on GitHub",
        url: "https://github.com/agentrhq/webcmd",
        note: "Source code, Apache 2.0 licence, install instructions.",
      },
    ],
    notice: {
      title: "Who it's for",
      text: "It's a command-line tool, made for people who already run an agent like Claude Code or Codex. The performance figures are the ones published by the project.",
    },
    tags: ["browser", "AI agents", "open source"],
  },

  "r-surething": {
    excerpt:
      "Not a chatbot: a team of AI agents for small businesses that runs your social media, improves your website and launches your ads. 150 free credits a day.",
    body: [
      "SureThing works like a small agency: a COO, a marketing lead, a researcher and an engineer, all agents, sharing the same memory of your business.",
      "You talk to them from Slack, Teams or by email. They work in the background on multi-step tasks and hand back a finished deliverable: report, campaign, dashboard. Before any irreversible action, they ask for your approval.",
      "It connects to over 1,000 apps, including Gmail, Notion, Google Sheets, HubSpot, Stripe, Google Ads, Meta Ads, Instagram and LinkedIn. Setup is said to take 5 minutes.",
    ],
    imageAlt:
      "The SureThing page: « Not a chatbot. AI agents that get work done. » above a grid of apps",
    links: [
      {
        label: "SureThing",
        url: "https://surething.io/",
        note: "150 free credits a day, no card needed. Paid plans from $30 a month.",
      },
    ],
    useCases: [
      "Schedule your social media posts",
      "Get a weekly report on your traffic",
      "Watch your competitors and find leads",
    ],
    tags: ["AI agents", "marketing", "small business"],
  },

  "r-glasser": {
    excerpt:
      "One sentence gives your AI agent access to over 2,000 data sources: SEO, companies, people, social media. No subscription, you pay per call.",
    body: [
      "An AI agent reasons well but often lacks real data. Glasser opens over 2,000 endpoints to it: Google, YouTube, Amazon, LinkedIn, TikTok, Instagram, Google Maps, and providers like Ahrefs, Semrush, Apollo or Hunter.",
      "To install it, you send your agent the sentence « set up https://glasser.ai/SKILL.md ». It configures itself, then picks the right source on its own when you ask a question. It works with Claude Code, Codex, Cursor and Claude.ai.",
      "A single balance covers every provider, and the price of each call shows before it goes out: for example $0.0011 for Semrush keyword metrics.",
    ],
    imageAlt:
      "The Glasser page: « One prompt gives your agent the real data it needs. » with the install command",
    links: [
      {
        label: "Glasser",
        url: "https://glasser.ai/",
        note: "$1 of free credit to start. Then pay per call, no subscription.",
      },
    ],
    useCases: [
      "Find your competitors' keywords",
      "Build a list of leads with their contact details",
      "Track a shop's Google Maps reviews",
    ],
    tags: ["data", "AI agents", "SEO"],
  },

  "r-google-flow": {
    excerpt:
      "Google's AI creative studio for video and images, built on its most advanced generative models.",
    body: [
      "Flow is Google's workshop for making videos and images from a description. You write your scene, pick the model, and chain shots together to build a sequence.",
      "It brings Google's generative models, creative tools and custom tools together in one place. The home page shows the range of what comes out: animals, clay characters, film scenes, aerial shots.",
      "You sign in with your Google account. Available features depend on your Google AI subscription, the device (web or mobile) and your country. You must be 18 or older.",
    ],
    imageAlt: "The Google Flow page: the title in large type over a mosaic of generated videos",
    links: [
      {
        label: "Google Flow",
        url: "https://flow.google.com/?pli=1",
        note: "Sign in with a Google account. Features depend on your Google AI plan and country.",
      },
    ],
    tags: ["AI video", "AI images", "Google"],
  },

  "r-bloome": {
    excerpt:
      "A group chat where people and AI agents work together: the agents review each other, push back and correct until the result is right.",
    body: [
      "In Bloome, you start a conversation and invite several AIs into it: Claude, ChatGPT, Gemini, DeepSeek, Grok, Llama, Qwen, or your own agents. They draft, critique each other's work and improve it in the same thread.",
      "Coding agents have their place too: Claude Code, Codex, Gemini CLI and OpenCode. Each task runs in its own isolated space, and you set what each agent is allowed to read and write.",
      "Conversations, versions and decisions stay in a shared space your team can come back to. Available on the web and as an app on macOS, Windows, iOS and Android.",
    ],
    imageAlt:
      "The Bloome page: « Accelerating the world's transition to human-agent teams. » with character illustrations",
    links: [
      {
        label: "Bloome",
        url: "https://bloome.im/",
        note: "Free to try. Web, macOS, Windows, iOS and Android.",
      },
    ],
    useCases: [
      "Have a text reviewed by three different AIs",
      "Prepare market research with several agents",
      "Work as a team with the same agents",
    ],
    tags: ["AI agents", "teamwork", "multi-model"],
  },

  "r-gooseworks": {
    excerpt:
      "Pick an ad that works from a gallery, enter your website address, and Goose makes a version for your brand. Your first 10 ads are free.",
    body: [
      "Gooseworks' Ads page is a gallery of high-performing ads, image and video, shared by the community. You pick one, enter your website address, and the tool remakes it with your products, colours and tone.",
      "Behind it, Goose is a marketing assistant that plugs into your AI agent: Claude and most others. It remembers your brand, your products and your results, and offers 14 working methods, from market research to reporting.",
      "You can also send it an ad, a TikTok or a Reel you like: it makes your version. Nothing is published without your approval.",
    ],
    imageAlt: "The Gooseworks Ads page: « Remix high-performing ads » above a gallery of ads",
    links: [
      {
        label: "Gooseworks Ads",
        url: "https://gooseworks.ai/ads",
        note: "Your first 10 ads are free. Plans from $29 a month.",
      },
    ],
    useCases: [
      "Adapt a top-performing ad to your product",
      "Produce a set of ad visuals in one go",
      "Remake a viral Reel for your brand",
    ],
    tags: ["advertising", "marketing", "AI agents"],
  },

  "r-prompts-chat": {
    excerpt:
      "The oldest prompt library on the internet, now a platform where the community publishes, rates and shares its prompts. Free, open source, no account needed to read.",
    body: [
      "This one was born in December 2022, a few days after ChatGPT opened to the public. It was the first publicly shared list of prompts, and it became one of the most followed pages on GitHub, with over 173,000 stars. Today it's a full platform, still free.",
      "The idea is simple: people publish the requests that gave them good results, and others pick them up, rate them and improve them. You search by topic, open a card, copy, paste into your assistant.",
      "There's text and image. The image prompts are often the most instructive: they describe the light, framing, style and texture, and end with a list of what not to produce. That's exactly the structure you learn to write, seen across hundreds of real examples.",
      "How to use it without wasting time. Don't browse the library, search it. Type the word for what you need, open three cards, and look at what they have in common: how they assign a role, set the frame, state the expected format. That skeleton is what you reuse, not the full text.",
      "The limit to know: almost everything is in English. Assistants understand an English prompt and answer in French if you ask, so it isn't a blocker. But translating a prompt word for word often gives a weaker result than rewriting it in your own words, for your situation.",
      "Nothing to pay, nothing to install, no account needed to read. An account only lets you publish your own prompts and build your collection.",
    ],
    imageAlt:
      "The prompts.chat home page: « The Free Social Platform for AI Prompts », in black with a colour gradient",
    links: [
      {
        label: "prompts.chat",
        url: "https://prompts.chat/",
        note: "Free, no account needed to browse. Open source, can be self-hosted.",
      },
    ],
    useCases: [
      "Find a starting point when the blank page gets in the way",
      "See how a good image prompt is built, on real examples",
      "Compare three phrasings of the same need and keep the skeleton",
      "Pick up a role to give your assistant for a specific job",
    ],
    notice: {
      title: "The habit to keep",
      text: "A prompt copied as is gives a generic result, because it was written for someone else's situation. Keep its structure, replace its content with yours. That's the whole gap between a correct result and a usable one.",
    },
    tags: ["prompts", "library", "open source", "community", "free"],
  },

  "r-jcode": {
    excerpt:
      "A terminal for running dozens of AI agents at once on the same project without overloading your computer. Free, open source, written in Rust.",
    body: [
      "This one isn't for everyone, so let's say it upfront: it's for people who already code, or who use a command-line assistant and find it heavy. If you're new to AI, start with Blink and Lovable instead.",
      "jcode is a workshop that runs coding agents. What it changes is scale: instead of one assistant on one task, you launch ten or twenty in parallel on the same repository, and the server coordinates them on its own.",
      "When agent A edits a file agent B just read, B is notified and can check the change before continuing. Agents talk to each other, privately or in groups. An agent can even recruit its own team: it becomes the coordinator and the others become workers. The project calls this the swarm.",
      "The central argument is resource use. According to the project's published measurements, each extra session costs jcode about 6 MB of memory, versus about 169 MB for Claude Code. Time before you can type the first letter is 49 milliseconds, versus several seconds elsewhere. Those are the project's figures, not mine: the method and code to reproduce them are published, which is already more honest than most.",
      "Two details that matter in practice. Its search tool, agentgrep, returns the file structure around each result, so the agent understands a file without reading it all and you pay for less context. And it can edit its own source code: ask it to fix itself, and it recompiles and restarts.",
      "It connects to existing Claude and OpenAI accounts, so there's no new subscription to take out. Installing takes one line pasted into a terminal.",
    ],
    imageAlt:
      "The jcode GitHub page: the title, the description, the star count and terminal screenshots",
    links: [
      {
        label: "jcode on GitHub",
        url: "https://github.com/1jehuang/jcode",
        note: "Source code, MIT licence, install instructions for macOS, Linux and Windows.",
      },
      {
        label: "jcode.sh",
        url: "https://jcode.sh/",
        note: "The project site: documentation, detailed measurements and a screenshot gallery.",
      },
    ],
    useCases: [
      "Run several agents on the same repository without them stepping on each other",
      "Have a whole project reviewed and fixed by a team of agents",
      "Work on a modest machine where other tools struggle",
      "Keep your existing Claude or OpenAI subscription",
    ],
    notice: {
      title: "Before you install it",
      text: "It's an independent project, unrelated to Anthropic or OpenAI, even though it connects to their accounts. Installing means pasting a command into a terminal: if that sentence means nothing to you, this tool isn't your starting point.",
    },
    tags: ["coding agent", "terminal", "open source", "Rust", "free"],
  },

  "r-prompt-motion": {
    excerpt:
      "A gallery of hundreds of animated videos made with Claude, each with the exact prompt that produced it. You watch, copy, adapt.",
    body: [
      "The hardest part of motion design isn't making something move. It's knowing what the result should look like before you start. Until you have that picture in mind, you ask for « a nice animation » and get a centred title on a gradient.",
      "Prompt Motion solves exactly that. It's a wall of animated videos, all made with Claude, each published with the request that generated it. You don't guess how the author got that look: it's written under the video.",
      "Videos are sorted by type of motion: product UI, phone, charts, diagrams, kinetic type, shapes, particles, characters, photos, music, code. If you want to animate a sales chart, click « Charts » and you get dozens of examples with their recipe.",
      "The right way to use it: find a video whose style looks like what you want, copy its prompt, swap its content for yours, and change nothing else on the first try. You'll see straight away if the direction suits you. Changing ten things at once is the best way to lose track of what worked.",
      "Some entries are marked « Skill » rather than « Prompt »: these are complete rule sets you install once, which then apply to all your requests. They're worth a look when you make several videos in the same style.",
      "Nothing to pay, nothing to install, no account needed to watch. Signing up by email is only for getting updates.",
    ],
    imageAlt:
      "The Prompt Motion gallery: animated video thumbnails sorted by category, each with its prompt",
    links: [
      {
        label: "Prompt Motion",
        url: "https://prompt-motion.com/",
        note: "Free, no account. Every video is published with the prompt or skill that made it.",
      },
    ],
    useCases: [
      "Find a style before you write your first request",
      "Copy the prompt of a video you like and put your content in it",
      "Animate a chart or diagram without starting from scratch",
      "Understand why some motion feels expensive rather than cheap",
      "Show a client a concrete example before producing",
    ],
    notice: {
      title: "The trap to avoid",
      text: "Videos advertised as « made in a single prompt » rarely are. Expect several rounds to reach the published result. That's normal, and it's what separates an average video from the one people share.",
    },
    tags: ["motion design", "animated video", "Claude", "prompts", "free"],
  },

  "r-blink-lovable": {
    title: "Blink and Lovable",
    excerpt:
      "Two platforms that turn a plain-language description into an app or website that really works, with its database, accounts and hosting. Without writing a line of code.",
    body: [
      "Until now, getting an app meant a developer, a budget and several months. These two platforms change the starting point: you describe what you want in everyday language, and they build the software while you watch.",
      "I group them because they do the same thing with two different temperaments. Blink moves fast and goes wide: web apps, websites, iOS and Android mobile apps from a single prompt, browser extensions, agents. Lovable cares more about detail and iteration: you rework the design until you're happy, then publish.",
      "Both handle what's scary when you're starting out: the database, user sign-in, roles, hosting with a real domain name, and payments. Nothing to install on your computer.",
      "What to know before you get excited: these tools produce real code, so they also produce real bugs. They're excellent for a first version, an internal tool, a prototype to show a client or a simple shop. As soon as your project handles money or sensitive data, have it reviewed by someone who can read that code. That's exactly the kind of work I do.",
      "Start with the simplest thing you can describe in three sentences. A booking form, a catalogue, an order tracker. In twenty minutes you'll know whether the tool suits you.",
    ],
    imageAlt: "The Blink and Lovable logos, side by side",
    links: [
      {
        label: "Blink",
        url: "https://blink.new/",
        note: "Web and mobile apps, websites, agents. Free to start, no card needed.",
      },
      {
        label: "Lovable",
        url: "https://lovable.dev/",
        note: "Polished web apps, with hosting, authentication and payments included.",
      },
    ],
    useCases: [
      "An internal tool to replace a shared spreadsheet",
      "A portal where your clients track their orders",
      "A simple shop with online payment",
      "A prototype to show before investing in development",
      "A mobile app from the same description",
    ],
    notice: {
      title: "If Blink asks for an invite code",
      text: "Use awwdxi0i. Enter it when you sign up, before the account is created.",
    },
    tags: ["no-code", "app", "website", "prototype", "free"],
  },
};
