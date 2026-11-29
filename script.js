const I18N = {
  fr: {
    'nav.about': 'À propos',
    'nav.skills': 'Compétences',
    'nav.experience': 'Expérience',
    'nav.projects': 'Projets',
    'nav.contact': 'Contact',
    heroTitleA: 'Des logiciels ',
    heroTitleB: 'propres et durables.',
    heroSub: '21 projets, du jeu Unity aux chatbots IA en local. C#, Java, Python, Kotlin, Dart, TypeScript et PHP.',
    ctaProjects: 'Voir les projets',
    ctaCv: 'Télécharger le CV',
    available: 'Disponible pour projets',
    aboutBody: 'Ingénieur logiciel diplômé de la HE-Arc Neuchâtel, à la recherche d’un premier poste en développement. Curieux et rigoureux, j’aime décortiquer un problème, choisir la bonne abstraction et livrer du code lisible. Je fais actuellement mon service civil au PV-Lab de l’EPFL, où je maintiens et fais évoluer une plateforme de monitoring photovoltaïque, et je développe en freelance avec un collègue (Coconut). De la ligne de commande aux API web, je construis des outils qui durent.',
    seeAllMore: 'Voir les 21 projets',
    seeAllLess: 'Réduire',
    contactTitle: 'Travaillons ensemble.',
    contactSub: 'Ouvert aux opportunités et aux collaborations.',
    statProjects: 'Projets',
    statLangs: 'Langages',
    statYears: 'Années',
    modalStack: 'Technologies',
    linkGithub: 'Voir sur GitHub',
    linkSite: 'Voir le site',
  },
  en: {
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    heroTitleA: 'Clean software, ',
    heroTitleB: 'built to last.',
    heroSub: '21 projects, from Unity games to local AI chatbots. C#, Java, Python, Kotlin, Dart, TypeScript and PHP.',
    ctaProjects: 'View projects',
    ctaCv: 'Download CV',
    available: 'Open to work',
    aboutBody: 'A software engineer with a degree from HE-Arc Neuchâtel, looking for a first developer position. Curious and rigorous, I like breaking a problem down, picking the right abstraction and shipping readable code. I am currently doing my civilian service at EPFL’s PV-Lab, where I maintain and extend a photovoltaic monitoring platform, and I work as a freelance developer with a colleague (Coconut). From command line to web APIs, I build tools that last.',
    seeAllMore: 'View all 21 projects',
    seeAllLess: 'Show less',
    contactTitle: 'Let’s work together.',
    contactSub: 'Open to opportunities and collaborations.',
    statProjects: 'Projects',
    statLangs: 'Languages',
    statYears: 'Years',
    modalStack: 'Technologies',
    linkGithub: 'View on GitHub',
    linkSite: 'Visit the site',
  },
};

const SKILLS = [
  { name: { fr: 'Langages', en: 'Languages' }, items: ['C#', 'Java', 'Python', 'Kotlin', 'Dart', 'PHP', 'JavaScript', 'TypeScript', 'SQL'] },
  { name: { fr: 'Frameworks', en: 'Frameworks' }, items: ['Unity', 'Spring Boot', 'Django', 'Flask', 'Laravel', 'Vue.js', 'React', 'Electron'] },
  { name: { fr: 'Outils', en: 'Tools' }, items: ['Git', 'Docker', 'Kubernetes', 'GitLab CI/CD', 'Grafana', 'PostgreSQL', 'Raspberry Pi', 'Arduino', 'Blockchain', 'LangChain'] },
];

const STRIPES = [
  'repeating-linear-gradient(45deg,#1d1a26,#1d1a26 9px,#231f2f 9px,#231f2f 18px)',
  'repeating-linear-gradient(45deg,#1a2226,#1a2226 9px,#20282c 9px,#20282c 18px)',
  'repeating-linear-gradient(45deg,#221d1a,#221d1a 9px,#28221e 9px,#28221e 18px)',
  'repeating-linear-gradient(45deg,#1a2020,#1a2020 9px,#202727 9px,#202727 18px)',
  'repeating-linear-gradient(45deg,#20191d,#20191d 9px,#261e22 9px,#261e22 18px)',
  'repeating-linear-gradient(45deg,#1c1e26,#1c1e26 9px,#22252f 9px,#22252f 18px)',
  'repeating-linear-gradient(45deg,#1a1f1a,#1a1f1a 9px,#20261f 9px,#20261f 18px)',
];

const ICONS = {
  invoice: '<path d="M6 2h9l3 3v17H6z"/><path d="M15 2v3h3"/><line x1="9" y1="9" x2="16" y2="9"/><line x1="9" y1="13" x2="16" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 3 2.5 15 0 18"/><path d="M12 3c-2.5 3-2.5 15 0 18"/>',
  quill: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M15 5l3 3"/><circle cx="19" cy="18" r="1.3"/><path d="M20.3 18V8"/>',
  chat: '<path d="M4 5h16v11H9l-4 4v-4H4z"/><circle cx="9" cy="10" r="1"/><circle cx="12" cy="10" r="1"/><circle cx="15" cy="10" r="1"/>',
  shield: '<path d="M12 3l7 3v6c0 5-3.5 7.5-7 9-3.5-1.5-7-4-7-9V6z"/><circle cx="12" cy="11" r="2.3"/><path d="M12 9.7v2.6M10.8 11h2.4"/>',
  cloud: '<path d="M7 18a4 4 0 010-8 5 5 0 019.6-1.5A4 4 0 0118 18H7z"/><path d="M13 13l-2 4h2l-2 4"/>',
  bulb: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 00-3 11c.6.5 1 1.3 1 2h4c0-.7.4-1.5 1-2a6 6 0 00-3-11z"/>',
  briefcase: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2"/><path d="M3 13h18"/>',
  hand: '<path d="M8 13V5a1.5 1.5 0 013 0v6"/><path d="M11 11V4a1.5 1.5 0 013 0v7"/><path d="M14 11V5a1.5 1.5 0 013 0v8"/><path d="M17 13v-3a1.5 1.5 0 013 0v6c0 4-2.5 7-7 7s-6-2-7.5-5L4 14.5a1.4 1.4 0 012-2L8 14"/>',
  soundwave: '<path d="M4 12h2M8 8v8M12 5v14M16 8v8M20 12h-2"/>',
  clapper: '<path d="M3 9l1.5-4h14L20 9"/><rect x="3" y="9" width="18" height="11" rx="1"/><path d="M6 5l2 4M11 5l2 4M16 5l2 4"/>',
  pin: '<path d="M12 21s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.3"/>',
  footprint: '<ellipse cx="10" cy="15" rx="3" ry="5"/><circle cx="9" cy="7" r="1.1"/><circle cx="12" cy="6" r="0.9"/><circle cx="14.3" cy="7" r="0.8"/>',
  feather: '<path d="M20 4c-6 0-11 3-13 9-1 3 0 6 3 7 1-4 3-6 6-7-2 3-2 5-1 7 3-1 5-4 5-8 0-2 0-6 0-8z"/>',
  pacman: '<path d="M12 12L20 8A9 9 0 1012 21z"/><circle cx="14" cy="8" r="1"/>',
  cap: '<path d="M12 4L2 9l10 5 10-5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>',
  tree: '<circle cx="12" cy="5" r="1.8"/><circle cx="6" cy="12" r="1.8"/><circle cx="18" cy="12" r="1.8"/><circle cx="3" cy="19" r="1.5"/><circle cx="9" cy="19" r="1.5"/><path d="M10.8 6.3L7.2 10.7M13.2 6.3l3.6 4.4M6 13.8V17M9 13.8L9 17"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z"/>',
  curve: '<path d="M4 20V4M4 20h16"/><path d="M6 16c2-6 4-9 6-9s3 5 6 9"/>',
  swords: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
  book: '<path d="M6 4h12v17l-6-3-6 3z"/>',
};

function iconSvg(key, size) {
  const s = size || 34;
  return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${ICONS[key] || ''}</svg>`;
}

// Build the project image area; falls back to gradient + icon if the image is missing.
function buildShot(p, isModal) {
  const shot = el('div', isModal ? 'modal-shot' : 'project-shot');
  const img = document.createElement('img');
  img.src = `assets/proj_${p.id}.jpg`;
  img.alt = p.title[currentLang];
  img.loading = 'lazy';
  img.decoding = 'async';
  img.addEventListener('error', () => {
    shot.classList.add('shot-fallback');
    shot.style.background = STRIPES[PROJECTS.indexOf(p) % STRIPES.length];
    shot.innerHTML = iconSvg(p.icon, isModal ? 56 : 34);
  });
  shot.append(img);
  return shot;
}

const PROJECTS = [
  {
    id: 'coconutstudio', featured: false, year: '2026', icon: 'invoice',
    title: { fr: 'Coconut — Portail client', en: 'Coconut — Client Portal' },
    desc: { fr: 'Portail métier qui suit un client du premier contact jusqu’à la facture : devis, projets, jalons et factures en PDF.', en: 'Business portal tracking a client from first contact to final invoice: quotes, projects, milestones and PDF invoices.' },
    context: { fr: 'Activité freelance menée à Neuchâtel avec Timoteo Piaget', en: 'Freelance work in Neuchâtel with Timoteo Piaget' },
    long: { fr: 'Outil interne de Coconut, mon activité freelance, couvrant tout le cycle client : demandes entrantes, catalogue de prestations, génération de devis et factures en PDF envoyés par email, suivi de projets avec jalons, et maintenances. Le back-end est en PHP natif (sans framework) avec authentification par sessions et hachage Argon2id ; le front-end utilise React chargé directement dans le navigateur (sans bundler). La base MySQL est partagée avec le site vitrine public.', en: 'The internal tool of Coconut, my freelance activity, covering the full client lifecycle: incoming requests, a service catalog, PDF quote and invoice generation sent by email, project tracking with milestones, and maintenance follow-up. The back-end is framework-free PHP with session-based auth and Argon2id hashing; the front-end runs React loaded directly in the browser (no bundler). The MySQL database is shared with the public showcase site.' },
    tags: ['PHP', 'React', 'MySQL'],
    stack: ['PHP 8.1+ (sans framework)', 'React 18', 'MySQL/MariaDB', 'PHPMailer', 'DomPDF', 'Argon2id'],
  },
  {
    id: 'coconutwebsite', featured: true, year: '2026', icon: 'globe',
    title: { fr: 'Coconut — Site vitrine', en: 'Coconut — Showcase Site' },
    desc: { fr: 'Site vitrine avec formulaire de devis sécurisé : anti-spam, rate limiting et emails automatiques.', en: 'Showcase site with a secure quote-request form: anti-spam, rate limiting and automatic emails.' },
    context: { fr: 'Activité freelance menée à Neuchâtel avec Timoteo Piaget', en: 'Freelance work in Neuchâtel with Timoteo Piaget' },
    long: { fr: 'Vitrine publique de Coconut avec visuels 3D interactifs et formulaire de demande de devis. L’API PHP applique une validation stricte, un anti-spam par honeypot, un rate limiting par IP et des en-têtes de sécurité, avec confirmation par email au client et notification à l’équipe. Les leads collectés alimentent ensuite le portail client Coconut.', en: 'Coconut’s public showcase site with interactive 3D visuals and a quote-request form. The PHP API enforces strict validation, honeypot anti-spam, per-IP rate limiting and security headers, sending a confirmation email to the client and a notification to the team. Collected leads then feed into the Coconut client portal.' },
    tags: ['PHP', 'React', 'Sécurité'],
    stack: ['PHP 8.1+', 'React 18 (in-browser)', 'MySQL/MariaDB', 'PDO', 'model-viewer (3D)'],
    link: { type: 'site', url: 'https://coconut-it.ch' },
  },
  {
    id: 'musicmaker', featured: false, year: '2026', icon: 'quill',
    title: { fr: 'Vers', en: 'Vers' },
    desc: { fr: 'Carnet d’écriture de paroles pour Windows, 100% local, avec métadonnées et structure détectée automatiquement.', en: 'A 100% local Windows lyrics notebook, with metadata and automatic structure detection.' },
    context: { fr: 'Projet personnel — application de bureau', en: 'Personal project — desktop app' },
    long: { fr: 'Application de bureau Electron pensée comme un carnet pour écrire des paroles de chansons, tout en gardant le contexte musical (instrumental, lien YouTube, BPM, tonalité). L’éditeur CodeMirror détecte et colore automatiquement la structure (couplet, refrain, pont) via des marqueurs texte reconnus en français et en anglais, avec sauvegarde automatique après 2 secondes d’inactivité. Tout est stocké localement dans une base SQLite (sql.js, sans dépendance native), avec des sauvegardes horodatées automatiques — aucune donnée ne quitte la machine.', en: 'An Electron desktop app designed as a notebook for writing song lyrics while keeping the musical context close (instrumental, YouTube link, BPM, key). The CodeMirror editor automatically detects and highlights structure (verse, chorus, bridge) via text markers recognized in French and English, with auto-save after 2 seconds of inactivity. Everything is stored locally in a SQLite database (sql.js, no native dependency), with automatic timestamped backups — no data ever leaves the machine.' },
    tags: ['Electron', 'React', 'TypeScript'],
    stack: ['Electron', 'React', 'TypeScript', 'CodeMirror 6', 'sql.js (SQLite)', 'electron-vite', 'electron-builder'],
  },
  {
    id: 'lolaichat', featured: false, year: '2026', icon: 'chat',
    title: { fr: 'LoL AI Chat', en: 'LoL AI Chat' },
    desc: { fr: 'Chatbot expert League of Legends tournant 100% en local, avec RAG sur les données officielles de Riot Games.', en: 'League of Legends expert chatbot running 100% locally, using RAG over official Riot Games data.' },
    context: { fr: 'Projet personnel — exploration du RAG en local', en: 'Personal project — exploring local RAG' },
    long: { fr: 'Chatbot qui répond aux questions sur League of Legends sans qu’aucune donnée ne quitte la machine : un LLM local (Mistral via Ollama) interroge une base vectorielle ChromaDB alimentée par les données officielles de Riot (API DataDragon), via une chaîne RAG construite avec LangChain. L’ingestion se relance à chaque nouveau patch pour garder les données à jour, et l’interface Streamlit conserve l’historique de conversation.', en: 'A chatbot that answers League of Legends questions without any data leaving the machine: a local LLM (Mistral via Ollama) queries a ChromaDB vector store built from Riot’s official data (DataDragon API), through a RAG pipeline built with LangChain. Ingestion reruns on every new patch to keep data current, and the Streamlit interface keeps conversation history.' },
    tags: ['Python', 'LangChain', 'RAG'],
    stack: ['Python', 'LangChain', 'Ollama (Mistral)', 'ChromaDB', 'Streamlit', 'Riot DataDragon API'],
    link: { type: 'github', url: 'https://github.com/basket6425/lol-ai-chat' },
  },
  {
    id: 'lolmanager', featured: true, year: '2025', icon: 'shield',
    title: { fr: 'LoL Manager Web3', en: 'LoL Manager Web3' },
    desc: { fr: 'Jeu de gestion façon Football Manager pour League of Legends, avec économie Web3 : NFT de joueurs et token ERC-20 sur Ethereum.', en: 'Football Manager–style team management game for League of Legends, with a Web3 economy: player NFTs and an ERC-20 token on Ethereum.' },
    context: { fr: 'Projet de Bachelor — HE-Arc Neuchâtel', en: 'Bachelor’s thesis — HE-Arc Neuchâtel' },
    long: { fr: 'Le joueur incarne un coach qui constitue son équipe, organise des drafts et simule des matchs pour remporter la saison. Le jeu intègre une économie Web3 complète : un token fongible ERC-20 ($LOLCoachCoin) pour les transactions et des NFT ERC-721 pour les joueurs rares, avec mint et transferts gérés via le SDK Thirdweb et connexion au wallet (Metamask/WalletConnect). Le backend Node.js/Express expose une API REST connectée à MongoDB Atlas, et les métadonnées des NFT sont stockées de façon décentralisée sur IPFS.', en: 'The player takes on the role of a coach who builds a team, runs drafts and simulates matches to win the season. The game features a full Web3 economy: a fungible ERC-20 token ($LOLCoachCoin) for transactions and ERC-721 NFTs for rare players, with minting and transfers handled through the Thirdweb SDK and wallet connections (Metamask/WalletConnect). A Node.js/Express backend exposes a REST API backed by MongoDB Atlas, and NFT metadata is stored in a decentralized way on IPFS.' },
    tags: ['Unity', 'C#', 'Web3'],
    stack: ['Unity', 'C#', 'Node.js', 'Express', 'MongoDB Atlas', 'Ethereum', 'Thirdweb SDK', 'IPFS'],
    link: { type: 'github', url: 'https://github.com/basket6425/lol-manager' },
  },
  {
    id: 'meteoplus', featured: false, year: '2025', icon: 'cloud',
    title: { fr: 'MeteoPlus', en: 'MeteoPlus' },
    desc: { fr: 'Deux microservices Spring Boot pour la météo et les alertes, sécurisés en OAuth2/Keycloak avec messagerie JMS.', en: 'Two Spring Boot microservices for weather data and alerts, secured with OAuth2/Keycloak and JMS messaging.' },
    context: { fr: 'Cours JEE-Spring — HE-Arc', en: 'JEE-Spring course — HE-Arc' },
    long: { fr: 'Application distribuée composée de deux microservices Spring Boot : meteo-service consulte la météo actuelle via l’API OpenWeatherMap et gère les villes favorites, tandis que stat-service reçoit et stocke les alertes météo. Les deux communiquent en synchrone (REST) et en asynchrone (JMS via ActiveMQ). La sécurité est assurée par OAuth2/Keycloak, l’API est documentée avec Swagger, et des tests unitaires couvrent les contrôleurs avec MockMvc.', en: 'A distributed application made of two Spring Boot microservices: meteo-service fetches current weather via the OpenWeatherMap API and manages favorite cities, while stat-service receives and stores weather alerts. The two communicate both synchronously (REST) and asynchronously (JMS via ActiveMQ). Security is handled with OAuth2/Keycloak, the API is documented with Swagger, and unit tests cover the controllers with MockMvc.' },
    tags: ['Java', 'Spring Boot', 'Keycloak'],
    stack: ['Java 17', 'Spring Boot', 'Maven', 'ActiveMQ (JMS)', 'Keycloak (OAuth2)', 'OpenWeatherMap API', 'H2', 'Swagger'],
  },
  {
    id: 'ne128', featured: false, year: '2025', icon: 'bulb',
    title: { fr: 'Salle de classe NE128', en: 'NE128 Classroom' },
    desc: { fr: 'Salle de classe interactive en Unity : lumières, chaise, zone de danse et souris animée avec pathfinding NavMesh.', en: 'Interactive Unity classroom: lights, seating interaction, a dance zone and an animated mouse using NavMesh pathfinding.' },
    context: { fr: 'Cours 3292.2 Infographie Unity — HE-Arc Neuchâtel', en: '3292.2 Unity Computer Graphics course — HE-Arc Neuchâtel' },
    long: { fr: 'Simulation 3D d’une salle de classe de la HE-Arc, entièrement meublée avec des collisions physiques. Le joueur peut allumer/éteindre les lampes (matériaux à émission dynamique), s’asseoir sur une chaise avec animation dédiée, et activer une zone de danse déclenchant musique et animations. Une souris animée se déplace aléatoirement dans la salle via un système de NavMesh, avec un son déclenché si le joueur s’approche.', en: 'A 3D simulation of an actual HE-Arc classroom, fully furnished with physical collisions. The player can switch lamps on/off (materials with dynamic emission), sit on a chair with a dedicated animation, and trigger a dance zone with music and animations. An animated mouse wanders the room using a NavMesh system, playing a sound when the player gets close.' },
    tags: ['Unity', 'C#', '3D'],
    stack: ['Unity', 'C#', 'NavMesh AI', 'Animator', 'AudioSource'],
    link: { type: 'github', url: 'https://github.com/basket6425/SalleNE128' },
  },
  {
    id: 'providedservices', featured: true, year: '2025', icon: 'briefcase',
    title: { fr: 'Provided Services', en: 'Provided Services' },
    desc: { fr: 'Plateforme Laravel où des clients publient des annonces et des prestataires postulent, avec pipeline CI/CD complet.', en: 'Laravel platform where clients post job listings and providers apply, with a full CI/CD pipeline.' },
    context: { fr: 'Cours développement web — HE-Arc (équipe de 3)', en: 'Web development course — HE-Arc (team of 3)' },
    long: { fr: 'Application où des clients publient des annonces pour trouver des prestataires, qui peuvent postuler ; les clients acceptent ou refusent les candidatures, avec envoi automatique d’un email de confirmation. Le projet intègre une pipeline CI/CD GitLab complète : tests PHPUnit, génération de documentation avec phpDocumentor, packaging et build d’image Docker via Kaniko publiée sur le registre GitLab. Un docker-compose reproduit l’environnement à 3 tiers (Laravel, Nginx, MySQL) en local.', en: 'An app where clients post job listings to find service providers, who can apply; clients then accept or reject applications, triggering an automatic confirmation email. The project ships with a full GitLab CI/CD pipeline: PHPUnit tests, documentation generation with phpDocumentor, and Docker image packaging via Kaniko published to the GitLab registry. A docker-compose file reproduces the 3-tier environment (Laravel, Nginx, MySQL) locally.' },
    tags: ['Laravel', 'Vue.js', 'Docker'],
    stack: ['PHP 8.1', 'Laravel', 'Vue.js', 'MySQL', 'GitLab CI/CD', 'Docker', 'Nginx', 'Kaniko'],
    link: { type: 'github', url: 'https://github.com/basket6425/ProvidedServices' },
  },
  {
    id: 'interactivwebcam', featured: false, year: '2025', icon: 'hand',
    title: { fr: 'Interactiv Webcam', en: 'Interactiv Webcam' },
    desc: { fr: 'Contrôle d’un lecteur vidéo (local ou YouTube) par gestes de la main, détectés en temps réel via la webcam.', en: 'Controls a video player (local or YouTube) with hand gestures detected in real time via webcam.' },
    context: { fr: 'Cours de traitement d’image — HE-Arc', en: 'Image processing course — HE-Arc' },
    long: { fr: 'Permet de contrôler un lecteur vidéo sans contact grâce à la reconnaissance de gestes de la main via la webcam (OpenCV + MediaPipe). En mode local (PyQt5 + VLC), des gestes précis pilotent lecture/pause, volume et navigation. Une extension Chrome couplée à un serveur Flask local permet le même contrôle directement sur YouTube, en injectant un script JS sur la page.', en: 'Lets the user control a video player hands-free through webcam hand-gesture recognition (OpenCV + MediaPipe). In local mode (PyQt5 + VLC), specific gestures drive play/pause, volume and navigation. A companion Chrome extension paired with a local Flask server enables the same control directly on YouTube by injecting a JS script into the page.' },
    tags: ['Python', 'OpenCV', 'MediaPipe'],
    stack: ['Python 3.11', 'OpenCV', 'MediaPipe', 'PyQt5', 'python-vlc', 'Flask', 'JavaScript'],
    link: { type: 'github', url: 'https://github.com/basket6425/interactivWebcam' },
  },
  {
    id: 'screamkong', featured: false, year: '2025', icon: 'soundwave',
    title: { fr: 'ScreamKong', en: 'ScreamKong' },
    desc: { fr: 'Jeu mobile où la voix du joueur contrôle un singe : parler pour avancer, crier pour sauter.', en: 'Mobile game where the player’s voice controls a monkey: speak to move, scream to jump.' },
    context: { fr: 'Jeu mobile inspiré de Chicken Scream', en: 'Mobile game inspired by Chicken Scream' },
    long: { fr: 'Le joueur contrôle un singe uniquement avec sa voix : parler doucement le fait avancer, crier le fait sauter par-dessus les obstacles. Le jeu inclut un système de score basé sur la distance parcourue, une sauvegarde locale des meilleurs scores et un support multilingue.', en: 'The player controls a monkey using only their voice: speaking softly makes it walk, screaming makes it jump over obstacles. The game includes a distance-based scoring system, local high-score persistence and multi-language support.' },
    tags: ['Flutter', 'Dart', 'Audio'],
    stack: ['Flutter', 'Dart', 'Microphone audio input'],
    link: { type: 'github', url: 'https://github.com/basket6425/ScreamKong' },
  },
  {
    id: 'cinearc', featured: true, year: '2025', icon: 'clapper',
    title: { fr: 'Ciné-Arc', en: 'Ciné-Arc' },
    desc: { fr: 'Plateforme de réservation de cinéma : films via l’API TMDB, paiement Stripe et billets envoyés par email.', en: 'Cinema booking platform: movies via the TMDB API, Stripe payments and tickets sent by email.' },
    context: { fr: 'Cours 3255.2 Développement web 2 — HE-Arc (équipe de 4)', en: '3255.2 Web Development 2 course — HE-Arc (team of 4)' },
    long: { fr: 'Plateforme de réservation de séances de cinéma : consultation des films en salle (données récupérées via l’API TMDB), réservation de places, panier interactif, paiement en ligne via Stripe et envoi des billets par email. Un tableau de bord admin permet de gérer films, salles et horaires. Les tâches périodiques (récupération des films TMDB) sont automatisées avec Celery et Redis.', en: 'A cinema booking platform: browsing movies currently showing (data pulled from the TMDB API), seat reservation, an interactive cart, Stripe online payments and email ticket delivery. An admin dashboard manages movies, rooms and showtimes. Periodic tasks (fetching TMDB movies) are automated with Celery and Redis.' },
    tags: ['Django', 'Vue.js', 'Stripe'],
    stack: ['Python', 'Django', 'Django REST Framework', 'Celery', 'Redis', 'Vue.js 3', 'PostgreSQL', 'Stripe', 'TMDB API'],
    link: { type: 'github', url: 'https://github.com/basket6425/Cine-Arc' },
  },
  {
    id: 'poi', featured: true, year: '2025', icon: 'pin',
    title: { fr: 'Points d’intérêt touristiques', en: 'Tourist Points of Interest' },
    desc: { fr: 'API REST Spring Boot pour gérer des lieux touristiques : validation par un admin, notation et pagination.', en: 'Spring Boot REST API for managing tourist places: admin validation, ratings and pagination.' },
    context: { fr: 'Cours JeeSpring — HE-Arc', en: 'JeeSpring course — HE-Arc' },
    long: { fr: 'API REST pour gérer des lieux d’intérêt touristique avec deux rôles : utilisateur et administrateur. Les administrateurs valident ou rejettent les lieux proposés ; les utilisateurs notent les lieux validés. L’API expose la pagination et le tri des résultats, avec une base H2 configurable en mémoire ou persistante.', en: 'A REST API for managing tourist points of interest with two roles: user and administrator. Administrators validate or reject proposed places; users rate validated places. The API exposes pagination and sorting, backed by an H2 database configurable as in-memory or persistent.' },
    tags: ['Java', 'Spring Boot', 'REST'],
    stack: ['Java 17', 'Spring Boot', 'Maven', 'H2'],
    link: { type: 'github', url: 'https://github.com/basket6425/PointInteretTouristiques' },
  },
  {
    id: 'dailydo', featured: false, year: '2025', icon: 'footprint',
    title: { fr: 'DailyDo', en: 'DailyDo' },
    desc: { fr: 'Application Android de suivi des pas avec objectifs, statistiques hebdomadaires et notifications.', en: 'Android step-tracking app with goals, weekly statistics and notifications.' },
    context: { fr: 'Cours de développement mobile — HE-Arc', en: 'Mobile development course — HE-Arc' },
    long: { fr: 'Application Android de suivi de pas quotidiens : mesure via le capteur Step Counter, définition d’objectifs journaliers et hebdomadaires, statistiques visuelles par semaine, notifications à l’atteinte des objectifs et sauvegarde locale via Room. L’interface, en Jetpack Compose, est disponible en français et en anglais.', en: 'An Android app for tracking daily steps: measured via the Step Counter sensor, with daily/weekly goal-setting, weekly visual statistics, goal-reached notifications and local persistence via Room. The Jetpack Compose interface is available in French and English.' },
    tags: ['Kotlin', 'Jetpack Compose'],
    stack: ['Kotlin', 'Jetpack Compose', 'Room', 'Dagger Hilt', 'SensorManager', 'Material3'],
    link: { type: 'github', url: 'https://github.com/basket6425/DailyDo' },
  },
  {
    id: 'flutterproject', featured: false, year: '2025', icon: 'feather',
    title: { fr: 'Flutter Project', en: 'Flutter Project' },
    desc: { fr: 'Application Flutter multiplateforme pour explorer le monde des oiseaux : galerie, quiz et capture photo.', en: 'Cross-platform Flutter app for exploring the world of birds: gallery, quiz and photo capture.' },
    context: { fr: 'Projet P3 — HE-Arc', en: 'P3 project — HE-Arc' },
    long: { fr: 'Application Flutter (PrettyLittleBirds) permettant d’explorer le monde des oiseaux : galerie photo, événements liés à la photographie animalière, quiz interactif et capture de photos via la caméra de l’appareil. Le projet a été compilé et déployé en version web sur un serveur Apache avec adresse IP publique.', en: 'A Flutter app (PrettyLittleBirds) for exploring the world of birds: a photo gallery, wildlife-photography events, an interactive quiz and in-app photo capture via the device camera. The project was also built for web and deployed on an Apache server with a public IP address.' },
    tags: ['Flutter', 'Dart', 'Web'],
    stack: ['Flutter', 'Dart', 'Camera plugin', 'Apache'],
    link: { type: 'github', url: 'https://github.com/basket6425/FlutterProject' },
  },
  {
    id: 'pacman', featured: false, year: '2025', icon: 'pacman',
    title: { fr: 'Pacman Multiplayer', en: 'Pacman Multiplayer' },
    desc: { fr: 'Jeu Pacman multijoueur en Unity, avec réseau via Mirror et pathfinding A*.', en: 'Multiplayer Pacman game in Unity, networked with Mirror and A* pathfinding.' },
    context: { fr: 'Prototype de jeu Unity multijoueur', en: 'Multiplayer Unity game prototype' },
    long: { fr: 'Version multijoueur du jeu Pacman développée sous Unity. La couche réseau repose sur le framework Mirror (transport kcp2k), le déplacement des fantômes utilise le A* Pathfinding Project, et les caméras sont gérées via Cinemachine.', en: 'A multiplayer version of Pacman built in Unity. The networking layer runs on the Mirror framework (kcp2k transport), ghost movement uses the A* Pathfinding Project, and cameras are handled with Cinemachine.' },
    tags: ['Unity', 'C#', 'Mirror'],
    stack: ['Unity', 'C#', 'Mirror', 'kcp2k', 'A* Pathfinding Project', 'Cinemachine'],
  },
  {
    id: 'virtualclass', featured: true, year: '2024', icon: 'cap',
    title: { fr: 'VirtualClass', en: 'VirtualClass' },
    desc: { fr: 'Plateforme de classe virtuelle : gestion de cours, calendrier et visioconférence intégrée via Jitsi.', en: 'Virtual classroom platform: course management, calendar and integrated video conferencing via Jitsi.' },
    context: { fr: 'Projet HE-Arc', en: 'HE-Arc project' },
    long: { fr: 'Application de classe virtuelle avec authentification par rôle (enseignant/étudiant), gestion de cours et calendrier. Le backend Flask expose une API REST sécurisée par session (Flask-Login, mots de passe hashés avec Bcrypt) connectée à une base MySQL hébergée sur AWS RDS. Le frontend Vue.js consomme cette API et intègre la visioconférence via Jitsi pour les cours en direct.', en: 'A virtual classroom app with role-based authentication (teacher/student), course management and a calendar. The Flask backend exposes a session-secured REST API (Flask-Login, Bcrypt-hashed passwords) backed by a MySQL database hosted on AWS RDS. The Vue.js frontend consumes this API and integrates Jitsi video conferencing for live classes.' },
    tags: ['Flask', 'Vue.js', 'Jitsi'],
    stack: ['Python', 'Flask', 'SQLAlchemy', 'Flask-Login', 'MySQL (AWS RDS)', 'Vue.js', 'Vue Router', 'Jitsi'],
    link: { type: 'github', url: 'https://github.com/basket6425/virtualclass' },
  },
  {
    id: 'avl', featured: false, year: '2024', icon: 'tree',
    title: { fr: 'Arbre AVL', en: 'AVL Tree' },
    desc: { fr: 'Gestionnaire d’inventaire en C#/WPF utilisant un arbre AVL, avec visualisation des rotations et recherche par préfixe.', en: 'C#/WPF inventory manager built on an AVL tree, with rotation visualization and prefix search.' },
    context: { fr: 'Cours Algorithmes III et .NET — HE-Arc', en: 'Algorithms III and .NET courses — HE-Arc' },
    long: { fr: 'Gestionnaire d’inventaire en C#/WPF construit autour d’un arbre AVL fait maison : insertion, suppression et recherche avec rotations d’équilibrage, visualisées graphiquement (y compris la recherche par préfixe, surlignée en vert). L’inventaire peut être importé/exporté au format JSON.', en: 'A C#/WPF inventory manager built around a hand-written AVL tree: insertion, deletion and search with balancing rotations, all visualized graphically (including prefix search, highlighted in green). The inventory can be imported/exported as JSON.' },
    tags: ['C#', 'WPF', '.NET'],
    stack: ['C#', '.NET 8', 'WPF', 'Newtonsoft.Json'],
    link: { type: 'github', url: 'https://github.com/basket6425/AlgoArbreAVL' },
  },
  {
    id: 'coconut', featured: false, year: '2024', icon: 'play',
    title: { fr: 'Coconut Video Player', en: 'Coconut Video Player' },
    desc: { fr: 'Lecteur vidéo local en Qt/C++ pour naviguer dans des séries organisées par saisons et épisodes.', en: 'Local Qt/C++ video player for browsing series organized by seasons and episodes.' },
    context: { fr: 'Projet P2 — HE-Arc', en: 'P2 project — HE-Arc' },
    long: { fr: 'Lecteur vidéo local permettant de naviguer dans des séries organisées par saisons et épisodes stockés sur disque. L’interface Qt propose lecture, pause, contrôle du volume, mode plein écran et navigation entre épisodes, avec affichage du titre en cours.', en: 'A local video player for browsing TV series organized into seasons and episodes stored on disk. The Qt interface offers play, pause, volume control, fullscreen mode and episode navigation, with the current title displayed on screen.' },
    tags: ['C++', 'Qt'],
    stack: ['C++11', 'Qt 5.15'],
    link: { type: 'github', url: 'https://github.com/basket6425/CoconutVideoPlayer' },
  },
  {
    id: 'mathspe', featured: false, year: '2024', icon: 'curve',
    title: { fr: 'Mathématiques Spécifiques', en: 'Applied Mathematics' },
    desc: { fr: 'Laboratoires de mathématiques appliquées : résolution d’équations, pivot de Gauss et simulation de trajectoires.', en: 'Applied math labs: equation solving, Gaussian elimination and trajectory simulation.' },
    context: { fr: 'Cours Mathématiques Spécifiques II — HE-Arc', en: 'Applied Mathematics II course — HE-Arc' },
    long: { fr: 'Série de laboratoires web interactifs implémentant des algorithmes numériques vus en cours : résolution de systèmes d’équations, élimination de Gauss avec pivot, et un mini-projet de simulation de trajectoires de véhicule sur un chemin défini.', en: 'A series of interactive web labs implementing numerical algorithms covered in class: solving systems of equations, Gaussian elimination with pivoting, and a mini-project simulating a vehicle’s trajectory along a defined path.' },
    tags: ['JavaScript', 'Algorithmes'],
    stack: ['HTML', 'CSS', 'JavaScript'],
    link: { type: 'github', url: 'https://github.com/basket6425/MathSpe' },
  },
  {
    id: 'terrabattle', featured: false, year: '2024', icon: 'swords',
    title: { fr: 'TerraBattle', en: 'TerraBattle' },
    desc: { fr: 'Battle royale Unity où les joueurs choisissent leur carte grâce à l’intégration de Mapbox.', en: 'Unity battle royale where players pick their map thanks to Mapbox integration.' },
    context: { fr: 'Projet P2 — HE-Arc Neuchâtel (2023-2024)', en: 'P2 project — HE-Arc Neuchâtel (2023-2024)' },
    long: { fr: 'Jeu de type battle royale où les joueurs choisissent la carte réelle sur laquelle ils combattent, générée grâce à l’intégration de Mapbox dans Unity. Le dernier survivant remporte la partie.', en: 'A battle-royale game where players pick the real-world map they fight on, generated through Mapbox’s integration with Unity. The last player standing wins the match.' },
    tags: ['Unity', 'C#', 'Mapbox'],
    stack: ['Unity', 'C#', 'Mapbox SDK'],
    link: { type: 'github', url: 'https://github.com/basket6425/terrabattle' },
  },
  {
    id: 'rymemo', featured: false, year: '2023', icon: 'book',
    title: { fr: 'Rymemo', en: 'Rymemo' },
    desc: { fr: 'Gestionnaire de mangas en PHP/MySQL pour trier les œuvres déjà vues de celles à voir, avec profil et listes personnalisées.', en: 'PHP/MySQL manga manager for sorting watched titles from a to-watch list, with profiles and custom lists.' },
    context: { fr: 'Cours développement web II — HE-Arc', en: 'Web Development II course — HE-Arc' },
    long: { fr: 'Gestionnaire de mangas permettant de trier les œuvres déjà vues de celles restant à voir. Construit sur un micro-framework MVC PHP fait maison (routeur, connexion base de données), avec système de profil utilisateur, listes personnalisées et login.', en: 'A manga manager for sorting watched titles from those still to watch. Built on a hand-rolled PHP MVC micro-framework (router, database layer), with user profiles, custom lists and login.' },
    tags: ['PHP', 'MySQL'],
    stack: ['PHP 8.2', 'MySQL 8.0', 'HTML5', 'CSS'],
    link: { type: 'github', url: 'https://github.com/basket6425/Rymemo' },
  },
];

const EXPERIENCE = [
  {
    period: 'Nov 2026 — Jan 2027',
    role: { fr: 'Ingénieur logiciel (service civil) — PV-Lab, EPFL Neuchâtel', en: 'Software engineer (civilian service) — PV-Lab, EPFL Neuchâtel' },
    detail: {
      fr: 'Maintenance et évolution de la plateforme de monitoring photovoltaïque du laboratoire : infrastructure (Kubernetes, Docker, GitLab CI/CD), bases de données, sécurité et nouvelles fonctionnalités du dashboard. Vérification des calculs scientifiques, suivi des demandes des utilisateurs et intégration d’un nouveau site photovoltaïque avec ses modules. Développement en Python, sur un Raspberry Pi relié à un Arduino, du logiciel d’un appareil de mesure de réflexion angulaire : mesure sur l’ensemble des angles par rapport au faisceau incident, rapports et comparaisons.',
      en: 'Maintaining and extending the lab’s photovoltaic monitoring platform: infrastructure (Kubernetes, Docker, GitLab CI/CD), databases, security and new dashboard features. Checking the scientific calculations, handling user requests and adding a new PV site with its modules. Building in Python, on a Raspberry Pi connected to an Arduino, the software for an angular reflectance measurement device: measurements across all angles relative to the incident beam, reports and comparisons.',
    },
  },
  {
    period: '2026',
    role: { fr: 'Développeur freelance — Coconut', en: 'Freelance developer — Coconut' },
    detail: {
      fr: 'Activité freelance menée avec un collègue, pour de vrais clients. Conception d’un site vitrine avec formulaire de devis sécurisé et d’un portail de gestion client (demandes, devis et factures PDF, projets). Relation client de bout en bout : besoins, solutions, devis et facturation.',
      en: 'Freelance work with a colleague, for real clients. Built a showcase site with a secure quote form and a client management portal (requests, PDF quotes and invoices, projects). End-to-end client relationship: needs, solutions, quotes and invoicing.',
    },
  },
  {
    period: 'Jan — Mai 2026',
    role: { fr: 'Explorateur radio — Armée suisse', en: 'Radio scout — Swiss Army' },
    detail: {
      fr: 'Service militaire : installation et programmation de différents types d’antennes pour les faire communiquer. Discipline, rigueur et travail d’équipe.',
      en: 'Military service: installing and programming various types of antennas to make them communicate. Discipline, rigour and teamwork.',
    },
  },
  {
    period: '2025',
    role: { fr: 'Support informatique — SIS2, CPNE', en: 'IT support — SIS2, CPNE' },
    detail: {
      fr: 'Assistance au Service Informatique du Secondaire 2 : installation et configuration des ordinateurs et logiciels des postes étudiants.',
      en: 'Support for the Secondary-2 IT department: installing and configuring the computers and software of student workstations.',
    },
  },
  {
    period: '2021 — 2025',
    role: { fr: 'Bachelor — Ingénieur logiciel, HE-Arc', en: 'BSc — Software Engineering, HE-Arc' },
    detail: {
      fr: 'Bachelor en informatique à la HE-Arc Neuchâtel, orientation ingénierie logicielle.',
      en: 'Bachelor’s degree in computer science at HE-Arc Neuchâtel, software-engineering track.',
    },
  },
  {
    period: '2018 — 2021',
    role: { fr: 'CFC informaticien + maturité, CPLN', en: 'IT apprenticeship + baccalaureate, CPLN' },
    detail: {
      fr: 'Formation d’informaticien avec maturité professionnelle intégrée au CPLN Neuchâtel.',
      en: 'IT technician training with an integrated professional baccalaureate at CPLN Neuchâtel.',
    },
  },
];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderSkills(lang) {
  const grid = document.getElementById('skills-grid');
  grid.replaceChildren();
  for (const group of SKILLS) {
    const card = el('div', 'skill-card');
    card.append(el('div', 'skill-name', group.name[lang]));
    const tags = el('div', 'skill-tags');
    for (const item of group.items) tags.append(el('span', 'tag', item));
    card.append(tags);
    grid.append(card);
  }
}

function renderExperience(lang) {
  const list = document.getElementById('experience-list');
  list.replaceChildren();
  for (const e of EXPERIENCE) {
    const row = el('div', 'experience-row');
    row.append(el('div', 'experience-period', e.period));
    const body = el('div');
    body.append(el('div', 'experience-role', e.role[lang]));
    body.append(el('div', 'experience-detail', e.detail[lang]));
    row.append(body);
    list.append(row);
  }
}

// The 6 projects highlighted by default, in display order (source of truth).
const FEATURED_IDS = ['coconutwebsite', 'lolmanager', 'cinearc', 'providedservices', 'virtualclass', 'poi'];
let showAllProjects = false;
let currentLang = 'fr';

function renderProjects(lang) {
  const grid = document.getElementById('projects-grid');
  grid.replaceChildren();
  const list = showAllProjects ? PROJECTS : FEATURED_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);
  list.forEach((p) => {
    const card = el('div', 'project-card');
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.append(buildShot(p, false));
    const body = el('div', 'project-body');
    const head = el('div', 'project-head');
    head.append(el('div', 'project-title', p.title[lang]));
    head.append(el('span', 'project-year', p.year));
    body.append(head);
    body.append(el('div', 'project-desc', p.desc[lang]));
    const tags = el('div', 'project-tags');
    for (const t of p.tags) tags.append(el('span', 'tag', t));
    body.append(tags);
    card.append(body);
    card.addEventListener('click', () => openProjectModal(p.id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProjectModal(p.id); }
    });
    grid.append(card);
  });
  const toggle = document.getElementById('toggle-projects');
  toggle.setAttribute('aria-expanded', String(showAllProjects));
  toggle.querySelector('[data-i18n]').textContent = I18N[lang][showAllProjects ? 'seeAllLess' : 'seeAllMore'];
}

const modalOverlay = document.getElementById('project-modal');

function openProjectModal(id) {
  const p = PROJECTS.find((proj) => proj.id === id);
  if (!p) return;
  const lang = currentLang;
  const modalShot = document.getElementById('modal-shot');
  modalShot.className = 'modal-shot';
  modalShot.style.background = '';
  modalShot.replaceChildren();
  const modalImg = document.createElement('img');
  modalImg.src = `assets/proj_${p.id}.jpg`;
  modalImg.alt = p.title[lang];
  modalImg.addEventListener('error', () => {
    modalShot.classList.add('shot-fallback');
    modalShot.style.background = STRIPES[PROJECTS.indexOf(p) % STRIPES.length];
    modalShot.innerHTML = iconSvg(p.icon, 56);
  });
  modalShot.append(modalImg);
  document.getElementById('modal-title').textContent = p.title[lang];
  document.getElementById('modal-year').textContent = p.year;
  document.getElementById('modal-context').textContent = p.context[lang];
  document.getElementById('modal-desc').textContent = p.long[lang];
  const stackEl = document.getElementById('modal-stack');
  stackEl.replaceChildren();
  for (const t of p.stack) stackEl.append(el('span', 'tag', t));
  const linkEl = document.getElementById('modal-link');
  if (p.link) {
    linkEl.href = p.link.url;
    linkEl.textContent = I18N[lang][p.link.type === 'site' ? 'linkSite' : 'linkGithub'];
    linkEl.hidden = false;
  } else {
    linkEl.hidden = true;
  }
  modalOverlay.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  modalOverlay.hidden = true;
  document.body.style.overflow = '';
}

document.getElementById('modal-close').addEventListener('click', closeProjectModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeProjectModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modalOverlay.hidden) closeProjectModal();
});

document.getElementById('toggle-projects').addEventListener('click', () => {
  showAllProjects = !showAllProjects;
  renderProjects(currentLang);
  if (!showAllProjects) {
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

function setLang(lang) {
  currentLang = lang;
  const strings = I18N[lang];
  document.documentElement.lang = lang;
  for (const node of document.querySelectorAll('[data-i18n]')) {
    if (node.id === 'toggle-projects' || node.closest('#toggle-projects')) continue;
    node.textContent = strings[node.dataset.i18n];
  }
  renderSkills(lang);
  renderExperience(lang);
  renderProjects(lang);
  document.getElementById('lang-fr').classList.toggle('active', lang === 'fr');
  document.getElementById('lang-en').classList.toggle('active', lang === 'en');
  try { localStorage.setItem('lang', lang); } catch (e) { /* storage unavailable */ }
}

document.getElementById('lang-fr').addEventListener('click', () => setLang('fr'));
document.getElementById('lang-en').addEventListener('click', () => setLang('en'));

let initialLang = 'fr';
try { initialLang = localStorage.getItem('lang') || 'fr'; } catch (e) { /* storage unavailable */ }
setLang(I18N[initialLang] ? initialLang : 'fr');
