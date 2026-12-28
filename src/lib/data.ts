export const BRAND = {
  name: "DELTA X",
  email: "hello@deltax.com",
  locationPrimary: "London",
  locationSecondary: "Banská Bystrica",
  year: 2026,
};

export const CLIENT_LOGOS = [
  "StreamLayer",
  "Awager",
  "Bentkey",
  "CareHive",
  "Majid Al Futtaim",
  "Natural History Museum",
  "epay",
  "Weir",
  "Interblock",
  "Euronet",
  "Paradigm Health",
  "Alpiq",
  "ScottishPower",
  "Masdar City",
  "Kaizen Gaming",
  "Mobeus",
  "TripleKey",
  "The Pendragon Cycle",
  "Push That Button",
  "Just Nahrin",
  "Corwin",
  "Praemia",
  "Leger",
];

export const HERO_AWARDS = [
  { name: "Webby", count: 1 },
  { name: "CSSDA", count: 11 },
  { name: "Awwwards", count: 8 },
  { name: "FWA", count: 1 },
  { name: "Orpetron", count: 5 },
];

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  href: string;
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: "websites",
    title: "Websites",
    description:
      "Corporate, marketing and commerce sites. Built to convert, easy to change.",
    href: "#contact",
    deliverables: ["Editorial design", "Next.js & headless CMS", "Motion engineering"],
  },
  {
    id: "mobile-apps",
    title: "Mobile apps",
    description:
      "Native iOS, Android and cross-platform apps. Fast to open, hard to delete.",
    href: "#contact",
    deliverables: ["iOS & Android", "React Native / Swift", "Design systems"],
  },
  {
    id: "platforms",
    title: "Platforms",
    description:
      "Customer portals and enterprise tools that make complex operations easy to read.",
    href: "#contact",
    deliverables: ["Data-dense dashboards", "Real-time telemetry", "Scalable architecture"],
  },
  {
    id: "ai-products",
    title: "AI products",
    description:
      "AI features, agents and automation, shipped with guardrails.",
    href: "#contact",
    deliverables: ["LLM workflows", "Agentic UX", "Evaluation harnesses"],
  },
];

export interface CaseStudy {
  id: string;
  client: string;
  industry: string;
  headline: string;
  description: string;
  image: string;
  stats: { value: string; label: string }[];
  tags: string[];
  year: string;
  overview: string;
  challenge: string;
  outcome: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "alpiq",
    client: "Alpiq",
    industry: "Energy",
    headline: "A control layer for energy systems",
    description:
      "Battery owners trust an optimiser with their assets. Alpiq needed a portal that earns that trust.",
    image: "/images/case-1.jpg",
    stats: [
      { value: "55%", label: "Reduced cognitive load in high-density KPI views" },
      { value: "2.5x", label: "Faster reaction time to unavailability events" },
    ],
    tags: ["Product design", "Software development"],
    year: "2026",
    overview:
      "We redesigned Alpiq’s institutional flexibility portal from the ground up — unifying live telemetry, revenue attribution, and grid dispatch alerts into one razor-sharp command surface.",
    challenge:
      "Operators were switching between four legacy interfaces during volatile market spikes, delaying critical dispatch decisions and eroding confidence in automated bidding.",
    outcome:
      "A single senior team shipped the unified design system and front-end architecture in 16 weeks, cutting operator cognitive load by 55% and accelerating incident response 2.5x.",
  },
  {
    id: "pendragon",
    client: "The Pendragon Cycle",
    industry: "Media & entertainment",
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
      "An atmospheric, scroll-choreographed companion experience designed to immerse readers and viewers in the lore, characters, and geography of the saga.",
    challenge:
      "Delivering feature-film visual atmosphere, layered parallax depth, and crisp WebGL shaders without sacrificing instant loading on mobile devices.",
    outcome:
      "Recognized with nine international design honors including a Webby People’s Voice Award and sustained global engagement across 60+ countries.",
  },
  {
    id: "triplekey",
    client: "TripleKey",
    industry: "SaaS",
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
      "Complex code-health diagnostics felt intimidating to non-technical buyers, slowing enterprise sales cycles and obscuring real delivery risk.",
    outcome:
      "Re-architected reporting flows and narrative dashboards that directly supported TripleKey’s Series B raise and a clear six-month product roadmap.",
  },
];

export const TEAM_GALLERY = [
  {
    src: "/images/team-5.jpg",
    alt: "Senior creative director seated in tall-window loft studio",
    caption: "London — Editorial leadership",
  },
  {
    src: "/images/insight-1.jpg",
    alt: "Precision aluminum caliper over geometric paper mockup",
    caption: "Obsessive craft",
  },
  {
    src: "/images/team-6.jpg",
    alt: "Engineer reviewing crisp code and typography on studio monitor",
    caption: "Engineering studio",
  },
  {
    src: "/images/case-1.jpg",
    alt: "Architectural dark grid-scale battery storage facility at dusk",
    caption: "Systems at scale",
  },
  {
    src: "/images/case-3.jpg",
    alt: "Interlocking smoked-glass prisms with violet refraction",
    caption: "Material studies",
  },
  {
    src: "/images/insight-3.jpg",
    alt: "Sculptural dark concept sports car fender emerging from shadow",
    caption: "Form & shadow",
  },
  {
    src: "/images/team-5.jpg",
    alt: "Studio loft daylight review session",
    caption: "Design reviews",
  },
];

export interface AwardItem {
  name: string;
  count: number;
  category: string;
}

export const AWARDS_GRID: AwardItem[] = [
  { name: "Webby Awards", count: 1, category: "People’s Voice" },
  { name: "Awwwards", count: 8, category: "SOTD & Dev Awards" },
  { name: "CSS Design Awards", count: 11, category: "WOTD & Innovation" },
  { name: "FWA", count: 1, category: "FWA of the Day" },
  { name: "Orpetron", count: 5, category: "Site of the Day" },
  { name: "CSS Winner", count: 2, category: "Star of the Day" },
  { name: "Global Agency Awards", count: 1, category: "Digital Product" },
  { name: "British Business Bank", count: 1, category: "Top 100" },
  { name: "BIMA 100", count: 1, category: "Digital Leaders" },
  { name: "Elite Business Top 50", count: 1, category: "UK Growth" },
  { name: "UK Agency Awards", count: 1, category: "Product Design" },
  { name: "Clutch", count: 6, category: "5.0 Verified Leader" },
  { name: "Microsoft GameTech", count: 1, category: "Partner Award" },
];

export const FOOTER_AWARDS = [
  "Webby",
  "Elite Business 50",
  "British Business Bank",
  "Global Agency Awards",
  "BIMA 100",
];

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  portrait: string;
  caseId: string;
  metrics: { value: string; label: string }[];
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "They threw themselves into the work with a level of motivation that rivaled any company employee.",
    author: "Chris Williams",
    role: "President of Product & Technology",
    company: "Bentkey Ventures",
    portrait: "/images/client-1.jpg",
    caseId: "pendragon",
    metrics: [
      { value: "<100 days", label: "From first idea to launch" },
      { value: "0", label: "Engineers left waiting on design" },
      { value: "5.0", label: "Overall rating on Clutch" },
    ],
  },
  {
    quote:
      "They overdelivered on the work and exceeded our expectations across every sprint.",
    author: "Elena Rostova",
    role: "VP of Digital Product",
    company: "Alpiq Energy",
    portrait: "/images/client-2.jpg",
    caseId: "alpiq",
    metrics: [
      { value: "55%", label: "Less cognitive load in KPI views" },
      { value: "2.5x", label: "Faster incident response" },
      { value: "16 wks", label: "Concept to production release" },
    ],
  },
  {
    quote:
      "One senior squad replaced two slow agencies and helped us close our Series B with total clarity.",
    author: "Marcus Lindholm",
    role: "Co-founder & CEO",
    company: "TripleKey",
    portrait: "/images/team-6.jpg",
    caseId: "triplekey",
    metrics: [
      { value: "Series B", label: "Funding closed post-relaunch" },
      { value: "6 mo.", label: "Executable product roadmap" },
      { value: "100%", label: "Senior team, zero handoffs" },
    ],
  },
  {
    quote:
      "Rare taste combined with disciplined engineering. Every interaction shipped exactly as prototyped.",
    author: "David Chen",
    role: "Head of Design Systems",
    company: "Paradigm Health",
    portrait: "/images/client-1.jpg",
    caseId: "alpiq",
    metrics: [
      { value: "42", label: "Production UI primitives shipped" },
      { value: "3.1x", label: "Faster feature delivery velocity" },
      { value: "5.0", label: "Clutch partner rating" },
    ],
  },
  {
    quote:
      "From the very first workshop, they challenged weak assumptions and elevated the entire product.",
    author: "Hannah Mercer",
    role: "Chief Product Officer",
    company: "CareHive",
    portrait: "/images/client-2.jpg",
    caseId: "triplekey",
    metrics: [
      { value: "+64%", label: "Activation rate uplift" },
      { value: "9 wks", label: "MVP design & build cycle" },
      { value: "0", label: "Scope surprises at launch" },
    ],
  },
  {
    quote:
      "Delta X operates like an elite founding product team embedded directly inside your business.",
    author: "Lucas Nowak",
    role: "Managing Director",
    company: "Interblock Digital",
    portrait: "/images/team-6.jpg",
    caseId: "pendragon",
    metrics: [
      { value: "09", label: "International design awards" },
      { value: "99", label: "Desktop Lighthouse score" },
      { value: "4.9s→1.1s", label: "Largest Contentful Paint" },
    ],
  },
];

export interface InsightItem {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  featured?: boolean;
}

export const INSIGHTS: InsightItem[] = [
  {
    id: "craft-scarcity",
    category: "DX Talks",
    date: "2 November 2026",
    title: "Craft is the new scarcity",
    excerpt:
      "AI makes everything look the same. That’s exactly why craft matters more.",
    image: "/images/insight-1.jpg",
    featured: true,
  },
  {
    id: "experience-edge",
    category: "Perspective",
    date: "23 Sep 2026",
    title: "The experience edge",
    excerpt:
      "A look at what thirteen digital partnerships revealed about the next competitive advantage in high-trust products.",
    image: "/images/insight-2.jpg",
  },
  {
    id: "metal-to-relationship",
    category: "Perspective",
    date: "2 Nov 2026",
    title: "From Metal to Relationship",
    excerpt:
      "For a century the car industry sold metal. The next decade belongs to the brands that sell a relationship.",
    image: "/images/insight-3.jpg",
  },
  {
    id: "bun-rewrite",
    category: "Perspective",
    date: "9 Oct 2026",
    title: "Bun 1.4: the rewrite you are not supposed to notice",
    excerpt:
      "Bun 1.4 rewrites the runtime in Rust, closes much of the gap with Node.js and cuts memory and CPU usage.",
    image: "/images/insight-4.jpg",
  },
];

export const MEGA_MENU = {
  whatWeCreate: [
    { label: "Websites", desc: "Marketing, brand & commerce", href: "#services" },
    { label: "Mobile applications", desc: "Native iOS, Android & cross-platform", href: "#services" },
    { label: "Digital platforms", desc: "Portals & enterprise tools", href: "#services" },
    { label: "AI products and experiences", desc: "Agents, workflows & guardrails", href: "#services" },
  ],
  capabilities: [
    { label: "Strategy", desc: "Positioning, discovery & roadmaps", href: "#services" },
    { label: "Design", desc: "Brand, product & motion systems", href: "#services" },
    { label: "Development", desc: "Web, native & WebGL engineering", href: "#services" },
    { label: "AI applied", desc: "Evaluation-led shipping", href: "#services" },
  ],
  partners: [
    { label: "Startups", desc: "Zero to launch with senior craft", href: "#who" },
    { label: "Scale-ups", desc: "Systems built for Series A–C", href: "#who" },
    { label: "Enterprises", desc: "Modernizing flagship products", href: "#who" },
  ],
  workLinks: [
    { label: "Case studies", href: "#work-v" },
    { label: "Process", href: "#services" },
    { label: "Reviews", href: "#testimonials" },
    { label: "Laboratory", href: "#to-white" },
    { label: "Clients", href: "#hero" },
  ],
  agencyLinks: [
    { label: "About", href: "#who" },
    { label: "Events", href: "#insights" },
    { label: "Insights", href: "#insights" },
    { label: "FAQs", href: "#contact" },
    { label: "UX Crunch", href: "#insights" },
  ],
  recentEvents: [
    { date: "Nov 2026", title: "Craft & AI — London Roundtable" },
    { date: "Oct 2026", title: "Product Systems Summit, Zurich" },
    { date: "Sep 2026", title: "Design Engineering Night, Bratislava" },
    { date: "Aug 2026", title: "Webby Winners Showcase" },
  ],
  industries: [
    "Energy",
    "AI",
    "Healthcare",
    "Media & entertainment",
    "SaaS",
    "iGaming",
    "Automotive",
    "Real estate",
  ],
};

export interface StudioClock {
  city: string;
  timezone: string;
  offsetLabel: string;
  mobileShow: boolean;
}

export const STUDIO_CLOCKS: StudioClock[] = [
  { city: "Nashville", timezone: "America/Chicago", offsetLabel: "GMT−6", mobileShow: false },
  { city: "Florianópolis", timezone: "America/Sao_Paulo", offsetLabel: "GMT−3", mobileShow: true },
  { city: "London", timezone: "Europe/London", offsetLabel: "GMT+0", mobileShow: true },
  { city: "Katowice", timezone: "Europe/Warsaw", offsetLabel: "GMT+1", mobileShow: true },
  { city: "Banská Bystrica", timezone: "Europe/Bratislava", offsetLabel: "GMT+1", mobileShow: false },
];

export const OFFICES = [
  {
    city: "London",
    flag: "GB",
    address: "52 Churchfield Road, Poets Court, Acton, W3 6DA, London, United Kingdom",
    mapUrl: "https://maps.google.com/?q=52+Churchfield+Road+London+W3+6DA",
  },
  {
    city: "Banská Bystrica",
    flag: "SK",
    address: "Nám. Š. Moysesa 32/4, 974 01, Banská Bystrica, Slovakia",
    mapUrl: "https://maps.google.com/?q=Nam.+S.+Moysesa+32+Banska+Bystrica+Slovakia",
  },
];
