export interface CanvasComment {
  id: string;
  initial: string;
  author: string;
  time: string;
  message: string;
  color: string;
  positionClass: string;
}

export interface TeamMember {
  name: string;
  role: string;
  city: string;
  since: string;
  avatar: string;
}

export interface TeamGroup {
  id: string;
  title: string;
  subtitle: string;
  members: TeamMember[];
}

export interface ProductionStill {
  id: string;
  label: string;
  caption: string;
  image: string;
}

export interface StudioCity {
  city: string;
  country: string;
  timezone: string;
  offsetLabel: string;
  discipline: string;
}

export const ABOUT_COMMENTS: CanvasComment[] = [
  {
    id: "arthur",
    initial: "A",
    author: "Arthur",
    time: "just now",
    message: "Chama!",
    color: "#5553e2",
    positionClass: "top-[16%] left-[4%] md:left-[7%]",
  },
  {
    id: "hardy",
    initial: "H",
    author: "Hardy",
    time: "just now",
    message: "Needs more love",
    color: "#f43d06",
    positionClass: "top-[28%] right-[4%] md:right-[8%]",
  },
  {
    id: "roman",
    initial: "R",
    author: "Roman",
    time: "just now",
    message: "This line here is great",
    color: "#a4e253",
    positionClass: "bottom-[22%] left-[8%] md:left-[18%]",
  },
];

export const TEAM_LEADERS: TeamMember[] = [
  {
    name: "Hardy Sidhu",
    role: "Founder & CEO",
    city: "London",
    since: "since 2023",
    avatar: "/images/team-5.jpg",
  },
  {
    name: "Roman Kalina",
    role: "Co-Founder & Chief Operations Officer",
    city: "Bratislava",
    since: "since 2023",
    avatar: "/images/client-1.jpg",
  },
];

export const TEAM_GROUPS: TeamGroup[] = [
  {
    id: "design",
    title: "Design",
    subtitle: "Product design, brand and motion.",
    members: [
      {
        name: "Dominik Nowakowski",
        role: "Principal Product Designer",
        city: "Katowice",
        since: "since 2023",
        avatar: "/images/team-6.jpg",
      },
      {
        name: "Arthur Avilla",
        role: "Lead Product Designer",
        city: "Florianópolis",
        since: "since 2024",
        avatar: "/images/client-1.jpg",
      },
      {
        name: "Henrique Menezzo",
        role: "Senior Product Designer",
        city: "São Paulo",
        since: "since 2026",
        avatar: "/images/team-5.jpg",
      },
      {
        name: "Alki Makwana",
        role: "Design Consultant",
        city: "London",
        since: "since 2026",
        avatar: "/images/client-2.jpg",
      },
      {
        name: "Daniel Swann",
        role: "Lead Product Designer",
        city: "London",
        since: "since 2025",
        avatar: "/images/team-6.jpg",
      },
      {
        name: "Bohdan Tkachuk",
        role: "Lead Motion Graphics Designer",
        city: "Lviv",
        since: "since 2023",
        avatar: "/images/client-1.jpg",
      },
    ],
  },
  {
    id: "strategy",
    title: "Strategy and delivery",
    subtitle: "Positioning, product strategy and keeping projects on course.",
    members: [
      {
        name: "Martin Listiak",
        role: "Chief Technology Officer",
        city: "Banská Bystrica",
        since: "since 2025",
        avatar: "/images/team-6.jpg",
      },
      {
        name: "Kevin Stewart",
        role: "Chief Strategy Officer",
        city: "Glasgow",
        since: "since 2023",
        avatar: "/images/team-5.jpg",
      },
    ],
  },
  {
    id: "development",
    title: "Development",
    subtitle: "Engineers who build what the agency designs.",
    members: [
      {
        name: "Tomas Listiak",
        role: "Fullstack Product Developer",
        city: "Prague",
        since: "since 2026",
        avatar: "/images/client-1.jpg",
      },
      {
        name: "Denis Miskolci",
        role: "Senior Full Stack Developer",
        city: "Bratislava",
        since: "since 2026",
        avatar: "/images/team-6.jpg",
      },
    ],
  },
  {
    id: "operations",
    title: "Operations",
    subtitle: "Senior advisors the agency leans on.",
    members: [
      {
        name: "Suha Sidhu",
        role: "Studio Manager",
        city: "London",
        since: "since 2025",
        avatar: "/images/client-2.jpg",
      },
      {
        name: "Reggie Chahal",
        role: "CFO",
        city: "London",
        since: "since 2023",
        avatar: "/images/team-5.jpg",
      },
    ],
  },
];

export const PRODUCTION_STILLS: ProductionStill[] = [
  {
    id: "still-01",
    label: "Still 01",
    caption: "Live design roundtable in London, 2025",
    image: "/images/team-5.jpg",
  },
  {
    id: "still-02",
    label: "Still 02",
    caption: "Brainstorming over AppGPT architecture",
    image: "/images/team-6.jpg",
  },
  {
    id: "still-03",
    label: "Still 03",
    caption: "NHM Outcome Happiness Cards workshop",
    image: "/images/insight-1.jpg",
  },
  {
    id: "still-04",
    label: "Still 04",
    caption: "Studio review — no cushions were harmed",
    image: "/images/insight-2.jpg",
  },
];

export const SPECIAL_THANKS = [
  { name: "Elsa", note: "Roman’s Soulmate" },
  { name: "Kodi", note: "Dominik’s barker" },
  { name: "Gary", note: "London sofa supervisor" },
];

export const STUDIO_CITIES: StudioCity[] = [
  {
    city: "Nashville",
    country: "United States",
    timezone: "America/Chicago",
    offsetLabel: "GMT−6",
    discipline: "Client partnerships",
  },
  {
    city: "Florianópolis",
    country: "Brazil",
    timezone: "America/Sao_Paulo",
    offsetLabel: "GMT−3",
    discipline: "Product design",
  },
  {
    city: "London",
    country: "United Kingdom",
    timezone: "Europe/London",
    offsetLabel: "GMT+0",
    discipline: "HQ, leadership & strategy",
  },
  {
    city: "Katowice",
    country: "Poland",
    timezone: "Europe/Warsaw",
    offsetLabel: "GMT+1",
    discipline: "Principal design",
  },
  {
    city: "Banská Bystrica",
    country: "Slovakia",
    timezone: "Europe/Bratislava",
    offsetLabel: "GMT+1",
    discipline: "Engineering & operations",
  },
];

export interface EventItem {
  id: string;
  date: string;
  title: string;
  location: string;
  tag: string;
  summary: string;
  description?: string[];
  highlights?: string[];
  image?: string;
}

export const FEATURED_EVENT: EventItem = {
  id: "design-at-monzo",
  date: "25 November 2026",
  title: "Design at Monzo",
  location: "Monzo, London",
  tag: "Latest event",
  summary:
    "An evening inside Monzo’s London offices with the people shaping its product, research culture and design bar at scale.",
  description: [
    "Monzo’s hot coral cards are instantly recognisable, but its influence goes deeper: it changed how people manage money and what they expect from digital products.",
    "Delta X is taking over Monzo’s London offices for an evening with the people shaping its product. Hear how Monzo approaches design, research and working together, and how it keeps raising the bar as it grows.",
    "Expect practical lessons, candid conversation and time for your questions. Whether you lead a team, shape product strategy or are growing your career, come and learn from the people doing the work.",
  ],
  highlights: [
    "Behind-the-scenes product critique & systems walkthrough",
    "Live Q&A with Monzo design & research leads",
    "Drinks, demos and product leadership networking",
  ],
  image: "/images/case-1.jpg",
};

export const PAST_EVENTS: EventItem[] = [
  {
    id: "ai-design-every-size",
    date: "27 October 2026",
    title: "AI Design at Every Size",
    location: "London",
    tag: "Panel",
    summary:
      "Startup, scale-up and enterprise: three views on how AI is changing the way we design.",
  },
  {
    id: "ai-women-underrepresented",
    date: "23 September 2026",
    title: "Is AI pushing women and underrepresented groups out of tech?",
    location: "London",
    tag: "Roundtable",
    summary:
      "With Female Product Lead: who gets left behind as AI reshapes product teams, and what to do about it.",
  },
  {
    id: "debate-night-ai-jobs",
    date: "26 August 2026",
    title: "Debate night: is AI coming for design jobs?",
    location: "London",
    tag: "Debate",
    summary:
      "Two sides, one question: will AI make the designer obsolete, or more valuable than ever?",
  },
  {
    id: "ux-at-deel",
    date: "23 June 2026",
    title: "UX at a unicorn: inside Deel",
    location: "London",
    tag: "Keynote",
    summary:
      "How design drives growth at one of the fastest-growing scale-ups in global tech.",
  },
  {
    id: "ai-summit-coderabbit",
    date: "4 June 2026",
    title: "AI Summit with CodeRabbit",
    location: "London & Online",
    tag: "Summit",
    summary:
      "AI, accessibility and the future of product teams, hosted with CodeRabbit.",
  },
  {
    id: "design-with-conscience",
    date: "26 May 2026",
    title: "Design with conscience",
    location: "London",
    tag: "Talks",
    summary:
      "The responsibility designers and researchers carry when the work touches people’s lives.",
  },
  {
    id: "designing-futures",
    date: "29 April 2026",
    title: "Designing futures and strategy",
    location: "London",
    tag: "Workshop",
    summary:
      "Design’s role beyond the product: defining what comes next.",
  },
  {
    id: "future-of-design",
    date: "31 March 2026",
    title: "The future of design",
    location: "London",
    tag: "Series Launch",
    summary:
      "Design leaders on where craft, research and engineering go in an AI-driven world.",
  },
];

export type InsightCategory = "Perspective" | "Press" | "DX Talks";

export interface InsightArticle {
  id: string;
  category: InsightCategory;
  date: string;
  shortDate: string;
  year: 2026 | 2025 | 2024;
  title: string;
  excerpt: string;
  author: string;
  readTime: string;
  image?: string;
  featured?: boolean;
  body: string[];
}

export const FEATURED_INSIGHTS: InsightArticle[] = [
  {
    id: "craft-is-the-new-scarcity",
    category: "DX Talks",
    date: "2 November 2026",
    shortDate: "2 Nov",
    year: 2026,
    title: "Craft is the new scarcity",
    excerpt:
      "AI makes everything look the same. That’s exactly why craft matters more.",
    author: "Delta X",
    readTime: "6 min read",
    image: "/images/insight-1.jpg",
    featured: true,
    body: [
      "When generation drops to zero marginal cost, competent-looking interfaces flood every category overnight. Every landing page inherits the same bento grid, the same purple glow, the same polite headline.",
      "What suddenly becomes unmistakable is human judgment: the rhythm of a paragraph, the restraint to delete two charts, the way a control feels under a trackpad at 120Hz.",
      "At Delta X, we treat AI as leverage for exploration and engineering velocity—never as a substitute for taste. Craft is no longer a finishing pass at the end of a sprint; it is the moat that makes users trust a product within three seconds.",
    ],
  },
  {
    id: "from-metal-to-relationship",
    category: "Perspective",
    date: "2 November 2026",
    shortDate: "2 Nov",
    year: 2026,
    title: "From metal to relationship: the three bets reshaping European automotive",
    excerpt:
      "For a century the car industry sold metal. The next decade belongs to the brands that sell a relationship. Three bets on the future of automotive.",
    author: "Delta X",
    readTime: "7 min read",
    image: "/images/insight-3.jpg",
    body: [
      "European OEMs spent a century perfecting chassis tolerances and dealership hand-offs. Today, drivers compare their cockpit software against their phone every single morning.",
      "The winners are making three clear bets: unifying ownership apps into one calm companion, treating charging and energy orchestration as a core UX moment, and turning vehicle data into transparent, opt-in services rather than upsell spam.",
      "Hardware buys attention once. Software earns the next decade of retention.",
    ],
  },
  {
    id: "bun-1-4-rewrite",
    category: "Perspective",
    date: "9 October 2026",
    shortDate: "9 Oct",
    year: 2026,
    title: "Bun 1.4: the rewrite you are not supposed to notice",
    excerpt:
      "Bun 1.4 rewrites the runtime in Rust, closes much of the gap with Node.js and cuts memory and CPU usage. What changed, and what it means for production teams.",
    author: "Martin Listiak",
    readTime: "5 min read",
    image: "/images/insight-4.jpg",
    body: [
      "The best infrastructure upgrades disappear into faster cold starts and lower cloud bills. Bun 1.4 focuses relentlessly on predictability rather than flashy benchmark headlines.",
      "Compatibility edge cases across streams, worker threads and native addons shrink dramatically while memory footprints drop under bursty SSR workloads.",
      "For lean product teams, that means fewer toolchains to babysit and one runtime that stays out of the way while shipping real features.",
    ],
  },
  {
    id: "the-experience-edge",
    category: "Perspective",
    date: "23 September 2026",
    shortDate: "23 Sep",
    year: 2026,
    title: "The experience edge",
    excerpt:
      "A look at what thirteen digital partnerships revealed about the next competitive advantage: not more features, but better experiences built around clarity, trust and speed.",
    author: "Delta X",
    readTime: "8 min read",
    image: "/images/insight-2.jpg",
    body: [
      "Across thirteen high-volume digital product engagements, the pattern repeated every time: teams kept shipping new tabs and promotions while their core journey quietly leaked trust.",
      "Players and customers rarely churn because a competitor has one extra button. They leave because latency stutters, hierarchy feels noisy, and critical decisions require guesswork.",
      "Stripping friction out of the first five minutes outperforms adding ten roadmap bullets every quarter.",
    ],
  },
  {
    id: "the-control-layer",
    category: "Perspective",
    date: "19 August 2026",
    shortDate: "19 Aug",
    year: 2026,
    title: "The control layer",
    excerpt:
      "Why the hardest problem in battery storage isn’t the battery. What we learned designing Alpiq’s BESS customer portal, and what it tells us about the next decade of energy interfaces.",
    author: "Delta X",
    readTime: "6 min read",
    image: "/images/case-1.jpg",
    body: [
      "Grid-scale battery operators deal with volatile price windows measured in seconds. A dense spreadsheet disguised as a dashboard slows reaction times precisely when margin is on the line.",
      "Working closely with Alpiq’s traders and engineers, we collapsed four fragmented tools into one unified control layer prioritizing exception-first clarity.",
      "The result wasn’t prettier charts—it was 55% lower cognitive load and 2.5x faster reaction to unavailability events.",
    ],
  },
  {
    id: "products-dont-scale-systems-do",
    category: "Perspective",
    date: "24 July 2026",
    shortDate: "24 Jul",
    year: 2026,
    title: "Products don’t scale. Systems do.",
    excerpt:
      "Build scalable design and engineering systems so your team can grow output without multiplying complexity or compromising craft.",
    author: "Delta X",
    readTime: "5 min read",
    image: "/images/case-3.jpg",
    body: [
      "Every fast-growing scale-up hits the same wall: shipping twice as many squads produces half as coherent a product. Screens diverge, terminology drifts, and QA slows to a crawl.",
      "A living system of tokens, primitives, content rules and automated checks turns taste into shared leverage. New features feel native on day one instead of needing a quarterly redesign.",
    ],
  },
  {
    id: "death-of-the-roadmap",
    category: "Perspective",
    date: "22 July 2026",
    shortDate: "22 Jul",
    year: 2026,
    title: "The death of the roadmap: what replaces it now",
    excerpt:
      "Static twelve-month Gantt charts don’t survive real market feedback. Here is how senior teams sequence bets instead.",
    author: "Kevin Stewart",
    readTime: "6 min read",
    image: "/images/case-2.jpg",
    body: [
      "A twelve-month feature roadmap creates an illusion of certainty while rewarding teams for shipping output instead of verifying outcomes.",
      "High-velocity organizations replace rigid schedules with tightly framed bet cycles: clear hypotheses, fixed senior squads, rapid production spikes, and honest kill criteria when evidence disagrees.",
    ],
  },
];

export const ARCHIVE_INSIGHTS: InsightArticle[] = [
  // Year 2026
  {
    id: "timing-problem-2026",
    category: "Perspective",
    date: "20 July 2026",
    shortDate: "20 Jul",
    year: 2026,
    title: "The biggest design problem isn’t design. It’s timing.",
    excerpt: "Why bringing product design in after engineering locks architecture guarantees expensive compromises.",
    author: "Delta X",
    readTime: "4 min read",
    body: ["Most rework begins before the first pixel is drawn. Involving senior design at the framing stage prevents teams from polishing the wrong workflow."],
  },
  {
    id: "ai-product-dev-guide-2026",
    category: "Perspective",
    date: "15 July 2026",
    shortDate: "15 Jul",
    year: 2026,
    title: "The role of AI in product development: a 2026 guide",
    excerpt: "Practical patterns for prototyping faster, building evaluation harnesses and keeping humans accountable.",
    author: "Delta X",
    readTime: "9 min read",
    body: ["Teams that ship durable AI products treat prompts, evals and UX guardrails as one indivisible craft."],
  },
  {
    id: "halfway-mark-2026",
    category: "Press",
    date: "9 June 2026",
    shortDate: "09 Jun",
    year: 2026,
    title: "Delta X at the 2026 halfway mark: the first six months that proved lean wins",
    excerpt: "Client launches, international honors and why small senior squads keep outperforming bloated teams.",
    author: "Hardy Sidhu",
    readTime: "5 min read",
    body: ["Six months into 2026, our lean operating model shipped flagship releases across energy, SaaS, entertainment and fintech without adding management layers."],
  },
  {
    id: "death-of-the-interface",
    category: "Perspective",
    date: "28 April 2026",
    shortDate: "28 Apr",
    year: 2026,
    title: "The death of the interface: designing for intent-driven AI",
    excerpt: "Interfaces aren’t disappearing—they are shifting from static menus to verifiable intent surfaces.",
    author: "Delta X",
    readTime: "6 min read",
    body: ["Chat is terrible at multi-step comparison and precise control. The future blends intent capture with crisp, structured visual controls."],
  },
  {
    id: "webby-peoples-voice-2026",
    category: "Press",
    date: "21 April 2026",
    shortDate: "21 Apr",
    year: 2026,
    title: "Delta X wins a Webby People’s Voice Award",
    excerpt: "Our cinematic experience for The Pendragon Cycle takes home global recognition at the 2026 Webby Awards.",
    author: "Delta X",
    readTime: "3 min read",
    body: ["Recognized by voters and judges alike for combining narrative depth, responsive choreography and real-time engineering discipline."],
  },
  {
    id: "hsnca-partnership-2026",
    category: "Press",
    date: "13 April 2026",
    shortDate: "13 Apr",
    year: 2026,
    title: "Backing what matters: our partnership with HSNCA",
    excerpt: "Bringing senior digital product thinking to a mission-driven community initiative.",
    author: "Delta X",
    readTime: "4 min read",
    body: ["Great product design belongs everywhere—especially where clarity and access directly support people in the real world."],
  },
  {
    id: "agent-first-brands",
    category: "Perspective",
    date: "3 April 2026",
    shortDate: "03 Apr",
    year: 2026,
    title: "Agent-first brands: adapting for AI-driven discovery",
    excerpt: "How structured content, clear positioning and semantic architecture shape how AI agents recommend your product.",
    author: "Delta X",
    readTime: "6 min read",
    body: ["When buyers delegate first-pass research to agents, ambiguity becomes invisible. Clear claims and clean markup win."],
  },
  {
    id: "webby-nomination-pendragon",
    category: "Press",
    date: "1 April 2026",
    shortDate: "01 Apr",
    year: 2026,
    title: "Delta X nominated for a Webby Award for The Pendragon Cycle",
    excerpt: "The Pendragon Cycle lands among the world’s top five digital experiences in Entertainment.",
    author: "Delta X",
    readTime: "3 min read",
    body: ["Built by a tightly knit senior squad in under twelve weeks, proving atmosphere and performance belong together."],
  },
  {
    id: "why-most-products-shouldnt-exist",
    category: "Perspective",
    date: "1 April 2026",
    shortDate: "01 Apr",
    year: 2026,
    title: "Why most digital products shouldn’t exist: focus on real value",
    excerpt: "Before committing a build budget, stress-test whether users actually need another app.",
    author: "Delta X",
    readTime: "5 min read",
    body: ["Saying no to weak feature ideas early saves founders months of runway and keeps teams focused on decisive utility."],
  },
  {
    id: "ai-infrastructure-not-product",
    category: "Perspective",
    date: "30 March 2026",
    shortDate: "30 Mar",
    year: 2026,
    title: "Why AI is your infrastructure, not your product",
    excerpt: "Customers buy solved problems and calmer workflows—never raw model tokens.",
    author: "Delta X",
    readTime: "5 min read",
    body: ["Bolt-on chatbots fade fast. Winning products embed intelligence quietly where users already make decisions."],
  },
  {
    id: "kill-generic-digital-2026",
    category: "Perspective",
    date: "11 March 2026",
    shortDate: "11 Mar",
    year: 2026,
    title: "How to kill generic digital in large organisations in 2026",
    excerpt: "Practical governance habits that protect originality without turning into bureaucracy.",
    author: "Delta X",
    readTime: "6 min read",
    body: ["Empower small cross-functional pods with clear taste benchmarks rather than committee approvals."],
  },
  {
    id: "offshore-model-ending",
    category: "Perspective",
    date: "24 February 2026",
    shortDate: "24 Feb",
    year: 2026,
    title: "AI is ending the offshore outsourcing model for agencies",
    excerpt: "Why headcount arbitrage breaks down when one senior designer-engineer pair outperforms a ten-person factory.",
    author: "Hardy Sidhu",
    readTime: "6 min read",
    body: ["Speed without context creates technical debt. Senior teams with direct client access win on both quality and total cost."],
  },
  {
    id: "digital-storytelling-healthcare",
    category: "Perspective",
    date: "18 February 2026",
    shortDate: "18 Feb",
    year: 2026,
    title: "Digital storytelling and patient engagement",
    excerpt: "Designing calm, transparent interfaces that reduce anxiety across clinical journeys.",
    author: "Delta X",
    readTime: "5 min read",
    body: ["Empathy in healthtech starts with legible typography, honest timing estimates and zero jargon."],
  },
  {
    id: "energy-management-software",
    category: "Perspective",
    date: "29 January 2026",
    shortDate: "29 Jan",
    year: 2026,
    title: "Software as the new interface to energy management",
    excerpt: "Distributed batteries and renewables shift grid differentiation from hardware to UX.",
    author: "Delta X",
    readTime: "6 min read",
    body: ["As storage commoditizes, the trading and monitoring surface becomes the core operating advantage."],
  },
  // Year 2025
  {
    id: "dx-2025-review",
    category: "Press",
    date: "29 December 2025",
    shortDate: "29 Dec",
    year: 2025,
    title: "Delta X in 2025: a year of momentum and mastery",
    excerpt: "Reflections on flagship launches, team growth across five cities and raising our craft bar.",
    author: "Delta X",
    readTime: "5 min read",
    body: ["2025 cemented our belief in staying small, senior and deeply embedded with ambitious founders."],
  },
  {
    id: "healthcare-empathic-intelligence",
    category: "Perspective",
    date: "12 December 2025",
    shortDate: "12 Dec",
    year: 2025,
    title: "Why healthcare needs empathic intelligence",
    excerpt: "Automation must free clinicians to be more human, not bury them in extra alerts.",
    author: "Delta X",
    readTime: "6 min read",
    body: ["The highest-value healthcare AI removes clerical drag while keeping clinical judgment unmistakably clear."],
  },
  {
    id: "experience-layer-entertainment",
    category: "Perspective",
    date: "9 December 2025",
    shortDate: "09 Dec",
    year: 2025,
    title: "The experience layer reshaping digital entertainment",
    excerpt: "Audiences expect interactive depth around every film, series and franchise launch.",
    author: "Hardy Sidhu",
    readTime: "5 min read",
    body: ["Modern fan communities don’t just watch trailers—they step inside worlds built to reward curiosity."],
  },
  {
    id: "design-talks-london-2025",
    category: "DX Talks",
    date: "14 October 2025",
    shortDate: "14 Oct",
    year: 2025,
    title: "Notes from our London product systems roundtable",
    excerpt: "Key takeaways from twenty product leads debating speed, systems and design debt.",
    author: "Delta X",
    readTime: "4 min read",
    body: ["Every leader in the room agreed: alignment comes from working prototypes, never slide decks."],
  },
  {
    id: "series-a-ux-mistakes",
    category: "Perspective",
    date: "18 August 2025",
    shortDate: "18 Aug",
    year: 2025,
    title: "Five UX mistakes that stall Series A enterprise deals",
    excerpt: "Where buyer trust breaks during live product demos—and how to fix it in weeks.",
    author: "Kevin Stewart",
    readTime: "6 min read",
    body: ["Enterprise buyers judge product maturity within ninety seconds of clicking into a trial environment."],
  },
  // Year 2024
  {
    id: "why-lean-senior-teams",
    category: "Perspective",
    date: "12 November 2024",
    shortDate: "12 Nov",
    year: 2024,
    title: "Why lean senior teams ship twice as fast",
    excerpt: "Removing hand-offs compresses feedback loops from weeks into single afternoons.",
    author: "Hardy Sidhu",
    readTime: "5 min read",
    body: ["When strategy, design and engineering sit in the same room, quality rises and politics vanish."],
  },
  {
    id: "motion-with-purpose",
    category: "Perspective",
    date: "22 July 2024",
    shortDate: "22 Jul",
    year: 2024,
    title: "Motion with purpose: choreography that clarifies",
    excerpt: "How spring physics and spatial transitions orient users instead of slowing them down.",
    author: "Bohdan Tkachuk",
    readTime: "4 min read",
    body: ["Good motion explains where something came from and where it went. Great motion feels invisible."],
  },
  {
    id: "zero-to-one-launch-playbooks",
    category: "Press",
    date: "14 March 2024",
    shortDate: "14 Mar",
    year: 2024,
    title: "Introducing Zero and One: fixed-scope sprints for founders",
    excerpt: "Two transparent sprint packages built to take startups from thesis to validated launch.",
    author: "Delta X",
    readTime: "3 min read",
    body: ["Founders need momentum and pricing certainty. Zero (15 days) and One (30 days) deliver both."],
  },
];

export const ALL_INSIGHTS: InsightArticle[] = [...FEATURED_INSIGHTS, ...ARCHIVE_INSIGHTS];

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface FaqCategory {
  id: string;
  number: string;
  title: string;
  items: FaqEntry[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "fq-cultural",
    number: "01",
    title: "Cultural",
    items: [
      {
        question: "What is it like to work with Delta X?",
        answer:
          "You work directly with the people doing the work. A small senior team stays with you from the first call to launch, so nothing gets lost in hand-offs.",
      },
      {
        question: "Will we work with the same people throughout?",
        answer:
          "Yes. The team you meet at the start is the team that ships the work. If we add a specialist along the way, you’ll know who they are and why they’re joining.",
      },
      {
        question: "Do you work with our in-house team?",
        answer:
          "Yes. Most projects are a mix: we work alongside your product and engineering teams, share our files and systems openly, and leave your people with everything they need to carry on without us.",
      },
      {
        question: "Which time zones do you work in?",
        answer:
          "Our team sits in Nashville, Florianópolis, London, Katowice and Banská Bystrica, so we cover the working day in Europe and the Americas. We agree a shared window for calls at the start.",
      },
      {
        question: "How often will we hear from you?",
        answer:
          "Every week at least. You get a short written update, a regular call to review the work, and a shared channel for everything in between.",
      },
    ],
  },
  {
    id: "fq-scope",
    number: "02",
    title: "Scope and pricing",
    items: [
      {
        question: "How do you price a project?",
        answer:
          "Most projects start with a clearly scoped first phase, so you know the cost before we begin. From there we either scope the next phase or move to an ongoing team. For startups there are two fixed prices: Zero, £20,000 for 15 days, and One, £40,000 for 30 days.",
      },
      {
        question: "Can we start with a short sprint first?",
        answer:
          "Yes, and it’s often the best way in. A short, fixed sprint answers one clear question, and you see how we work before committing to more.",
      },
      {
        question: "What happens if the scope changes mid-project?",
        answer:
          "It usually does, and that’s fine. We flag the change early, show what it does to time and cost, and agree the trade-off with you before any extra work starts.",
      },
      {
        question: "Is there a minimum project size?",
        answer:
          "There’s no fixed minimum. What matters is that the work is big enough to make a real difference, and we’ll tell you honestly if a smaller first step makes more sense.",
      },
      {
        question: "Do you offer support after launch?",
        answer:
          "Yes. We can stay on as an ongoing team for fixes, improvements and new features, or hand over cleanly to your people with the documentation they need.",
      },
    ],
  },
  {
    id: "fq-expertise",
    number: "03",
    title: "Expertise",
    items: [
      {
        question: "What is product design?",
        answer:
          "It’s deciding how a digital product works and how it feels to use. Not just how it looks. It covers the problem, the structure, the interface and the system behind it.",
      },
      {
        question: "How is product design different from UX or UI design?",
        answer:
          "UX looks at how a product works, UI at how it looks. Product design covers both and adds the business side: what to build, for whom and why, and how it will be measured once it ships.",
      },
      {
        question: "Can you work on an existing product?",
        answer:
          "Often that’s where we start. We review what’s there, find where people struggle and where the product has drifted, then improve it step by step without holding up your releases.",
      },
      {
        question: "Do you build the product too, or only design it?",
        answer:
          "Both. Our development team builds the products we design, so design and engineering move together from the first sprint. We can also hand the designs to your own developers.",
      },
      {
        question: "Which industries do you know best?",
        answer:
          "We’ve shipped most often in fintech, iGaming, entertainment, SaaS, ecommerce, energy and healthcare. Our clients page shows the work by industry.",
      },
    ],
  },
];
