const projects = [
  {title:'BloomCraft',slug:'bloomcraft',type:'React · Creative tools',summary:'A digital flower studio for creating personalized virtual bouquets and meaningful gifts.',description:'A browser-based creative studio with an interactive flower catalog, customizable bouquet arrangements, wrappers, ribbons and notes, recipient previews and share/export tools. Creations can be saved locally and shared through compressed links. Optional hosted media and scheduled delivery require a configured backend.',tech:'React, Vite, Tailwind CSS, Lucide React',focus:'Interactive SVG design, bouquet composition, client-side storage, gift sharing',theme:'bloomcraft',color:'#d9b7c1',hi:'#b67391',bg:'#674557',window:'#493745',text:'#fff1f4'},
  {title:'LOFI — The Quiet Room',slug:'lofi-the-quiet-room',site:'https://lofi-the-quiet-room.ward-4261.chatgpt.site/',type:'Three.js · Productivity',summary:'An immersive study sanctuary with realistic weather, synchronized ambient sound and interactive focus tools.',description:'Explore eight themed study spaces with interactive 3D navigation on WebGL-capable devices and a photorealistic cinematic view with responsive layouts. Six weather presets update the outdoor view, lighting and ambient audio in sync. A customizable sound mixer, focus timer, stopwatch, tasks, planner, journal, reading tracker and unlockable rooms support study routines, with progress saved locally in the browser.',tech:'JavaScript, Three.js, WebGL, GSAP, HTML5 Canvas, Web Audio API, Tailwind CSS',focus:'Interactive 3D and cinematic environments, weather-responsive rendering, synchronized audio, productivity tools and responsive design',theme:'lofi',color:'#b8adc3',hi:'#87759e',bg:'#4a385b',window:'#271e36',text:'#f8d3a3'},
  {title:'Spill the Tea',slug:'spill-the-tea',type:'3D WebGL · Community',summary:'An immersive confession café with freely explorable 3D rooms and anonymous, time-limited stories.',description:'Explore the atmospheric café, read pinned anonymous confessions, react, vote in polls and write personal secrets. Mouse, keyboard and touch movement controls connect a 3D environment with a responsive social feed. The public demo uses browser-local storage.',tech:'React · Three.js · WebGL · Vite · Tailwind CSS',focus:'3D navigation, cinematic lighting, interactive confession wall, accessible lite mode',theme:'tea',color:'#b1c69b',hi:'#829966',bg:'#405939',window:'#3a5036',text:'#f0eac9'},
  {title:'Aurela Nails',slug:'aurela-nails',type:'WebGL · E-commerce',summary:'A luxury nail lacquer storefront with an animated product lineup and an interactive virtual manicure.',description:'Aurella is a front-end beauty storefront featuring six nail lacquer shades, a cinematic zoom into a manicure preview, real-time color switching, an interactive collection and a locally saved shopping bag. The experience uses WebGL for nail rendering with a Canvas fallback; checkout is a demonstration only.',tech:'HTML5, CSS3, JavaScript, WebGL, Canvas, Web Animations API',focus:'Cinematic product transitions, virtual shade previews, responsive e-commerce, local shopping bag',theme:'aurela',color:'#e4b7c1',hi:'#b57083',bg:'#834355',window:'#542239',text:'#fff1ed'},
  {title:'FORMÉ STUDIO',slug:'forme-studio',type:'React · Fashion e-commerce',summary:'An interactive streetwear showroom where shoppers can explore complete looks or browse individual pieces on a clothing rail.',description:'I built a swipeable lookbook that brings each outfit into focus as the models move along a curved path. Shoppers can pull a garment forward from the rail, inspect the fabric, select a size and try the demo checkout. The wishlist and bag persist between visits in local storage.',tech:'React, Vite, Tailwind CSS, Framer Motion, Lucide React, Web Animations API',focus:'Touch navigation, depth-based animation, product transitions and shopping interactions',theme:'forme',color:'#c7c2b5',hi:'#989d83',bg:'#535b4f',window:'#30382e',text:'#fffaf0'},
  {title:'VANTA',slug:'vanta',type:'Three.js · E-commerce',summary:'A 3D sneaker showroom where visitors can browse an illuminated sneaker wall and inspect each shoe from every angle.',description:'I built a virtual sneaker wall with 12 product concepts. Select a pair to bring it into the spotlight, rotate it, switch colorways and compare the side, heel and sole. The store includes search, category filters, a wishlist, size selection and a shopping bag with simulated checkout.',tech:'React, Three.js, WebGL, Vite, Tailwind CSS, Lucide React',focus:'Interactive 3D rendering, real-time material changes, touch controls and product navigation',theme:'vanta',color:'#f4a16d',hi:'#ff752b',bg:'#543525',window:'#201c1a',text:'#fff4eb'}
,
  {title:'CASE 404',slug:'case-404',type:'Three.js · Interactive Game',summary:'A cinematic detective mystery set in a rain-soaked hotel, with a fully interactive 3D investigation.',description:'Explore a detective office, inspect confidential files, reveal hidden UV ink, match fingerprints, connect evidence with red strings and unlock a mechanical vault. Reconstruct the timeline and submit a final typewritten accusation. The experience includes 24 clues, saved progress, touch controls and a reduced-motion mode.',tech:'JavaScript, Three.js, WebGL, GSAP, HTML5 Canvas, Web Audio API, CSS3',focus:'Cinematic 3D camera choreography, interactive forensic tools, puzzle logic and responsive design',theme:'case404',color:'#e4c28a',hi:'#be8a51',bg:'#483023',window:'#171513',text:'#fff1d2'},
  {title:'FRAME — Virtual Art Gallery',slug:'frame-art-gallery',type:'Three.js · Virtual Museum',summary:'An immersive 3D art museum with interactive paintings, sculptures and guided exhibitions.',description:'Explore themed museum halls using keyboard or touch navigation, inspect historic paintings with zoom and discovery hotspots, and rotate sculptures in a dedicated studio with adjustable materials and lighting. Guided tours, a museum passport, saved artworks and personal notes extend the experience. An accessible 2D exhibition is available for devices without WebGL.',tech:'React, Three.js, WebGL, Vite, Tailwind CSS, Lucide React',focus:'Immersive 3D environments, A* pathfinding, responsive touch navigation, dynamic camera framing and accessibility',theme:'frame',color:'#dac7a4',hi:'#b49a65',bg:'#484138',window:'#242321',text:'#f5f2eb'},
  {title:'LUXE — Beyond Driving',slug:'luxe-beyond-driving',type:'Three.js · Automotive Configurator',summary:'A cinematic sports-car configurator with customizable finishes, virtual showrooms and a simulated test drive.',description:'An independent automotive concept featuring a licensed Ferrari 458 Italia reference model, custom paint, wheels, calipers and interior finishes, camera transitions, engineering views, a performance launch simulator, virtual test drive, photography studio and a EUR configuration summary. WebGL 2 is required for interactive 3D; the overview has a static fallback. Vehicle specifications and prices are fictional.',tech:'JavaScript, Three.js, WebGL 2, GSAP, Tailwind CSS, HTML5, Web Audio API',focus:'Cinematic automotive presentation, real-time material customization, camera choreography, responsive controls and 3D rendering',theme:'luxe',color:'#f49a7e',hi:'#eb634b',bg:'#4a302c',window:'#191b20',text:'#fff2ec'},
  {title:'ORBIT — Beyond Our World',slug:'orbit-beyond-our-world',type:'Three.js · Interactive Space Explorer',summary:'A cinematic solar system explorer with interactive planet journeys, spacecraft flight and surface expeditions.',description:'A procedural solar system experience with the Sun, eight planets, the Moon and Pluto. Explore planetary facts and hotspots, control orbital simulation, fly a spacecraft manually or with autopilot, and walk across simulated Mars, Moon and Mercury terrain to discover mission beacons. Responsive pointer and joystick controls, local mission progress, custom GLSL shaders and synthesized ambient audio support the experience. WebGL is required for 3D flight and surface walking; an interactive Canvas 2D explorer is available when WebGL is unavailable.',tech:'HTML5, CSS3, JavaScript, Three.js, WebGL, GLSL, Canvas 2D, Web Audio API',focus:'Cinematic camera transitions, procedural planet rendering, spacecraft controls, terrain exploration and responsive interaction',theme:'orbit',color:'#9ac9f5',hi:'#658cc3',bg:'#263c5c',window:'#081322',text:'#edf5ff'},

  {title:'AUREON — Above the Ordinary',slug:'aureon',type:'React · Three.js · Architecture',summary:'An immersive 54-floor skyscraper explorer with individually selectable windows, distinct residence layouts and dedicated rooftop and entrance spaces.',description:'AUREON is an interactive architectural concept with 2,160 selectable façade panes, six residence typologies and mirrored unit variations. Enter furnished residences, explore the rooftop sky club and double-height lobby, and use room navigation and interactive furniture and lighting controls. The 3D experience uses WebGL; the non-WebGL fallback offers an illustrated tower and unit-specific interactive floor plans.',tech:'React, Three.js, WebGL, Vite, JavaScript, CSS3, glTF/GLB, PBR materials',focus:'Cinematic camera transitions, window raycasting, architectural geometry, real-time lighting, collision-aware room navigation and touch controls',theme:'aureon',color:'#c6b79c',hi:'#c39f68',bg:'#263c48',window:'#152733',text:'#f7efdf'},
].map(p=>({...p,site:p.site||'https://wardasanam.github.io/'+p.slug+'/',repo:'https://github.com/wardasanam/'+p.slug}));
const experience=[
  {period:'Feb 2023 – Oct 2023',title:'Front-End Developer',organisation:'Zelantic · Würzburg',description:'Developed secure interactive web applications and custom UI libraries to boost productivity.'},
  {period:'Jun 2022 – Jan 2023',title:'Website Management',organisation:'JMU Würzburg',description:'SEO optimisation and TYPO3 template development for university portals.'},
  {period:'2019 – 2022',title:'Freelance Web Developer',organisation:'Self-employed · Remote',description:'Delivered custom web solutions and front-end development for international clients.'}
];
const education=[{period:'2022 – Present',title:'Master’s in Computer Science',organisation:'JMU Würzburg',description:''},{period:'2015 – 2019',title:'BS Information Technology',organisation:'Arid Agriculture University',description:''}];
const skills=['JavaScript (ES6+)','TypeScript','React.js','Next.js','HTML5','CSS3','SASS/SCSS','Tailwind CSS','Styled Components','Material UI','Chakra UI','Framer Motion','Redux','Context API','Zustand','React Query','Node.js','Express.js','Firebase','Supabase','GraphQL','REST API','Git/GitHub','Webpack','Vite','Jest','Cypress','React Testing Library','Three.js','WebGL','Responsive Design','Web Accessibility','Figma','Adobe XD','Vercel','Netlify','Storybook','PWA','SEO','Performance Optimization'];

// Screens captured from the actual public projects; mock/demo states are labelled.
const galleryScreens = {
  "aureon": [
    ["aureon-exterior.jpg", "Tower exterior and floor selector · illustrated fallback", 1363, 936],
    ["aureon-penthouse.jpg", "Level 50 sky penthouse · interactive floor-plan fallback", 1363, 936],
    ["aureon-rooftop.jpg", "Level 52 rooftop sky club · interactive floor-plan fallback", 1363, 936],
    ["aureon-lobby.jpg", "Grand entrance and concierge layout · interactive floor-plan fallback", 1363, 936]
  ],
  "orbit-beyond-our-world": [
  [
    "orbit-beyond-our-world.jpg",
    "Earth landing and title · Canvas fallback",
    1363,
    936
  ],
  [
    "orbit-beyond-our-world-2.jpg",
    "Interactive solar system map · Canvas fallback",
    1363,
    936
  ],
  [
    "orbit-beyond-our-world-3.jpg",
    "Saturn ring detail and facts · Canvas fallback",
    1363,
    936
  ],
  [
    "orbit-beyond-our-world-4.jpg",
    "Mars planet detail and facts · Canvas fallback",
    1363,
    936
  ]
],
  "luxe-beyond-driving": [
    ["luxe-beyond-driving.jpg","Automotive landing page · static preview",1348,926],
    ["luxe-beyond-driving-2.jpg","Scroll-driven aerodynamics overview · static preview",1348,926],
    ["luxe-beyond-driving-3.jpg","Personal configuration overview · static preview",1348,926]
  ],

  "frame-art-gallery": [
    ["frame-art-gallery.jpg","Accessible 2D exhibition catalogue",1363,936],
    ["frame-art-gallery-2.jpg","Artwork inspection with zoom, facts and audio guide",1363,936],
    ["frame-art-gallery-3.jpg","Interactive discovery hotspot and personal notes",1363,936],
    ["frame-art-gallery-4.jpg","Museum passport and sample visitor progress",1363,936]
  ],
  "case-404": [
    ["case-404.jpg","Cinematic opening and classified case file",1280,800],
    ["case-404-2.jpg","Detective office and mechanical filing cabinet",1280,800],
    ["case-404-3.jpg","Interactive forensic magnifying glass",1280,800],
    ["case-404-4.jpg","Evidence board and red-string connections",1280,800]
  ],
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
  "lofi-the-quiet-room": [
    ["lofi-the-quiet-room.jpg", "Rainy Tokyo bedroom · cinematic view", 1363, 936],
    ["lofi-the-quiet-room-2.jpg", "Snowfall changes the window scenery · cinematic view", 1363, 936],
    ["lofi-the-quiet-room-3.jpg", "Enchanted Library and Pomodoro focus timer · cinematic view", 1363, 936],
    ["lofi-the-quiet-room-4.jpg", "Japanese Sakura Retreat at sunset · cinematic view", 1363, 936]
  ],
  "spill-the-tea": [
    [
      "spill-the-tea.jpg",
      "Previous version · Cyber Acid feed",
      1363,
      936
    ],
    [
      "spill-the-tea-2.jpg",
      "Previous version · Animated sticker library",
      1363,
      936
    ],
    [
      "spill-the-tea-3.jpg",
      "Previous version · Poll creator",
      1363,
      936
    ],
    [
      "spill-the-tea-4.jpg",
      "Previous version · Anime Lo-Fi feed",
      1363,
      936
    ]
  ],
};

