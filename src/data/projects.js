const base = "https://github.com/wardasanam/";

// Source-backed personal prototypes. Live endpoints are not claimed as verified.
export const projects = [
  {
    id: "TaskDrops",
    title: "TaskDrops",
    category: {
      en: "PRODUCTIVITY / INTERACTION",
      de: "PRODUKTIVITÄT / INTERAKTION",
    },
    color: "lavender",
    image: "projects/taskdrops.jpg",
    stack: ["React", "Framer Motion", "CSS"],
    source: `${base}TaskDrops`,
    demo: "https://wardasanam.github.io/TaskDrops/",
    en: {
      summary: "A task manager that makes progress feel tangible.",
      problem:
        "Traditional task lists can feel static and disconnected from progress.",
      solution:
        "Tasks become draggable droplets, with categories and animated completion feedback.",
      challenge:
        "Coordinating drag gestures, task state, and completion animations.",
      evidence:
        "Source inspected; local task creation and completion checked. Live service not verified.",
    },
    de: {
      summary: "Ein Aufgabenmanager, der Fortschritt greifbar macht.",
      problem:
        "Klassische Aufgabenlisten vermitteln Fortschritt oft nur abstrakt.",
      solution:
        "Aufgaben werden zu verschiebbaren Tropfen, mit Kategorien und animiertem Feedback beim Abschließen.",
      challenge:
        "Drag-Gesten, Aufgabenstatus und Animationen aufeinander abstimmen.",
      evidence:
        "Quellcode geprüft; Aufgaben lokal erstellt und abgeschlossen. Live-Dienst nicht geprüft.",
    },
  },
  {
    id: "LOFI-STUDY-ROOM",
    title: "Lofi Study Room",
    category: { en: "FOCUS / WEB AUDIO", de: "FOKUS / WEB AUDIO" },
    color: "peach",
    image: "projects/lofi.jpg",
    stack: ["React", "Web Audio API", "Tailwind CSS"],
    source: `${base}LOFI-STUDY-ROOM`,
    demo: "https://wardasanam.github.io/LOFI-STUDY-ROOM/",
    en: {
      summary: "A quiet digital space for a more focused study session.",
      problem: "Timers, tasks, and ambient sound often live in separate tools.",
      solution:
        "A pixel-art study room combines a focus timer, task list, and sound controls.",
      challenge:
        "Managing timer state and browser audio alongside a canvas scene.",
      evidence:
        "Source inspected; local timer and task interactions checked. External radio streams not verified.",
    },
    de: {
      summary: "Ein ruhiger digitaler Raum für konzentriertes Lernen.",
      problem:
        "Timer, Aufgaben und Umgebungsklänge sind oft auf mehrere Werkzeuge verteilt.",
      solution:
        "Ein Lernzimmer im Pixelstil verbindet Fokus-Timer, Aufgabenliste und Klangregler.",
      challenge: "Timer und Browser-Audio mit einer Canvas-Szene koordinieren.",
      evidence:
        "Quellcode geprüft; Timer und Aufgaben lokal getestet. Externe Radiostreams nicht geprüft.",
    },
  },
  {
    id: "shoes-shop",
    title: "Shoes Shop — Zenith Labs",
    category: { en: "COMMERCE / UI PROTOTYPE", de: "COMMERCE / UI-PROTOTYP" },
    color: "mint",
    image: "projects/shoes.jpg",
    stack: ["React", "JavaScript", "Tailwind CSS"],
    source: `${base}shoes-shop`,
    demo: "https://wardasanam.github.io/shoes-shop/",
    en: {
      summary: "A bold storefront with a complete browsing-to-cart flow.",
      problem:
        "A product catalogue needs useful navigation as well as a visual identity.",
      solution:
        "A futuristic shop prototype with category filters, product details, size selection, and a cart.",
      challenge:
        "Keeping catalogue filtering, product selection, and cart state consistent.",
      evidence:
        "Source inspected; local product selection and cart flow checked. Checkout is a demonstration; no payments.",
    },
    de: {
      summary: "Ein markanter Shop vom Stöbern bis zum Warenkorb.",
      problem:
        "Ein Produktkatalog braucht eine klare Navigation und einen eigenen Auftritt.",
      solution:
        "Ein futuristischer Shop-Prototyp mit Kategorien, Produktdetails, Größenauswahl und Warenkorb.",
      challenge: "Filter, Produktauswahl und Warenkorb konsistent halten.",
      evidence:
        "Quellcode geprüft; Produktauswahl und Warenkorb lokal getestet. Checkout nur als Demo, ohne Zahlungen.",
    },
  },
  {
    id: "language-app",
    title: "Word Legend",
    category: { en: "LEARNING / GAME DESIGN", de: "LERNEN / SPIELDESIGN" },
    color: "blue",
    image: "projects/language.jpg",
    stack: ["React", "JavaScript", "Tailwind CSS"],
    source: `${base}language-app`,
    demo: "https://wardasanam.github.io/language-app/",
    en: {
      summary: "Vocabulary practice, reimagined as a space adventure.",
      problem:
        "Repetitive vocabulary exercises can be hard to stay engaged with.",
      solution:
        "Language realms, vocabulary quests, and a word-building game turn practice into an adventure.",
      challenge:
        "Coordinating question progression, answer feedback, and game state.",
      evidence:
        "Source inspected; local language selection and quest navigation checked. Learning outcomes are not measured.",
    },
    de: {
      summary: "Vokabeltraining als Weltraumabenteuer.",
      problem: "Wiederholende Vokabelübungen können schnell eintönig werden.",
      solution:
        "Sprachwelten, Vokabelmissionen und ein Wortbauspiel machen das Üben spielerisch.",
      challenge:
        "Fragenfortschritt, Antwortfeedback und Spielstatus koordinieren.",
      evidence:
        "Quellcode geprüft; Sprachauswahl und Missionsnavigation lokal getestet. Lernerfolge nicht gemessen.",
    },
  },
];
