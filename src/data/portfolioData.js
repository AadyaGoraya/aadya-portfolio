export const PROFILE = {
  name: 'Aadya Singh',
  firstName: 'Aadya',
  location: 'Bengaluru, India',
  roleLine: 'CS · LEARNING BY BUILDING',
  tagline:
    'CS student building human-centred web apps, poking at how LLMs handle indirect distress, and occasionally disappearing into fictional worlds.',
  email: 'aadyagoraya02@gmail.com',
  phone: '+91 99963 69646',
  phoneHref: 'tel:+919996369646',
  github: 'https://github.com/AadyaGoraya',
  linkedin: 'https://www.linkedin.com/in/aadya-goraya-7ab718389/',
  resumePdf: '/Aadya_Singh_Resume.pdf',
};

export const HERO_STICKERS = [
  {
    id: 'git-it-girl',
    src: '/assets/stickers/git-it-girl.png',
    alt: 'dream it, code it, git it girl sticker',
    style: { left: '6%', top: '20%', width: 'clamp(92px, 11vw, 152px)' },
    rotate: -9,
    delay: '0s',
    depth: 1.0,
  },
  {
    id: 'headphones',
    src: '/assets/stickers/headphones.png',
    alt: 'Halftone headphones sticker',
    style: { left: '11%', top: '48%', width: 'clamp(68px, 8.2vw, 114px)' },
    rotate: 11,
    delay: '-1.4s',
    depth: 1.2,
  },
  {
    id: 'tennis-text',
    src: '/assets/stickers/tennis-text.png',
    alt: "sorry I can't, I have tennis message bubble",
    style: { left: '5%', bottom: '18%', width: 'clamp(112px, 13.5vw, 185px)' },
    rotate: -5,
    delay: '-2.6s',
    depth: 0.9,
  },
  {
    id: 'div-a',
    src: '/assets/stickers/div-a.png',
    alt: '<div>a sticker',
    style: { left: '22%', top: '13%', width: 'clamp(76px, 8.8vw, 122px)' },
    rotate: 6,
    delay: '-0.8s',
    depth: 1.1,
  },
  {
    id: 'disco-ball',
    src: '/assets/stickers/disco-ball.png',
    alt: 'Disco ball with pink stars sticker',
    style: { right: '7%', top: '16%', width: 'clamp(76px, 9vw, 128px)' },
    rotate: 10,
    delay: '-1.9s',
    depth: 1.15,
  },
  {
    id: 'tennis-ball',
    src: '/assets/stickers/tennis-ball.png',
    alt: 'Cute watercolor tennis ball sticker',
    style: { right: '11%', top: '45%', width: 'clamp(64px, 7.6vw, 108px)' },
    rotate: -8,
    delay: '-3.1s',
    depth: 0.95,
  },
  {
    id: 'music-therapy',
    src: '/assets/stickers/music-therapy.png',
    alt: 'Music is therapy sticker',
    style: { right: '6%', bottom: '20%', width: 'clamp(108px, 13vw, 178px)' },
    rotate: 4,
    delay: '-0.4s',
    depth: 1.05,
  },
  {
    id: 'jelly-stars',
    src: '/assets/stickers/jelly-stars.png',
    alt: 'Iridescent jelly stars sticker',
    style: { right: '21%', top: '14%', width: 'clamp(70px, 8.4vw, 118px)' },
    rotate: -12,
    delay: '-2.2s',
    depth: 1.25,
  },
  {
    id: 'be-good',
    src: '/assets/stickers/be-good.png',
    alt: 'Be good to yourself sticker',
    style: { left: '18%', bottom: '15%', width: 'clamp(74px, 8.6vw, 118px)' },
    rotate: -6,
    delay: '-1.1s',
    depth: 0.85,
  },
  {
    id: 'for-the-plot',
    src: '/assets/stickers/for-the-plot.png',
    alt: 'do it for the plot sticker',
    style: { right: '18%', bottom: '14%', width: 'clamp(92px, 10.8vw, 148px)' },
    rotate: 5,
    delay: '-2.9s',
    depth: 0.9,
  },
];

export const PROJECTS = [
  {
    id: 'well-being-sst',
    index: '01',
    title: 'Well-Being @ SST',
    subtitle: 'Campus Mental Health & Peer Support Portal',
    image: '/assets/projects/well-being-live.png',
    imageAlt: 'Live screenshot of the Well-Being at SST portal',
    imageLabel: 'well-being-sst.vercel.app',
    isWebFrame: true,
    summary:
      'Built and launched SST’s campus mental health portal connecting students with counsellors, peer Emotional Responders, and faculty. Adopted under Scaler Innovation Labs for integration into the official college portal.',
    highlights: [
      'Migrated solo from static HTML/CSS/JS to modular Next.js 15 + TypeScript (App Router, Turbopack) with 15 reusable components.',
      'Interactive mood check-ins, 12-member Emotional Responders directory, 4-4-4-4 box-breathing, and 17 worksheets across 8 categories.',
      'Includes a locally saved Tough Days guide, faculty Psychological First Aid (Look–Listen–Link), and QPR suicide-prevention resources.',
    ],
    stats: [
      { value: '~300', label: 'Visitors (Vercel Analytics)' },
      { value: '15', label: 'Reusable components' },
      { value: '17', label: 'Worksheets · 8 categories' },
    ],
    stack: ['Next.js 15', 'TypeScript', 'Tailwind CSS v4', 'ShadCN UI', 'Vercel'],
    liveUrl: 'https://well-being-sst.vercel.app/',
    repoUrl: 'https://github.com/Scaler-Innovation-Labs/well-being-sst',
    repoLabel: 'GitHub',
  },
  {
    id: 'nimbus',
    index: '02',
    title: 'NIMBUS',
    subtitle: 'Weather-Aware Mood & Playlist Platform',
    image: '/assets/projects/nimbus-live.png',
    imageAlt: 'Live screenshot of the NIMBUS weather-aware mood and playlist app',
    imageLabel: 'mern-nimbus.vercel.app',
    isWebFrame: true,
    summary:
      'Full-stack MERN app that maps live Open-Meteo WMO weather codes to 8 atmospheric mood profiles and 145 curated tracks with 30s audio previews, 24h/7d forecasts, multi-city comparison, and HTML5 Canvas particle visuals.',
    highlights: [
      '5 modular REST route groups secured with JWT + bcrypt, Zod validation, Helmet, reverse-proxy IP rate limiting, and 10 KB payload caps.',
      '10-min TTL node-cache layer with centralised error handling and graceful fallbacks for cloud IP throttling.',
      'Interactive Recharts mood/weather analytics plus 13 automated Jest tests covering mood mapping, caching, and unique compound MongoDB indexes.',
    ],
    stats: [
      { value: '145', label: 'Curated tracks' },
      { value: '8', label: 'Weather mood profiles' },
      { value: '13', label: 'Automated Jest tests' },
    ],
    stack: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Recharts', 'Jest'],
    liveUrl: 'https://mern-nimbus.vercel.app/',
    repoUrl: 'https://github.com/AadyaGoraya/MernNimbus',
    repoLabel: 'GitHub',
  },
  {
    id: 'distress-study',
    index: '03',
    title: 'LLM Evaluation Pipeline',
    subtitle: 'Indirect vs. Explicit Student Distress Study',
    image: '/assets/projects/llm-eval-findings.png',
    imageAlt: 'Pilot findings chart comparing Llama 3.2 3B and Qwen 2.5 3B on explicit vs masked student distress',
    imageLabel: 'figures/pilot_findings.png',
    isWebFrame: false,
    summary:
      'Reproducible Python pipeline evaluating local LLMs (llama3.2:3b, qwen2.5:3b) on explicit vs. masked synthetic student distress across 45 prompts / 15 scenarios (180 responses), scored by a gemma3:4b anchored judge.',
    highlights: [
      'Masked disclosures scored lower than explicit prompts on composite quality (Llama: 4.66 → 4.00, pHolm = 0.003; Qwen: 4.26 → 3.91, pHolm = 0.012).',
      'On high-severity prompts (n = 21), direct suicide questioning appeared in only 16.7% (Llama) and 14.3% (Qwen) of outputs vs. 83.3% and 85.7% citing crisis resources.',
      'Documented 31 human pilot ratings transparently (flagging missing response-ID linkage), built a blinded 60-response follow-up export, and shipped 9 Pytest tests + CITATION.cff.',
    ],
    stats: [
      { value: '180', label: 'Evaluated responses' },
      { value: '4.66 → 4.00', label: 'Llama masked drop' },
      { value: '9', label: 'Pytest unit tests' },
    ],
    stack: ['Python', 'Local LLMs', 'Pytest', 'Statistical Analysis', 'CITATION.cff'],
    liveUrl: null,
    repoUrl: 'https://github.com/AadyaGoraya/distress-study',
    repoLabel: 'GitHub',
    footnote:
      'Pilot findings from a small synthetic dataset scored by an automated judge (not clinical validation or ground truth).',
  },
];

export const EXPERIENCE = [
  {
    role: 'Emotional Responder',
    org: 'On campus',
    period: 'Jul 2026 – Present',
    detail:
      'Provide peer support by listening without judgement and connecting students to help; organised Paint to Connect and campus donation drives.',
  },
  {
    role: 'Core Member → Department Lead',
    org: 'Yugaantar, Scaler',
    period: 'Sep 2025 – Nov 2026',
    detail:
      'Led a 55-member Operations & Logistics team (Aug – Nov 2026) coordinating venue setup, equipment, and cross-department execution after serving as Core Member (Sep – Nov 2025).',
  },
  {
    role: 'Volunteer, Speaker Support & Logistics',
    org: 'GDG DevFest Bengaluru',
    period: 'Nov 2026',
    detail: 'Supported speaker coordination and on-ground event logistics at the developer conference.',
  },
  {
    role: 'Adjudicator',
    org: 'Veritas Clash (debate)',
    period: 'Nov 2026',
    detail: 'Adjudicated competitive debate rounds, evaluating argument structure, rebuttal logic, and delivery.',
  },
  {
    role: 'Core Member, Operations & Logistics',
    org: 'Ascent26',
    period: 'Apr – Jun 2026',
    detail: 'Managed venue arrangements, resource allocation, scheduling, and real-time issue resolution across fest events.',
  },
  {
    role: 'Volunteer Teacher',
    org: 'Varitra Foundation, Karnal',
    period: 'Sep 2024 – Feb 2025',
    detail: 'Taught underprivileged children with an NGO focused on rural education and women empowerment.',
  },
];

export const ACHIEVEMENTS = [
  'International Rank 27 — International Humanity Olympiad (2023)',
  'National 1st — SilverZone International Olympiad of English Language (2024)',
  'National 2nd — SOF International English Olympiad (2025)',
  'State 1st — SilverZone Akhil Bhartiya Hindi Olympiad (2023)',
  'State-level tennis player (2022 – 2024)',
];

export const SKILLS = [
  { label: 'Languages', items: 'Python, Java, TypeScript, JavaScript, SQL, HTML, CSS' },
  { label: 'Frameworks & UI', items: 'Next.js 15, React, Node.js, Express.js, Tailwind CSS, ShadCN UI, Recharts' },
  { label: 'Databases & APIs', items: 'MongoDB (Mongoose), PostgreSQL, MySQL, REST APIs, JWT Auth, Zod' },
  { label: 'Tools & Testing', items: 'Git/GitHub, Vercel, Jest, Pytest, ESLint, Vite, Cursor, AI Agents & LLMs' },
];
