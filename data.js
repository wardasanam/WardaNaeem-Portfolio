const projects = [
  {title:'Real Estate',slug:'real-state',type:'React · Real estate',summary:'A property-focused front-end project exploring a clear, modern real-estate web experience.',description:'A real-estate web application from my portfolio. View the live project and GitHub source for the full implementation.',tech:'React · JavaScript',focus:'Property browsing, responsive interfaces',theme:'estate',color:'#aab9c0',hi:'#8aabb7',bg:'#4b6476',window:'#314957',text:'#efe9dc'},
  {title:'BloomCraft',slug:'bloomcraft',type:'React · Creative tools',summary:'A digital flower studio for creating personalized virtual bouquets and meaningful gifts.',description:'A browser-based creative studio with an interactive flower catalog, customizable bouquet arrangements, wrappers, ribbons and notes, recipient previews and share/export tools. Creations can be saved locally and shared through compressed links. Optional hosted media and scheduled delivery require a configured backend.',tech:'React, Vite, Tailwind CSS, Lucide React',focus:'Interactive SVG design, bouquet composition, client-side storage, gift sharing',theme:'bloomcraft',color:'#d9b7c1',hi:'#b67391',bg:'#674557',window:'#493745',text:'#fff1f4'},
  {title:'Gym App',slug:'gym-app',type:'Fitness · Web experience',summary:'An architectural training-facility frontend featuring interactive information and technical metrics.',description:'A digital front-end for a high-performance training facility, combining interactive information panels, technical metrics and a structured visual experience.',tech:'JavaScript',focus:'Interactive content, data-led frontend, responsive design',theme:'gym',color:'#d8a084',hi:'#b6735a',bg:'#633b37',window:'#292526',text:'#f0d7bc'},
  {title:'Instagram Clone',slug:'instagram-clone',type:'Social · UI/UX',summary:'A responsive social-media frontend project that explores feed, stories, reels and profile management.',description:'A personal frontend practice project using React and Tailwind CSS. It explores the familiar social-media experience, including a feed, stories, reels and profile management.',tech:'React, Tailwind CSS',focus:'Responsive social interfaces, reusable components',theme:'social',color:'#d3a8b8',hi:'#b96584',bg:'#733c59',window:'#473342',text:'#faf0e2'},
  {title:'Lo-Fi Study Room',slug:'LOFI-STUDY-ROOM',type:'Interactive · Productivity',summary:'An immersive study sanctuary with animated environments, customizable ambience and a complete set of focus tools.',description:'A browser-based productivity space featuring 15 animated scenes, procedural lo-fi music, a 15-channel ambient mixer, customizable rooms and virtual companions. Pomodoro and stopwatch modes, tasks, planning, journaling, statistics, and focus rewards help users build study routines. Local progress is saved in the browser; account sync and shared study rooms require a configured Firebase backend.',tech:'JavaScript, HTML5 Canvas, Web Audio API, Tailwind CSS',focus:'Animated canvas environments, generative audio, productivity tools, responsive interfaces',theme:'lofi',color:'#b8adc3',hi:'#87759e',bg:'#4a385b',window:'#271e36',text:'#f8d3a3'},
  {title:'What to Watch',slug:'what-to-watch',type:'API · Movies',summary:'A movie-discovery web project designed to help people explore what to watch next.',description:'A film-focused web application from my project collection. Explore the live application and its source code to learn how it works.',tech:'JavaScript · Web API project',focus:'Movie discovery, browsing experience',theme:'watch',color:'#d9ba84',hi:'#a78458',bg:'#604537',window:'#302833',text:'#f7d8ae'},
  {title:'Language App',slug:'language-app',type:'React · Education',summary:'Linguist Legend makes learning languages feel like an interactive, game-inspired challenge.',description:'Linguist Legend is a game-inspired language learning platform designed around word challenges, ordering exercises and a structured learning sequence.',tech:'React · JavaScript',focus:'Gamified learning, interactive exercises',theme:'language',color:'#dab284',hi:'#bf975c',bg:'#815b39',window:'#43362d',text:'#ffebc4'},
  {title:'Shoes Shop',slug:'shoes-shop',type:'React · E-commerce',summary:'A modern e-commerce frontend with a bold Neo-Brutalist design aesthetic.',description:'A shoes-focused e-commerce frontend built with React, Vite and Tailwind CSS. The project explores a distinctive Neo-Brutalist visual approach to online shopping.',tech:'React, Vite, Tailwind CSS',focus:'E-commerce UI, design system, responsive layout',theme:'shoes',color:'#c6b7a3',hi:'#9a9285',bg:'#544f49',window:'#413b36',text:'#f5eadd'},
  {title:'Spill the Tea',slug:'spill-the-tea',type:'React · Community',summary:'A playful anonymous confession platform with reactions and time-limited posts.',description:'An anonymous community platform where users can share confessions, react and see a timeline evolve in real time before posts expire after 24 hours.',tech:'React · JavaScript',focus:'Community interaction, real-time feed, ephemeral content',theme:'tea',color:'#b1c69b',hi:'#829966',bg:'#405939',window:'#3a5036',text:'#f0eac9'},
  {title:'Expense Tracker',slug:'react-expense-tracker',type:'React · Finance',summary:'A personal finance dashboard that brings income, expenses and spending patterns into a single, clear experience.',description:'A personal expense tracker built with React, Firebase and Tailwind CSS. It lets users track their income and expenses, visualise spending habits and manage their personal finances.',tech:'React, Firebase, Tailwind CSS',focus:'Financial tracking, data visualisation, responsive dashboard',theme:'finance',color:'#9dbb9c',hi:'#658d7c',bg:'#2f5146',window:'#f2f1e7',text:'#2d4d3a'},
  {title:'Aurela Nails',slug:'aurela-nails',type:'WebGL · E-commerce',summary:'A luxury nail lacquer storefront with an animated product lineup and an interactive virtual manicure.',description:'Aurella is a front-end beauty storefront featuring six nail lacquer shades, a cinematic zoom into a manicure preview, real-time color switching, an interactive collection and a locally saved shopping bag. The experience uses WebGL for nail rendering with a Canvas fallback; checkout is a demonstration only.',tech:'HTML5, CSS3, JavaScript, WebGL, Canvas, Web Animations API',focus:'Cinematic product transitions, virtual shade previews, responsive e-commerce, local shopping bag',theme:'aurela',color:'#e4b7c1',hi:'#b57083',bg:'#834355',window:'#542239',text:'#fff1ed'},
  {title:'FORMÉ STUDIO',slug:'forme-studio',type:'React · Fashion e-commerce',summary:'An interactive streetwear showroom where shoppers can explore complete looks or browse individual pieces on a clothing rail.',description:'I built a swipeable lookbook that brings each outfit into focus as the models move along a curved path. Shoppers can pull a garment forward from the rail, inspect the fabric, select a size and try the demo checkout. The wishlist and bag persist between visits in local storage.',tech:'React, Vite, Tailwind CSS, Framer Motion, Lucide React, Web Animations API',focus:'Touch navigation, depth-based animation, product transitions and shopping interactions',theme:'forme',color:'#c7c2b5',hi:'#989d83',bg:'#535b4f',window:'#30382e',text:'#fffaf0'},
  {title:'VANTA',slug:'vanta',type:'Three.js · E-commerce',summary:'A 3D sneaker showroom where visitors can browse an illuminated sneaker wall and inspect each shoe from every angle.',description:'I built a virtual sneaker wall with 12 product concepts. Select a pair to bring it into the spotlight, rotate it, switch colorways and compare the side, heel and sole. The store includes search, category filters, a wishlist, size selection and a shopping bag with simulated checkout.',tech:'React, Three.js, WebGL, Vite, Tailwind CSS, Lucide React',focus:'Interactive 3D rendering, real-time material changes, touch controls and product navigation',theme:'vanta',color:'#f4a16d',hi:'#ff752b',bg:'#543525',window:'#201c1a',text:'#fff4eb'}
].map(p=>({...p,site:'https://wardasanam.github.io/'+p.slug+'/',repo:'https://github.com/wardasanam/'+p.slug}));
const experience=[
  {period:'Feb 2023 – Oct 2023',title:'Front-End Developer',organisation:'Zelantic · Würzburg',description:'Developed secure interactive web applications and custom UI libraries to boost productivity.'},
  {period:'Jun 2022 – Jan 2023',title:'Website Management',organisation:'JMU Würzburg',description:'SEO optimisation and TYPO3 template development for university portals.'},
  {period:'2019 – 2022',title:'Freelance Web Developer',organisation:'Self-employed · Remote',description:'Delivered custom web solutions and front-end development for international clients.'}
];
const education=[{period:'2022 – Present',title:'Master’s in Computer Science',organisation:'JMU Würzburg',description:''},{period:'2015 – 2019',title:'BS Information Technology',organisation:'Arid Agriculture University',description:''}];
const skills=['JavaScript (ES6+)','TypeScript','React.js','Next.js','HTML5','CSS3','SASS/SCSS','Tailwind CSS','Styled Components','Material UI','Chakra UI','Framer Motion','Redux','Context API','Zustand','React Query','Node.js','Express.js','Firebase','Supabase','GraphQL','REST API','Git/GitHub','Webpack','Vite','Jest','Cypress','React Testing Library','Three.js','WebGL','Responsive Design','Web Accessibility','Figma','Adobe XD','Vercel','Netlify','Storybook','PWA','SEO','Performance Optimization'];

// Screens captured from the actual public projects; mock/demo states are labelled.
const galleryScreens = {
  "vanta": [
    ["vanta.jpg", "Two-tier sneaker wall with category filters", 1363, 936],
    ["vanta-2.jpg", "Search by sneaker or colorway", 1363, 936],
    ["vanta-3.jpg", "RIFT 08 in the spotlight with size and color options", 1363, 936],
    ["vanta-4.jpg", "Shopping bag with sizes, quantities and subtotal", 1363, 936]
  ],
  "forme-studio": [
    ["forme-studio.jpg", "Studio Days outfit and shoppable lookbook", 1363, 936],
    ["forme-studio-2.jpg", "Clothing rail with the Studio Hoodie facing forward", 1363, 936],
    ["forme-studio-3.jpg", "Studio Hoodie details and size selection", 1363, 936],
    ["forme-studio-4.jpg", "Shopping bag with quantity and delivery summary", 1363, 936]
  ],
  "aurela-nails": [
  [
    "aurela-nails.jpg",
    "Animated storefront and nail lacquer lineup",
    1348,
    926
  ],
  [
    "aurela-nails-2.jpg",
    "Virtual manicure close-up and shade switching",
    1348,
    926
  ],
  [
    "aurela-nails-3.jpg",
    "Six-shade product catalogue",
    1348,
    926
  ],
  [
    "aurela-nails-4.jpg",
    "Shopping bag with sample item · demo checkout",
    1363,
    936
  ]
],
  "bloomcraft": [
    [
      "bloomcraft.jpg",
      "Bouquet editor and flower catalogue",
      1363,
      936
    ],
    [
      "bloomcraft-2.jpg",
      "Vase arrangements, companion gifts and flower meanings",
      1363,
      936
    ],
    [
      "bloomcraft-3.jpg",
      "Interactive gift envelope · sample recipient",
      1363,
      936
    ],
    [
      "bloomcraft-4.jpg",
      "Recipient experience and handwritten card · sample gift",
      1348,
      926
    ]
  ],
  "react-expense-tracker": [
    [
      "react-expense-tracker.jpg",
      "Public sign-in screen",
      1363,
      936
    ],
    [
      "react-expense-tracker-2.jpg",
      "Account registration",
      1363,
      936
    ]
  ],
  "gym-app": [
    [
      "gym-app.jpg",
      "Training facility landing page",
      1359,
      933
    ],
    [
      "gym-app-2.jpg",
      "Training programmes and outcomes",
      1359,
      933
    ],
    [
      "gym-app-3.jpg",
      "Trainer profiles",
      1359,
      933
    ],
    [
      "gym-app-4.jpg",
      "Membership plans",
      1359,
      933
    ]
  ],
  "instagram-clone": [
    [
      "instagram-clone.jpg",
      "Social feed · demo data",
      1348,
      926
    ],
    [
      "instagram-clone-2.jpg",
      "Explore photo grid · demo data",
      1348,
      926
    ],
    [
      "instagram-clone-3.jpg",
      "Profile and highlights · demo data",
      1348,
      926
    ],
    [
      "instagram-clone-4.jpg",
      "Messages · mock conversation",
      1363,
      936
    ]
  ],
  "LOFI-STUDY-ROOM": [
    [
      "LOFI-STUDY-ROOM.jpg",
      "Cozy Bedroom with animated rain, task list and focus clock",
      1363,
      936
    ],
    [
      "LOFI-STUDY-ROOM-2.jpg",
      "Enchanted Library and Pomodoro focus timer",
      1363,
      936
    ],
    [
      "LOFI-STUDY-ROOM-3.jpg",
      "Seaside Retreat and 15-channel ambient sound mixer",
      1363,
      936
    ],
    [
      "LOFI-STUDY-ROOM-4.jpg",
      "Cherry Blossom Room with room customization and rewards",
      1363,
      936
    ]
  ],
  "what-to-watch": [
    [
      "what-to-watch.jpg",
      "Movie discovery and filters",
      1348,
      926
    ],
    [
      "what-to-watch-2.jpg",
      "Movie details",
      1348,
      926
    ],
    [
      "what-to-watch-3.jpg",
      "Recommendations and cast",
      1348,
      926
    ],
    [
      "what-to-watch-4.jpg",
      "Search by actor",
      1348,
      926
    ]
  ],
  "language-app": [
    [
      "language-app.jpg",
      "Language selection",
      1363,
      936
    ],
    [
      "language-app-2.jpg",
      "German course mission map",
      1363,
      936
    ],
    [
      "language-app-3.jpg",
      "Vocabulary exercise",
      1363,
      936
    ],
    [
      "language-app-4.jpg",
      "Leaderboard",
      1363,
      936
    ]
  ],
  "shoes-shop": [
    [
      "shoes-shop.jpg",
      "Storefront hero",
      1355,
      931
    ],
    [
      "shoes-shop-2.jpg",
      "Product catalogue",
      1355,
      931
    ],
    [
      "shoes-shop-3.jpg",
      "Product detail and size selector",
      1355,
      931
    ],
    [
      "shoes-shop-4.jpg",
      "Sneaker category filter",
      1355,
      931
    ]
  ],
  "spill-the-tea": [
    [
      "spill-the-tea.jpg",
      "Live community feed",
      1363,
      936
    ],
    [
      "spill-the-tea-2.jpg",
      "Emoji composer",
      1363,
      936
    ],
    [
      "spill-the-tea-3.jpg",
      "Poll composer · unpublished example",
      1363,
      936
    ],
    [
      "spill-the-tea-4.jpg",
      "Sticker picker and alternate theme",
      1363,
      936
    ]
  ],
  "real-state": [
    [
      "real-state.jpg",
      "Property search and featured listings",
      1348,
      926
    ],
    [
      "real-state-2.jpg",
      "Property catalogue",
      1348,
      926
    ],
    [
      "real-state-3.jpg",
      "Property details",
      1348,
      926
    ],
    [
      "real-state-4.jpg",
      "Mortgage calculator",
      1348,
      926
    ]
  ]
};
