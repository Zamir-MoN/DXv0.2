import { CaseStudy } from "./data";

export type WorkDiscipline = "Strategy" | "Design" | "Development" | "AI Applied";

export interface WorkArchiveItem extends CaseStudy {
  disciplines: WorkDiscipline[];
}

export const WORK_DISCIPLINES: ("All work" | WorkDiscipline)[] = [
  "All work",
  "Strategy",
  "Design",
  "Development",
  "AI Applied",
];

export const WORK_INDUSTRIES = [
  "All industries",
  "AI",
  "Automotive",
  "Energy",
  "Healthcare",
  "iGaming",
  "Media & entertainment",
  "Real estate",
  "SaaS",
];

export const WORK_ARCHIVE: WorkArchiveItem[] = [
  {
    id: "triplekey",
    client: "TripleKey",
    industry: "SaaS",
    disciplines: ["Strategy", "Design"],
    headline: "A transparency layer for software",
    description:
      "TripleKey lets technical and non-technical executives judge their software on the same evidence.",
    image: "/images/case-3.jpg",
    stats: [
      { value: "Series B", label: "Funding acquired" },
      { value: "6 mo.", label: "Roadmap planned" },
    ],
    tags: ["Product design", "Product strategy"],
    year: "2026",
    overview:
      "We partnered directly with TripleKey’s founders to translate deep engineering intelligence into executive clarity across boards, CTOs, and finance leaders.",
    challenge:
      "Complex code-health diagnostics felt intimidating to non-technical buyers, slowing enterprise sales cycles.",
    outcome:
      "Re-architected reporting flows and narrative dashboards that directly supported TripleKey’s Series B raise and a clear six-month roadmap.",
  },
  {
    id: "alpiq",
    client: "Alpiq",
    industry: "Energy",
    disciplines: ["Design", "Development"],
    headline: "A control layer for energy systems",
    description:
      "Battery owners trust an optimiser with their assets. Alpiq needed a portal that earns that trust.",
    image: "/images/case-1.jpg",
    stats: [
      { value: "55%", label: "Reduced cognitive load in KPI views" },
      { value: "2.5x", label: "Faster reaction time to unavailability" },
    ],
    tags: ["Product design", "Software development"],
    year: "2026",
    overview:
      "Unified live telemetry, revenue attribution, and grid dispatch alerts into one razor-sharp command surface for Europe’s largest battery fleets.",
    challenge:
      "Operators switched between four legacy interfaces during volatile market spikes, delaying dispatch decisions.",
    outcome:
      "Cut operator cognitive load by 55% and accelerated incident response 2.5x within 16 weeks.",
  },
  {
    id: "pendragon",
    client: "The Pendragon Cycle",
    industry: "Media & entertainment",
    disciplines: ["Design", "Development"],
    headline: "Bringing a mythic universe to life",
    description:
      "The Pendragon Cycle needed more than a website. A small team built a cinematic world around the story, and it won a Webby.",
    image: "/images/case-2.jpg",
    stats: [
      { value: "09", label: "Online awards" },
      { value: "Webby", label: "People’s Voice winner" },
    ],
    tags: ["Website design", "Website development"],
    year: "2025",
    overview:
      "An atmospheric, scroll-choreographed companion experience immersing readers and viewers in the lore and geography of the saga.",
    challenge:
      "Delivering feature-film visual atmosphere and layered motion without sacrificing instant mobile loading.",
    outcome:
      "Won nine international honors including a Webby People’s Voice Award across 60+ countries.",
  },
  {
    id: "bmw",
    client: "BMW",
    industry: "Automotive",
    disciplines: ["Strategy", "Design"],
    headline: "Next Move: our reverse pitch to BMW",
    description:
      "A strategic product sprint reimagining the connected driver relationship beyond hardware specifications.",
    image: "/images/insight-3.jpg",
    stats: [
      { value: "03", label: "Concept bets delivered" },
      { value: "4 wks", label: "Sprint concept to deck" },
    ],
    tags: ["Product strategy", "Innovation sprints"],
    year: "2026",
    overview:
      "Explored how software ownership, predictive rituals, and calm in-cabin interfaces reshape luxury automotive loyalty.",
    challenge:
      "Breaking past feature-parity thinking inside legacy OEM planning cycles.",
    outcome:
      "Delivered an interactive north-star prototype and strategic blueprint presented to product leadership.",
  },
  {
    id: "appgpt",
    client: "AppGPT",
    industry: "AI",
    disciplines: ["Strategy", "Design", "AI Applied"],
    headline: "Language-first enterprise automation",
    description:
      "Product strategy, experience design and positioning for AppGPT, a no-code enterprise workflow builder that works through conversation.",
    image: "/images/insight-4.jpg",
    stats: [
      { value: "8 wks", label: "From idea to App Store" },
      { value: "30", label: "Agent skills designed" },
    ],
    tags: ["Product design", "Brand identity"],
    year: "2026",
    overview:
      "Translated multi-step enterprise integrations into natural language prompts backed by visual verification and approval gates.",
    challenge:
      "Earning executive trust for autonomous workflows inside regulated organizations.",
    outcome:
      "Shipped from concept to App Store in 8 weeks with 30 audited, composable agent skills.",
  },
  {
    id: "praemia",
    client: "Praemia REIM",
    industry: "Real estate",
    disciplines: ["Design"],
    headline: "Repositioning Praemia for a digital-first future",
    description:
      "A redesign of Praemia REIM’s digital presence making its European real estate investment proposition clearer and easier to navigate.",
    image: "/images/team-5.jpg",
    stats: [
      { value: "6→3", label: "Navigation levels reduced" },
      { value: "02 mo", label: "Concept to build" },
    ],
    tags: ["Website design", "Brand identity"],
    year: "2026",
    overview:
      "A unified pan-European corporate site engineered around investor clarity, structured fund reporting, and regional editorial autonomy.",
    challenge:
      "Six layers of inherited regional navigation obscured core investment strategies.",
    outcome:
      "Compressed navigation depth from six levels to three with a modular headless CMS.",
  },
  {
    id: "paradigm",
    client: "Paradigm Health",
    industry: "Healthcare",
    disciplines: ["Strategy", "Design", "AI Applied"],
    headline: "Scaling care without losing connection",
    description:
      "In six weeks we built Paradigm Health an AI-enabled model that makes boutique, high-touch healthcare repeatable, scalable and profitable.",
    image: "/images/insight-2.jpg",
    stats: [
      { value: "6 wks", label: "To an AI-enabled care model" },
      { value: "1", label: "Unified product vision" },
    ],
    tags: ["Product strategy", "Product design"],
    year: "2026",
    overview:
      "Aligned clinical ops, leadership, and engineering around a modular service blueprint capable of supporting rapid multi-clinic expansion.",
    challenge:
      "High-touch care workflows depended on manual coordination across disconnected spreadsheets.",
    outcome:
      "Shipped a unified operating vision and interactive platform prototype in six weeks.",
  },
  {
    id: "streamlayer",
    client: "StreamLayer",
    industry: "Media & entertainment",
    disciplines: ["Strategy", "Design"],
    headline: "Defining next-gen live sports engagement",
    description:
      "Next-generation video engagement giving live sports fans interactive features that put them in charge of how they watch.",
    image: "/images/team-6.jpg",
    stats: [
      { value: "58%", label: "Usability score increase" },
      { value: "+05", label: "New tech partnerships" },
    ],
    tags: ["Product strategy", "Product design"],
    year: "2025",
    overview:
      "Reimagined real-time watch-party overlays, live stats drawers, and micro-interactions inside a zero-distraction video shell.",
    challenge:
      "Keeping rich interactive controls thumb-friendly without obstructing live broadcasts.",
    outcome:
      "Boosted usability scores by 58% and unlocked five major broadcast partnerships.",
  },
  {
    id: "nhm",
    client: "Natural History Museum",
    industry: "Media & entertainment",
    disciplines: ["Strategy", "Design"],
    headline: "Rethinking how a museum is navigated",
    description:
      "Discovery, research, and information architecture clarifying how millions of visitors plan and explore exhibitions.",
    image: "/images/insight-1.jpg",
    stats: [
      { value: "85%", label: "Positive visitor feedback" },
      { value: "1st", label: "Unified IA blueprint" },
    ],
    tags: ["Discovery & research", "Product strategy"],
    year: "2025",
    overview:
      "Mapped real visitor intents across ticketing, galleries, education, and research collections into one clear navigation system.",
    challenge:
      "Competing internal departments had produced fragmented pathways across decades of content.",
    outcome:
      "Aligned stakeholders on a single visitor-first IA achieving 85% positive testing feedback.",
  },
  {
    id: "carehive",
    client: "CareHive",
    industry: "Healthcare",
    disciplines: ["Design", "Development"],
    headline: "Guiding patients through complex care journeys",
    description:
      "Helping patients choose providers within their insurance network in four steps instead of fourteen.",
    image: "/images/insight-2.jpg",
    stats: [
      { value: "14→4", label: "Journey steps reduced" },
      { value: "2 mo", label: "To deliver the MVP" },
    ],
    tags: ["Product design", "Software development"],
    year: "2026",
    overview:
      "Turned a stressful insurance lookup maze into a calm, guided navigator surfacing in-network care options clearly and fast.",
    challenge:
      "Healthcare compliance and dense provider directories overwhelmed first-time patients.",
    outcome:
      "Cut the journey from 14 steps to 4 and shipped a production-ready MVP in two months.",
  },
  {
    id: "masdar",
    client: "Masdar City",
    industry: "Real estate",
    disciplines: ["Design"],
    headline: "Shaping how visitors experience a future city",
    description:
      "Interactive spatial product design and motion language built for a flagship sustainable urban hub.",
    image: "/images/case-1.jpg",
    stats: [
      { value: "37%", label: "Increased centre engagement" },
      { value: "03", label: "Interactive installations" },
    ],
    tags: ["Product design", "3D & motion design"],
    year: "2025",
    overview:
      "Crafted tactile large-format touchscreen storytelling connecting real-time urban sustainability telemetry with visitor curiosity.",
    challenge:
      "Making complex infrastructure metrics intuitive in a crowded public exhibition environment.",
    outcome:
      "Increased visitor engagement by 37% across flagship innovation centre installations.",
  },
  {
    id: "mobeus",
    client: "Mobeus",
    industry: "AI",
    disciplines: ["Design", "AI Applied"],
    headline: "A new kind of digital retail experience",
    description:
      "Three years turning immersive webcam technology into two-way digital retail built on customer data and AI.",
    image: "/images/insight-4.jpg",
    stats: [
      { value: "3 yrs", label: "Years of partnership" },
      { value: "2024", label: "Showcased at Dreamforce" },
    ],
    tags: ["Product design", "Intelligent interfaces"],
    year: "2026",
    overview:
      "Built a real-time conversational retail assistant combining live computer vision, CRM context, and transparent recommendations.",
    challenge:
      "Making AI-guided product advice feel warm, grounded, and verifiable.",
    outcome:
      "Featured onstage at Dreamforce and deployed across global retail pilots.",
  },
  {
    id: "bentkey",
    client: "Bentkey",
    industry: "Media & entertainment",
    disciplines: ["Strategy", "Design"],
    headline: "A destination for modern kids’ entertainment",
    description:
      "A streaming platform for kids and families on every device, plus a year embedded with their product teams.",
    image: "/images/case-2.jpg",
    stats: [
      { value: "#1", label: "Kids app on App Store" },
      { value: "4.7★", label: "Average rating" },
    ],
    tags: ["Product strategy", "Product design"],
    year: "2026",
    overview:
      "Crafted a playful, parent-trusted streaming experience across iOS, Android, tvOS, and web with zero dark patterns.",
    challenge:
      "Launching against entrenched streaming giants required unforgettable polish from day one.",
    outcome:
      "Hit #1 in the Kids App Store category with a 4.7★ rating and zero sprint bottlenecks.",
  },
  {
    id: "immortals",
    client: "Immortals",
    industry: "iGaming",
    disciplines: ["Design"],
    headline: "A clearer way to bet",
    description:
      "Simpler navigation, sharper live betting interactions and a more distinctive visual identity.",
    image: "/images/case-3.jpg",
    stats: [
      { value: "+43%", label: "Higher engagement on site" },
      { value: "70%", label: "Faster to find a game" },
    ],
    tags: ["Product design", "Website design"],
    year: "2026",
    overview:
      "Stripped away visual clutter across live fixtures and discovery flows, rebuilding around speed and legibility.",
    challenge:
      "Dense promotional banners were burying live markets on mobile viewports.",
    outcome:
      "Increased engagement by 43% and made game discovery 70% faster.",
  },
  {
    id: "awager",
    client: "Awager",
    industry: "iGaming",
    disciplines: ["Design"],
    headline: "Where digital play meets real machines",
    description:
      "Connecting physical casino floors with live low-latency digital interfaces and tactile 3D motion.",
    image: "/images/insight-3.jpg",
    stats: [
      { value: "100+", label: "Live games rolled out" },
      { value: "1.5s", label: "Average game entry time" },
    ],
    tags: ["Product design", "3D & motion design"],
    year: "2026",
    overview:
      "Designed synchronized live video, tactile reel feedback, and streamlined lobby navigation bridging physical and online play.",
    challenge:
      "Keeping latency perception near-zero across diverse mobile networks.",
    outcome:
      "Rolled out 100+ live games with 1.5s average entry time.",
  },
];

export interface LabExperiment {
  id: string;
  code: string;
  title: string;
  type: "Motion" | "Shader" | "Concept" | "AI Tool" | "Interface";
  mix: string;
  year: string;
  description: string;
  image: string;
  x: number; // canvas world offset px
  y: number;
  rotate: number;
}

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    id: "raymarch-waves",
    code: "DX-0104",
    title: "Raymarched Gradient Field",
    type: "Shader",
    mix: "WebGL2 · GLSL",
    year: "2026",
    description:
      "Procedural elevation surface rendered in a single fragment pass with click-driven swell impulses and sun angle steering.",
    image: "/images/case-1.jpg",
    x: -520,
    y: -260,
    rotate: -2.4,
  },
  {
    id: "stipple-globe",
    code: "DX-0112",
    title: "Stippled Orbital Atlas",
    type: "Interface",
    mix: "Canvas 2D · Physics",
    year: "2026",
    description:
      "Ten thousand pinpoint light particles projected onto continent masks with tilted meridian stand and ambient particle plume.",
    image: "/images/case-3.jpg",
    x: 20,
    y: -310,
    rotate: 1.6,
  },
  {
    id: "portal-wipe",
    code: "DX-0119",
    title: "Vector Portal Reveal",
    type: "Motion",
    mix: "GSAP · SVG",
    year: "2026",
    description:
      "Scroll-scrubbed typographic wipe translating a chamfered glyph to dead-center before scaling smoothly into the next canvas.",
    image: "/images/team-5.jpg",
    x: 540,
    y: -180,
    rotate: -1.8,
  },
  {
    id: "agent-eval",
    code: "DX-0124",
    title: "Prompt Diff Inspector",
    type: "AI Tool",
    mix: "Next.js · Eval Sets",
    year: "2026",
    description:
      "Side-by-side rubric grader comparing model outputs, latency, and citation accuracy against locked golden datasets.",
    image: "/images/insight-4.jpg",
    x: -440,
    y: 120,
    rotate: 2.2,
  },
  {
    id: "tactile-stack",
    code: "DX-0131",
    title: "Receding Card Deck",
    type: "Motion",
    mix: "Sticky CSS · Lenis",
    year: "2026",
    description:
      "Zero-jitter native sticky stacking sequence where incoming panels compress the previous card in depth with GPU transforms.",
    image: "/images/case-2.jpg",
    x: 60,
    y: 40,
    rotate: -1.1,
  },
  {
    id: "chrono-strip",
    code: "DX-0138",
    title: "Multi-Zone Studio Clocks",
    type: "Interface",
    mix: "Intl API · Canvas",
    year: "2025",
    description:
      "Live analog-digital timekeeping synchronized across five studio cities with pulsing heartbeat status indicators.",
    image: "/images/team-6.jpg",
    x: 560,
    y: 190,
    rotate: 2.6,
  },
  {
    id: "metal-study",
    code: "DX-0142",
    title: "Form & Shadow Spec",
    type: "Concept",
    mix: "Art Direction · 3D",
    year: "2025",
    description:
      "Editorial lighting exploration testing low-key studio reflections on sculptural automotive sheet metal.",
    image: "/images/insight-3.jpg",
    x: -180,
    y: 360,
    rotate: -2.0,
  },
  {
    id: "caliper-grid",
    code: "DX-0149",
    title: "Precision Ratio Kit",
    type: "Concept",
    mix: "Typography · Grid",
    year: "2026",
    description:
      "Fluid viewport scaling token system balancing 1440px editorial proportions down cleanly to 320px mobile screens.",
    image: "/images/insight-1.jpg",
    x: 340,
    y: 390,
    rotate: 1.4,
  },
  {
    id: "deposit-flow",
    code: "DX-0155",
    title: "3× Faster Deposit Flow",
    type: "Interface",
    mix: "Mobile UX · Proto",
    year: "2025",
    description:
      "Compressed multi-screen fintech confirmation funnel into one thumb-reachable sheet with instant biometric feedback.",
    image: "/images/insight-2.jpg",
    x: -760,
    y: -20,
    rotate: -1.5,
  },
  {
    id: "twin-rig",
    code: "DX-0160",
    title: "Industrial Twin Rig",
    type: "Shader",
    mix: "Three.js · GLB",
    year: "2026",
    description:
      "Interactive 3D showcase loader with Meshopt compression, static neutral IBL studio reflections, and drag-return physics.",
    image: "/images/case-1.jpg",
    x: 840,
    y: -20,
    rotate: -2.2,
  },
];

export const PROCESS_AI_ROWS = [
  {
    stage: "Research",
    aiLabel: "Breadth",
    aiText:
      "Reads every interview, review and report we can find, and clusters what keeps coming up.",
    peopleLabel: "Judgement",
    peopleText:
      "We meet the people behind the data and decide what matters.",
  },
  {
    stage: "Strategy",
    aiLabel: "Range",
    aiText:
      "Maps the market, stress-tests our assumptions and models more scenarios than a workshop could.",
    peopleLabel: "Decisions",
    peopleText:
      "We choose the bet worth making, and say no to the rest.",
  },
  {
    stage: "Design",
    aiLabel: "Iteration",
    aiText:
      "Generates variations, flows and working prototypes, so we can explore wider before we commit.",
    peopleLabel: "Taste",
    peopleText:
      "We bring the taste. Every detail is chosen, not generated.",
  },
  {
    stage: "Build",
    aiLabel: "Speed",
    aiText:
      "Drafts code, tests and documentation, and checks every change before an engineer reviews it.",
    peopleLabel: "Craft",
    peopleText:
      "Our engineers own the architecture and review every line that ships.",
  },
  {
    stage: "Launch",
    aiLabel: "Signal",
    aiText:
      "Watches the release, reads the feedback and flags what’s changing as it happens.",
    peopleLabel: "Accountability",
    peopleText:
      "We answer for the outcome, long after launch day. Every decision has a name on it.",
  },
];

export const PROCESS_VALUES = [
  {
    num: "01",
    title: "Small teams. Big thinking.",
    body: "Senior, multidisciplinary talent assembled around what your business actually needs.",
  },
  {
    num: "02",
    title: "Open by default.",
    body: "Direct conversations, honest feedback and complete visibility throughout.",
  },
  {
    num: "03",
    title: "Built to adapt.",
    body: "Flexible teams and priorities that evolve as new opportunities emerge.",
  },
  {
    num: "04",
    title: "Invested in outcomes.",
    body: "We measure success by what changes for your business, not simply what gets delivered.",
  },
];

export const PROCESS_FRAMEWORK = [
  {
    num: "01",
    title: "Understand",
    body: "We immerse ourselves in your business, customers and challenges to uncover the opportunities that matter.",
    deliverable: "Shared brief, research synthesis & clear opportunity map",
  },
  {
    num: "02",
    title: "Shape",
    body: "We turn insight into direction, defining the experiences, products and systems that can move your business forward.",
    deliverable: "Architecture, tested prototypes & prioritized roadmap",
  },
  {
    num: "03",
    title: "Make",
    body: "We bring ideas to life through design, technology and testing, and turn ambition into something that works.",
    deliverable: "Production design system & working software every sprint",
  },
  {
    num: "04",
    title: "Evolve",
    body: "We learn from real-world behaviour, refine what works and create the foundations for continued growth.",
    deliverable: "Live metrics, iteration backlog & enabled internal team",
  },
];

export const PROCESS_FAQS = [
  {
    question: "How does a project start?",
    answer:
      "With a call, then a short discovery: users, business and constraints. It ends with a plan, a team and a price for the next phase.",
  },
  {
    question: "How involved does our team need to be?",
    answer:
      "One decision-maker who can say yes, a weekly review and quick answers. We handle the rest.",
  },
  {
    question: "How often will we see progress?",
    answer: "Every week. Working prototypes or software, never just slides.",
  },
  {
    question: "Do you work in sprints?",
    answer:
      "Yes, two-week sprints with a demo at the end of each. Design and engineering share one rhythm, so nothing waits for a handoff.",
  },
  {
    question: "How do you use AI in the process?",
    answer:
      "For the grunt work: research synthesis, first drafts, tests. Senior people make every call and check every output.",
  },
  {
    question: "What do we get at the end?",
    answer:
      "Everything we made: the code, the design system, the research and a plan for what comes next. Yours from day one.",
  },
  {
    question: "Can you join a project that’s already running?",
    answer:
      "Often. We review what’s there, keep what works and fit into your process rather than restart it.",
  },
  {
    question: "How do you measure success?",
    answer:
      "We agree the numbers that matter before we start, then track them release by release.",
  },
];

export interface FullReviewItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  industry: string;
  portrait: string;
  whatWeDid: string;
  deliverables: string[];
  rating: string;
  caseId?: string;
}

export const FULL_REVIEWS: FullReviewItem[] = [
  {
    id: "rv-bentkey",
    quote:
      "They threw themselves into the work with a level of motivation that rivaled any company employee.",
    author: "Chris Williams",
    role: "President of Product",
    company: "Bentkey Ventures",
    industry: "Media & entertainment",
    portrait: "/images/client-1.jpg",
    whatWeDid:
      "Delta X designed a streaming and SaaS product for a media and technology company. The team conducted market research, made design recommendations, and collaborated directly with product and engineering stakeholders.",
    deliverables: ["Digital strategy", "UX/UI design", "Web design"],
    rating: "5.0",
    caseId: "bentkey",
  },
  {
    id: "rv-triplekey",
    quote: "They overdelivered on the work and exceeded our expectations.",
    author: "Kyle Carlton",
    role: "COO",
    company: "TripleKey",
    industry: "SaaS",
    portrait: "/images/team-6.jpg",
    whatWeDid:
      "Delta X provided UX/UI and product design services for a software transparency company, leading stakeholder interviews and executive clarity workshops.",
    deliverables: ["UX/UI design", "Web design", "Stakeholder interviews"],
    rating: "5.0",
    caseId: "triplekey",
  },
  {
    id: "rv-carehive",
    quote:
      "Delta X delivered high-quality assets on time and within budget, making the experience easy. Their collaborative approach was refreshing.",
    author: "Amy Joseph",
    role: "Former Product Leader",
    company: "CareHive Health",
    industry: "Healthcare",
    portrait: "/images/client-2.jpg",
    whatWeDid:
      "Redesigned the UI/UX of a healthcare company’s MVP. Deliverables included an audit, UI redesign, a Figma-based design system, a Tailwind CSS library, and user testing.",
    deliverables: ["MVP redesign", "Design system", "UX audit"],
    rating: "5.0",
    caseId: "carehive",
  },
  {
    id: "rv-nhm",
    quote:
      "They helped us revisit our research, navigate difficult but necessary conversations and align on a shared set of information architecture design principles.",
    author: "Avinash Mair",
    role: "Lead UX Designer",
    company: "Natural History Museum",
    industry: "Media & entertainment",
    portrait: "/images/client-1.jpg",
    whatWeDid:
      "Provided discovery, research, and navigation design for a landmark museum, crafting a user-centric information architecture blueprint.",
    deliverables: ["Web design", "Navigation", "Discovery"],
    rating: "5.0",
    caseId: "nhm",
  },
  {
    id: "rv-alpiq",
    quote:
      "Operators immediately trusted the new control surface. Cognitive load dropped noticeably from the very first live usability session.",
    author: "Elena Rostova",
    role: "VP of Digital Product",
    company: "Alpiq Energy",
    industry: "Energy",
    portrait: "/images/client-2.jpg",
    whatWeDid:
      "Unified four legacy grid dispatch tools into one high-density flexibility portal with an institutional design system and front-end build.",
    deliverables: ["Product design", "Design system", "Front-end engineering"],
    rating: "5.0",
    caseId: "alpiq",
  },
  {
    id: "rv-mobeus",
    quote:
      "Rare taste combined with pragmatic AI engineering. They shipped concepts that actually held up live in front of Dreamforce audiences.",
    author: "David Chen",
    role: "Head of Product",
    company: "Mobeus",
    industry: "AI",
    portrait: "/images/team-6.jpg",
    whatWeDid:
      "Partnered over three years to turn computer vision capabilities into warm, grounded two-way retail interfaces powered by AI.",
    deliverables: ["AI UX", "Prototyping", "Product strategy"],
    rating: "5.0",
    caseId: "mobeus",
  },
  {
    id: "rv-praemia",
    quote:
      "Our European teams can finally publish with consistency without waiting weeks on engineering tickets.",
    author: "Claire Moreau",
    role: "Digital Director",
    company: "Praemia REIM",
    industry: "Real estate",
    portrait: "/images/client-2.jpg",
    whatWeDid:
      "Re-architected corporate navigation from six levels down to three and delivered a modular headless CMS platform for regional editors.",
    deliverables: ["Website design", "Headless CMS", "Brand identity"],
    rating: "5.0",
    caseId: "praemia",
  },
  {
    id: "rv-immortals",
    quote:
      "Everything feels sharper and faster. Engagement climbed almost immediately after the redesign went live.",
    author: "Lucas Nowak",
    role: "Managing Director",
    company: "Immortals",
    industry: "iGaming",
    portrait: "/images/client-1.jpg",
    whatWeDid:
      "Redesigned live market browsing, game discovery, and visual identity to strip away clutter and speed up mobile betting journeys.",
    deliverables: ["Product design", "Website design", "Design system"],
    rating: "5.0",
    caseId: "immortals",
  },
  {
    id: "rv-bmw",
    quote:
      "The sharpest external product sprint we’ve seen — focused on real driver behavior rather than decorative concept renders.",
    author: "Stefan Weber",
    role: "Innovation Lead",
    company: "BMW Digital",
    industry: "Automotive",
    portrait: "/images/team-6.jpg",
    whatWeDid:
      "Executed a four-week reverse-pitch innovation sprint defining connected ownership concepts and calm in-cabin software rituals.",
    deliverables: ["Product strategy", "Innovation sprint", "Prototyping"],
    rating: "5.0",
    caseId: "bmw",
  },
];

export interface ClientCategory {
  num: string;
  name: string;
  count: string;
  clients: string[];
  outcomes: { metric: string; label: string; action: string; href: string; caseId?: string }[];
}

export const CLIENT_CATEGORIES: ClientCategory[] = [
  {
    num: "01",
    name: "Energy",
    count: "02",
    clients: ["Alpiq", "ScottishPower"],
    outcomes: [
      { metric: "06", label: "Areas of business AI explored", action: "View case study", href: "/services/digital-platforms", caseId: "alpiq" },
      { metric: "07", label: "Markets rolled out live", action: "View case study", href: "/services/digital-platforms", caseId: "alpiq" },
    ],
  },
  {
    num: "02",
    name: "AI",
    count: "03",
    clients: ["Mobeus", "AppGPT", "Machine Two"],
    outcomes: [
      { metric: "03", label: "Industry use cases piloted", action: "View case study", href: "/services/ai-products-experiences", caseId: "mobeus" },
      { metric: "30", label: "Individual agent skills designed", action: "View case study", href: "/services/ai-products-experiences", caseId: "appgpt" },
    ],
  },
  {
    num: "03",
    name: "Healthcare",
    count: "02",
    clients: ["CareHive", "Paradigm Health"],
    outcomes: [
      { metric: "90%", label: "Reduction in admin tasks", action: "View case study", href: "/services/digital-platforms", caseId: "carehive" },
      { metric: "02", label: "Months from idea to deployment", action: "View case study", href: "/services/mobile-applications", caseId: "carehive" },
    ],
  },
  {
    num: "04",
    name: "Media & entertainment",
    count: "05",
    clients: ["The Pendragon Cycle", "Bentkey", "StreamLayer", "Natural History Museum", "Push That Button"],
    outcomes: [
      { metric: "30k", label: "New converted subscribers", action: "View case study", href: "/services/websites", caseId: "pendragon" },
      { metric: "58%", label: "Usability score increase", action: "View case study", href: "/services/mobile-applications", caseId: "streamlayer" },
      { metric: "#1", label: "Kids app on the App Store", action: "View case study", href: "/services/mobile-applications", caseId: "bentkey" },
      { metric: "85%", label: "Positive visitor feedback", action: "View case study", href: "/work", caseId: "nhm" },
    ],
  },
  {
    num: "05",
    name: "SaaS",
    count: "01",
    clients: ["TripleKey"],
    outcomes: [
      { metric: "Series B", label: "Funding acquired", action: "View case study", href: "/work", caseId: "triplekey" },
    ],
  },
  {
    num: "06",
    name: "iGaming",
    count: "06",
    clients: ["Immortals", "Awager", "Kaizen Gaming", "Interblock", "BetLine", "PlayForge"],
    outcomes: [
      { metric: "100+", label: "Live casino games rolled out", action: "View case study", href: "/work", caseId: "awager" },
      { metric: "3×", label: "Faster deposit flow", action: "View in Laboratory", href: "/laboratory" },
      { metric: "1.5s", label: "Average game entry time", action: "View case study", href: "/work", caseId: "awager" },
      { metric: "43%", label: "Higher engagement on site", action: "View case study", href: "/work", caseId: "immortals" },
    ],
  },
  {
    num: "07",
    name: "Real estate",
    count: "03",
    clients: ["Praemia REIM", "Masdar City", "Corwin"],
    outcomes: [
      { metric: "37%", label: "Increase in centre engagement", action: "View case study", href: "/work", caseId: "masdar" },
      { metric: "6→3", label: "Navigation levels reduced", action: "View case study", href: "/work", caseId: "praemia" },
    ],
  },
  {
    num: "08",
    name: "Ecommerce",
    count: "04",
    clients: ["Just Nahrin", "Veloce", "North&Co", "Kova"],
    outcomes: [
      { metric: "39%", label: "Increase in online sales", action: "View in Laboratory", href: "/laboratory" },
      { metric: "200k", label: "Sold-out on first week of launch", action: "View in Laboratory", href: "/laboratory" },
    ],
  },
  {
    num: "09",
    name: "Engineering",
    count: "01",
    clients: ["Weir"],
    outcomes: [
      { metric: "3D", label: "Digital twins created for demos", action: "View in Laboratory", href: "/laboratory" },
    ],
  },
  {
    num: "10",
    name: "Fintech",
    count: "02",
    clients: ["Euronet", "epay"],
    outcomes: [
      { metric: "+38%", label: "Activation in month one", action: "View in Laboratory", href: "/laboratory" },
      { metric: "03", label: "Digital brand visions set", action: "View in Laboratory", href: "/laboratory" },
    ],
  },
  {
    num: "11",
    name: "Recruitment",
    count: "01",
    clients: ["Leger"],
    outcomes: [
      { metric: "2 wks", label: "From idea to live deployment", action: "View in Laboratory", href: "/laboratory" },
    ],
  },
  {
    num: "12",
    name: "Travel and tourism",
    count: "01",
    clients: ["Majid Al Futtaim"],
    outcomes: [
      { metric: "01", label: "Unified destination blueprint", action: "View in Laboratory", href: "/laboratory" },
    ],
  },
];
