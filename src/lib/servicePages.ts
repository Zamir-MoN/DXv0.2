import { CaseStudy } from "./data";

export type ServiceSlug =
  | "websites"
  | "mobile-applications"
  | "digital-platforms"
  | "ai-products-experiences";

export interface ServiceDiscipline {
  num: string;
  title: string;
  question: string;
  body: string;
}

export interface ServicePhase {
  phase: string;
  duration: string;
  title: string;
  summary: string;
  leaveWith: string;
  milestone?: string;
}

export interface ServiceOwnershipItem {
  num: string;
  title: string;
  badge: string;
  description: string;
  image: string;
}

export interface ServiceMetric {
  value: string;
  label: string;
  cta: string;
  href?: string;
  caseId?: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: ServiceSlug;
  metaTitle: string;
  metaDescription: string;
  breadcrumb: string;
  title: string;
  tagline: string;
  lede: string;
  primaryCta: string;
  secondaryCta?: string;
  heroStats: { value: string; label: string }[];
  overviewTitle: string;
  overviewLead: string;
  overviewParagraphs: string[];
  reelImage: string;
  reelCaption: string;
  reelMeta: string;
  partners?: { name: string; desc: string; kind: "strapi" | "sanity" }[];
  coverTitle: string;
  coverIntro: string;
  disciplines: ServiceDiscipline[];
  runTitle: string;
  runIntro: string;
  phases: ServicePhase[];
  ownTitle: string;
  ownIntro: string;
  ownership: ServiceOwnershipItem[];
  statement: string;
  caseStudies: CaseStudy[];
  resultsTitle: string;
  results: ServiceMetric[];
  faqTitle: string;
  faqLead: string;
  faqPerson: { name: string; role: string; image: string };
  faqs: ServiceFaq[];
}

export const SERVICE_PAGES: Record<ServiceSlug, ServicePageData> = {
  websites: {
    slug: "websites",
    metaTitle: "Website design and development — Delta X",
    metaDescription:
      "We design and build websites as products: clear on what you do, fast on every device and easy for your team to change without waiting for a developer.",
    breadcrumb: "Websites",
    title: "Websites",
    tagline: "Sites that turn a first visit into a first call.",
    lede: "Designed for what visitors came to do. Easy for your team to change. Built to last.",
    primaryCta: "See websites work",
    secondaryCta: "Have a question?",
    heroStats: [
      { value: "19", label: "Website awards" },
      { value: "2026", label: "Webby Winner" },
      { value: "12", label: "Websites deployed" },
      { value: "5/5", label: "on Clutch" },
    ],
    overviewTitle: "Fewer pages, more answers.",
    overviewLead:
      "Most websites are built for the launch and then left to age. We design and build sites as products: clear on what you do, fast on every device and easy for your team to change without waiting for a developer.",
    overviewParagraphs: [
      "That means the whole thing. Positioning and messaging. Information architecture and content. UX, UI and motion. A design system your team can extend. Engineering on the platform that fits, headless where it helps. Then search, analytics and a release rhythm that keep the site earning its place.",
      "One team from the first workshop to the hundredth publish. No handoff between the studio that designs it and the one that builds it.",
    ],
    reelImage: "/images/case-2.jpg",
    reelCaption: "Websites Reel · Editorial & Motion",
    reelMeta: "Next.js · Headless CMS · WebGL",
    partners: [
      {
        name: "Official Strapi partner",
        desc: "Certified team, with a direct line to Strapi’s engineers.",
        kind: "strapi",
      },
      {
        name: "Official Sanity partner",
        desc: "A certified Sanity team shipping structured content at scale.",
        kind: "sanity",
      },
    ],
    coverTitle: "From first brief to the hundredth page.",
    coverIntro:
      "Six disciplines that usually sit with three different suppliers. Here they share one table, so the story, the design and the code say the same thing.",
    disciplines: [
      {
        num: "01",
        title: "Positioning",
        question: "What are you really saying?",
        body: "Audience, message and proof. We agree what the site has to make someone believe before we draw a single page.",
      },
      {
        num: "02",
        title: "Structure",
        question: "Where does everything go?",
        body: "Information architecture, navigation and content models, built from what visitors look for, not from your org chart.",
      },
      {
        num: "03",
        title: "Experience",
        question: "How does it feel?",
        body: "UX, UI and motion. Accessible by default and built as a design system, so new pages don’t need a designer.",
      },
      {
        num: "04",
        title: "Engineering",
        question: "How is it built?",
        body: "Fast, secure and headless where it helps. A CMS your marketing team can run without filing a ticket.",
      },
      {
        num: "05",
        title: "Launch",
        question: "How does it land?",
        body: "Content migration, redirects, search and analytics set up before the switch, so nothing you’ve earned is lost.",
      },
      {
        num: "06",
        title: "Growth",
        question: "How does it improve?",
        body: "Testing, search and conversion work after launch. The site gets better every month, not every redesign.",
      },
    ],
    runTitle: "How it runs",
    runIntro:
      "Four phases with a clear end to each, so you always know where you are, what’s next and what you’ve already got.",
    phases: [
      {
        phase: "Phase 1",
        duration: "2 weeks",
        title: "Discover",
        summary: "Audience, message, constraints.",
        leaveWith: "A brief and a sitemap.",
        milestone: "Kickoff",
      },
      {
        phase: "Phase 2",
        duration: "2–3 weeks",
        title: "Define",
        summary: "Wireframe the key pages. Test the message. Agree the structure.",
        leaveWith: "An approved structure and content plan.",
      },
      {
        phase: "Phase 3",
        duration: "6–10 weeks",
        title: "Build",
        summary: "Design and engineering in one sprint rhythm.",
        leaveWith: "Working pages, every two weeks.",
        milestone: "Demo every 2 weeks",
      },
      {
        phase: "Phase 4",
        duration: "Ongoing",
        title: "Grow",
        summary: "Launch, measure, refine. We stay as long as it keeps paying back.",
        leaveWith: "A site that improves.",
        milestone: "Launch",
      },
    ],
    ownTitle: "What you own at the end.",
    ownIntro:
      "Not just a website. The message, the system, the code and the content model behind it, all yours, so your team keeps it moving after we step back.",
    ownership: [
      {
        num: "01",
        title: "Messaging",
        badge: "Strategy Document",
        description:
          "Audience, positioning and the words that carry them. Written down. Agreed. Yours.",
        image: "/images/insight-1.jpg",
      },
      {
        num: "02",
        title: "Design system",
        badge: "Figma Library",
        description:
          "Components, tokens and page templates. New pages without new design work.",
        image: "/images/case-3.jpg",
      },
      {
        num: "03",
        title: "Source code",
        badge: "Git Repositories",
        description:
          "Clean, documented, tested. In your repositories from day one.",
        image: "/images/team-6.jpg",
      },
      {
        num: "04",
        title: "CMS",
        badge: "Content Model",
        description:
          "Content types, fields and workflows set up for the people who publish.",
        image: "/images/insight-2.jpg",
      },
      {
        num: "05",
        title: "Measurement",
        badge: "Dashboards",
        description:
          "Analytics, events and the few numbers that tell you the site is working.",
        image: "/images/case-1.jpg",
      },
      {
        num: "06",
        title: "Publishing playbook",
        badge: "Runbook",
        description:
          "How to add pages, run tests and ship changes. Your team runs it without us.",
        image: "/images/team-5.jpg",
      },
    ],
    statement: "Websites we’ve shipped",
    caseStudies: [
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
          "Delivering feature-film visual atmosphere, layered parallax depth, and crisp motion without sacrificing instant loading on mobile devices.",
        outcome:
          "Recognized with nine international design honors including a Webby People’s Voice Award and sustained global engagement across 60+ countries.",
      },
      {
        id: "praemia",
        client: "Praemia REIM",
        industry: "Real estate",
        headline: "Repositioning Praemia for a digital-first future",
        description:
          "A redesign of Praemia REIM’s digital presence that makes its European real estate investment proposition clearer, consistent and easier to navigate.",
        image: "/images/insight-3.jpg",
        stats: [
          { value: "6→3", label: "Navigation levels, from six to three" },
          { value: "02 mo", label: "Concept to production launch" },
        ],
        tags: ["Website design", "Brand identity"],
        year: "2026",
        overview:
          "A unified pan-European corporate platform engineered around investor clarity, structured fund reporting, and multi-market editorial autonomy.",
        challenge:
          "Six layers of inherited regional navigation obscured core investment strategies and slowed institutional publishing teams.",
        outcome:
          "Compressed navigation depth from six levels to three and gave regional editors a structured headless CMS system to launch pages independently.",
      },
      {
        id: "immortals",
        client: "Immortals",
        industry: "iGaming",
        headline: "A clearer way to bet",
        description:
          "A redesign of the Immortals platform: simpler navigation, sharper live interactions and a more distinctive visual identity.",
        image: "/images/case-3.jpg",
        stats: [
          { value: "+43%", label: "Higher engagement on the site" },
          { value: "70%", label: "Faster to find a game" },
        ],
        tags: ["Product design", "Website design"],
        year: "2026",
        overview:
          "We stripped away visual clutter across live fixtures and discovery flows, rebuilding the experience around speed, legibility, and distinct brand presence.",
        challenge:
          "Dense promotional noise was burying live markets and forcing users through multiple dead ends on mobile.",
        outcome:
          "Lifted overall engagement by 43% and made finding any game 70% faster across desktop and mobile sessions.",
      },
    ],
    resultsTitle: "Results we can point to",
    results: [
      { value: "Webby", label: "People’s Choice 2026", cta: "See the case study", caseId: "pendragon" },
      { value: "02", label: "Months, concept to build", cta: "See the case study", caseId: "praemia" },
      { value: "43%", label: "Higher engagement on site", cta: "See the case study", caseId: "immortals" },
    ],
    faqTitle: "Questions we get",
    faqLead: "Straight answers to what buyers ask first. Anything else, drop us a line at",
    faqPerson: {
      name: "Roman Kalina",
      role: "Co-Founder & COO, Delta X",
      image: "/images/client-1.jpg",
    },
    faqs: [
      {
        question: "Which CMS do you build on?",
        answer:
          "The one your team will actually use. We choose it in Discover, based on who publishes, how often and what the site connects to, and we write down why. Publishing should never need a developer.",
      },
      {
        question: "Can you work with our in-house team?",
        answer:
          "Yes. We often work alongside marketing, brand and engineering teams, in your rituals and your tools. The aim is that your team owns more of the site at the end than at the start.",
      },
      {
        question: "Can you redesign without losing SEO?",
        answer:
          "Yes. We map every URL, set up redirects and carry over metadata before launch, then watch rankings and traffic closely in the weeks after the switch.",
      },
      {
        question: "Who owns the code and the content?",
        answer:
          "You do. The code lives in your repositories from day one, the design files in your Figma and the CMS in your name. When we step back, nothing is held back.",
      },
    ],
  },

  "mobile-applications": {
    slug: "mobile-applications",
    metaTitle: "Mobile app design and development — Delta X",
    metaDescription:
      "Apps people keep. Proposition, product, platform and growth, designed and built by one team, from first idea to the hundredth release.",
    breadcrumb: "Mobile applications",
    title: "Mobile applications",
    tagline: "Apps people keep.",
    lede: "Proposition, product, platform and growth, built by one team that stays after launch. Because the real work starts once people download it.",
    primaryCta: "See app work",
    secondaryCta: "Have a question?",
    heroStats: [
      { value: "39", label: "Products launched" },
      { value: "#1", label: "Kids app launch" },
      { value: "$100M+", label: "Raised by clients" },
      { value: "5/5", label: "on Clutch" },
    ],
    overviewTitle: "Better apps, not more apps.",
    overviewLead:
      "Anyone can ship an app. Few build one that earns a place on the home screen. We design and build mobile products people open every day, and the business underneath that makes them worth opening.",
    overviewParagraphs: [
      "That means the whole thing. The proposition and the business case. The roadmap and the MVP. The service, UX and UI. Native and cross-platform engineering, the APIs and the backend. The launch, the store listing and the onboarding. Then the analytics, CRM and release rhythm that keep it getting better.",
      "One team carries it from first idea to the hundredth release. No handoffs between agencies. No gap between the strategy deck and the code.",
    ],
    reelImage: "/images/case-3.jpg",
    reelCaption: "Mobile Craft · Native iOS & Android",
    reelMeta: "Swift · Kotlin · React Native",
    coverTitle: "From first idea to the hundredth release.",
    coverIntro:
      "Six disciplines that usually live in six different agencies. Here they sit at one table, so nothing gets lost between strategy, design and code.",
    disciplines: [
      {
        num: "01",
        title: "Proposition",
        question: "Why should this exist?",
        body: "Audience, jobs to be done, the business case and the metrics that prove it worked. We decide what the app is for before anyone opens a design tool.",
      },
      {
        num: "02",
        title: "Product",
        question: "What does it do first?",
        body: "MVP scope, roadmap, pricing and monetisation. A clear line between version one and everything after it.",
      },
      {
        num: "03",
        title: "Experience",
        question: "How does it feel?",
        body: "Service design, UX, UI and motion. Accessible by default and built as a design system, not a pile of screens.",
      },
      {
        num: "04",
        title: "Engineering",
        question: "How is it built?",
        body: "Native iOS and Android or cross-platform, chosen on merit. The APIs, integrations and backend it runs on.",
      },
      {
        num: "05",
        title: "Launch",
        question: "How does it land?",
        body: "Store presence, beta programmes, phased rollout and the first sixty seconds of onboarding.",
      },
      {
        num: "06",
        title: "Growth",
        question: "How does it live?",
        body: "Analytics, CRM, push and experimentation. A release rhythm that keeps the app getting better long after launch.",
      },
    ],
    runTitle: "How it runs",
    runIntro:
      "Four phases with a clear end to each, so you always know where you are, what’s next and what you’ve already got.",
    phases: [
      {
        phase: "Phase 1",
        duration: "2 weeks",
        title: "Discover",
        summary: "Users, business, constraints.",
        leaveWith: "A case and a plan.",
        milestone: "Kickoff",
      },
      {
        phase: "Phase 2",
        duration: "3 weeks",
        title: "Define",
        summary: "Prototype the core flows. Test with real people. Lock the MVP.",
        leaveWith: "A tested prototype and a locked MVP.",
      },
      {
        phase: "Phase 3",
        duration: "8–14 weeks",
        title: "Build",
        summary: "Design and engineering in one sprint rhythm.",
        leaveWith: "Working software, every two weeks.",
        milestone: "Demo every 2 weeks",
      },
      {
        phase: "Phase 4",
        duration: "Ongoing",
        title: "Grow",
        summary: "Launch, measure, release. We stay as long as it keeps paying back.",
        leaveWith: "Releases, measured.",
        milestone: "Launch",
      },
    ],
    ownTitle: "What you own at the end.",
    ownIntro:
      "Not just an app. The strategy, the system, the code and the playbook behind it, all yours, so it keeps running long after we step back.",
    ownership: [
      {
        num: "01",
        title: "Product strategy",
        badge: "Strategy Document",
        description:
          "The case, the audience and the roadmap. Written down. Agreed. Yours.",
        image: "/images/insight-1.jpg",
      },
      {
        num: "02",
        title: "Design system",
        badge: "Figma Library",
        description:
          "Components, tokens and rules. Every new feature ships faster than the last.",
        image: "/images/case-3.jpg",
      },
      {
        num: "03",
        title: "Source code",
        badge: "Git Repositories",
        description:
          "Clean, documented, tested. In your repositories from day one.",
        image: "/images/team-6.jpg",
      },
      {
        num: "04",
        title: "Platform and APIs",
        badge: "Cloud Accounts",
        description:
          "The backend, integrations and infrastructure the app depends on.",
        image: "/images/case-1.jpg",
      },
      {
        num: "05",
        title: "Measurement",
        badge: "Dashboards",
        description:
          "Events, dashboards and the few numbers that actually matter.",
        image: "/images/insight-2.jpg",
      },
      {
        num: "06",
        title: "Release playbook",
        badge: "Runbook",
        description:
          "How to ship, test and roll back. Your team runs it without us.",
        image: "/images/team-5.jpg",
      },
    ],
    statement: "Work that helped shape mobile",
    caseStudies: [
      {
        id: "bentkey",
        client: "Bentkey",
        industry: "Media & entertainment",
        headline: "A destination for modern kids’ entertainment",
        description:
          "A streaming platform for kids and families on every device, and a year embedded with Bentkey’s product and technology teams to help them grow.",
        image: "/images/case-2.jpg",
        stats: [
          { value: "#1", label: "Kids app" },
          { value: "4.7★", label: "Average rating" },
        ],
        tags: ["Product strategy", "Product design"],
        year: "2026",
        overview:
          "We crafted a playful, parent-trusted streaming experience across iOS, Android, tvOS, and web built around effortless discovery and zero dark patterns.",
        challenge:
          "Launching a new family streaming app against entrenched giants required unforgettable feel and rock-solid stability from day one.",
        outcome:
          "Reached #1 in the Kids App Store category with a 4.7★ average rating and zero design bottlenecks across a full year of sprints.",
      },
      {
        id: "streamlayer",
        client: "StreamLayer",
        industry: "Media & entertainment",
        headline: "Defining next-gen live sports engagement",
        description:
          "Next-generation video engagement for StreamLayer, giving live sports fans interactive features that put them in charge of how they watch.",
        image: "/images/case-3.jpg",
        stats: [
          { value: "58%", label: "Usability score increase" },
          { value: "+05", label: "New tech partnerships" },
        ],
        tags: ["Product strategy", "Product design"],
        year: "2025",
        overview:
          "Reimagined real-time watch-party overlays, live stats drawers, and micro-betting interactions inside a zero-distraction mobile video shell.",
        challenge:
          "Keeping rich interactive controls effortlessly thumb-friendly without obstructing live sports broadcasts.",
        outcome:
          "Boosted usability scores by 58% and directly helped unlock five major broadcast and technology partnerships.",
      },
      {
        id: "carehive",
        client: "CareHive",
        industry: "Healthcare",
        headline: "Guiding patients through complex care journeys",
        description:
          "How we designed CareHive’s care navigator, helping patients choose providers within their insurance network in four steps instead of fourteen.",
        image: "/images/insight-2.jpg",
        stats: [
          { value: "14→4", label: "Journey steps, from 14 to 4" },
          { value: "2 mo", label: "To deliver the MVP" },
        ],
        tags: ["Product design", "Software development"],
        year: "2026",
        overview:
          "Turned a stressful insurance lookup maze into a calm, guided mobile experience that surfaces in-network care options clearly and fast.",
        challenge:
          "Strict healthcare compliance and dense provider directories made mobile triage overwhelming for first-time patients.",
        outcome:
          "Compressed the core journey from 14 steps down to 4 and shipped a production-ready MVP in just two months.",
      },
    ],
    resultsTitle: "Results we can point to",
    results: [
      { value: "100+", label: "Live interactive games rolled out", cta: "See the case study", caseId: "streamlayer" },
      { value: "58%", label: "Usability score increase", cta: "See the case study", caseId: "streamlayer" },
      { value: "#1", label: "Kids App Store launch", cta: "See the case study", caseId: "bentkey" },
    ],
    faqTitle: "Questions we get",
    faqLead: "Straight answers to what buyers ask first. Anything else, drop us a line at",
    faqPerson: {
      name: "Hardy Sidhu",
      role: "Founder & CEO, Delta X",
      image: "/images/client-1.jpg",
    },
    faqs: [
      {
        question: "Native or cross-platform?",
        answer:
          "Whichever serves the product. Native when the app lives on the device: camera, sensors, heavy motion, offline. Cross-platform when one team and one codebase get you to both stores faster without the user noticing. We decide it in Discover, with the reasons written down.",
      },
      {
        question: "Can you work with our in-house team?",
        answer:
          "Yes. We often embed with product, design and engineering teams, in your rituals and your tools. The aim is that your team owns more of the app at the end than at the start.",
      },
      {
        question: "Can you take over an existing app?",
        answer:
          "Yes. We start with an audit of the code, the store ratings and the numbers, then agree what to fix, what to rebuild and what to leave alone. Most takeovers ship a first improvement within weeks, not months.",
      },
      {
        question: "Who owns the code and the IP?",
        answer:
          "You do. The code lives in your repositories from day one, the design files in your Figma, the accounts in your name. When we step back, nothing is held back.",
      },
    ],
  },

  "digital-platforms": {
    slug: "digital-platforms",
    metaTitle: "Digital platforms: portals, tools and SaaS products — Delta X",
    metaDescription:
      "We design and build customer portals, enterprise tools and SaaS products that make complex data, permissions and workflows readable every day.",
    breadcrumb: "Digital platforms",
    title: "Digital platforms",
    tagline: "Portals and tools your customers and teams run on.",
    lede: "Designed around the decisions people make in them. Built as systems, so they grow without a rebuild.",
    primaryCta: "See platform work",
    secondaryCta: "Have a question?",
    heroStats: [
      { value: "04", label: "Enterprise tools" },
      { value: "16", label: "Market roll-outs" },
      { value: "A–C", label: "Series funded" },
      { value: "5/5", label: "on Clutch" },
    ],
    overviewTitle: "Complex inside. Clear on screen.",
    overviewLead:
      "Platforms are where complexity piles up: data, permissions, workflows and years of decisions nobody remembers. We design and build customer portals, enterprise tools and SaaS products that make it readable for the people who use them every day.",
    overviewParagraphs: [
      "That means the whole thing. The product strategy and the roadmap. The information architecture and the workflows. UX, UI and a design system built to scale. Front-end and back-end engineering, the APIs and the integrations. Then the analytics and release rhythm that keep it improving as your users and data grow.",
      "One team carries it from the first workshop to the hundredth release. No handoffs between strategy, design and code. No gap between the spec and the screen.",
    ],
    reelImage: "/images/case-1.jpg",
    reelCaption: "Platform Systems · Telemetry & SaaS",
    reelMeta: "Enterprise UX · Design Systems · APIs",
    coverTitle: "From hidden complexity to shared understanding.",
    coverIntro:
      "Six disciplines that usually live in six different teams. Here they sit at one table, so the logic, the interface and the code stay in step.",
    disciplines: [
      {
        num: "01",
        title: "Product",
        question: "What problem does it solve?",
        body: "Users, workflows, the business case and the metrics that prove it worked. We agree what the platform is for before anyone opens a design tool.",
      },
      {
        num: "02",
        title: "Structure",
        question: "Where does everything live?",
        body: "Information architecture, roles, permissions and data models, built around the decisions people make, not the database.",
      },
      {
        num: "03",
        title: "Experience",
        question: "How does it read?",
        body: "UX, UI and data visualisation. Dense information made legible, and built as a design system, not a pile of screens.",
      },
      {
        num: "04",
        title: "Engineering",
        question: "How is it built?",
        body: "Front end, back end, APIs and integrations, chosen on merit. Modular, so new features don’t mean a rewrite.",
      },
      {
        num: "05",
        title: "Launch",
        question: "How does it land?",
        body: "Migration, phased rollout, training and support, so teams move over without losing a day’s work.",
      },
      {
        num: "06",
        title: "Growth",
        question: "How does it live?",
        body: "Analytics, feedback loops and a release rhythm that keep the platform improving as your users and data grow.",
      },
    ],
    runTitle: "How it runs",
    runIntro:
      "Four phases with a clear end to each, so you always know where you are, what’s next and what you’ve already got.",
    phases: [
      {
        phase: "Phase 1",
        duration: "2 weeks",
        title: "Discover",
        summary: "Users, data, constraints.",
        leaveWith: "A case and a plan.",
        milestone: "Kickoff",
      },
      {
        phase: "Phase 2",
        duration: "3 weeks",
        title: "Define",
        summary: "Prototype the core workflows. Test with real users. Lock the MVP.",
        leaveWith: "A tested prototype and a locked MVP.",
      },
      {
        phase: "Phase 3",
        duration: "10–16 weeks",
        title: "Build",
        summary: "Design and engineering in one sprint rhythm.",
        leaveWith: "Working software, every two weeks.",
        milestone: "Demo every 2 weeks",
      },
      {
        phase: "Phase 4",
        duration: "Ongoing",
        title: "Grow",
        summary: "Launch, measure, release. We stay as long as it keeps paying back.",
        leaveWith: "Releases, measured.",
        milestone: "Launch",
      },
    ],
    ownTitle: "What you own at the end.",
    ownIntro:
      "Not just a platform. The strategy, the system, the code and the documentation behind it, all yours, so it keeps running long after we step back.",
    ownership: [
      {
        num: "01",
        title: "Product strategy",
        badge: "Strategy Document",
        description:
          "The case, the users and the roadmap. Written down. Agreed. Yours.",
        image: "/images/insight-1.jpg",
      },
      {
        num: "02",
        title: "Design system",
        badge: "Figma Library",
        description:
          "Components, tokens and patterns for dense data. Every new feature ships faster than the last.",
        image: "/images/case-3.jpg",
      },
      {
        num: "03",
        title: "Source code",
        badge: "Git Repositories",
        description:
          "Clean, documented, tested. In your repositories from day one.",
        image: "/images/team-6.jpg",
      },
      {
        num: "04",
        title: "Platform and APIs",
        badge: "Cloud Accounts",
        description:
          "The backend, integrations and infrastructure the platform depends on.",
        image: "/images/case-1.jpg",
      },
      {
        num: "05",
        title: "Measurement",
        badge: "Dashboards",
        description:
          "Events, dashboards and the few numbers that actually matter.",
        image: "/images/insight-4.jpg",
      },
      {
        num: "06",
        title: "Release playbook",
        badge: "Runbook",
        description:
          "How to ship, test and roll back. Your team runs it without us.",
        image: "/images/team-5.jpg",
      },
    ],
    statement: "Work that helped shape platforms",
    caseStudies: [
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
          "Operators were switching between four legacy interfaces during volatile market spikes, delaying critical dispatch decisions.",
        outcome:
          "Cut operator cognitive load by 55% and accelerated incident response 2.5x across Europe’s active battery fleets.",
      },
      {
        id: "carehive",
        client: "CareHive",
        industry: "Healthcare",
        headline: "Guiding patients through complex care journeys",
        description:
          "How we designed CareHive’s care navigator, helping patients choose providers within their insurance network in four steps instead of fourteen.",
        image: "/images/insight-2.jpg",
        stats: [
          { value: "14→4", label: "Journey steps, from 14 to 4" },
          { value: "2 mo", label: "To deliver the MVP" },
        ],
        tags: ["Product design", "Software development"],
        year: "2026",
        overview:
          "Consolidated insurance eligibility rules, network mapping, and appointment booking inside a single readable platform experience.",
        challenge:
          "Legacy workflows buried patients in jargon and forced support teams to intervene on almost every request.",
        outcome:
          "Reduced core navigation from 14 steps to 4 and launched the production MVP inside two months.",
      },
      {
        id: "paradigm",
        client: "Paradigm Health",
        industry: "Healthcare",
        headline: "Scaling care without losing connection",
        description:
          "In six weeks we built Paradigm Health an AI-enabled model that makes boutique, high-touch healthcare repeatable, scalable and profitable.",
        image: "/images/team-5.jpg",
        stats: [
          { value: "6 wks", label: "To an AI-enabled care model" },
          { value: "1", label: "Product vision across the business" },
        ],
        tags: ["Product strategy", "Product design"],
        year: "2026",
        overview:
          "Aligned clinical ops, leadership, and engineering around a modular service blueprint capable of supporting rapid multi-clinic expansion.",
        challenge:
          "High-touch care workflows depended entirely on manual coordination across disconnected spreadsheets and email chains.",
        outcome:
          "Shipped a unified operating vision and interactive platform prototype in six weeks, unlocking Series A readiness.",
      },
    ],
    resultsTitle: "Results we can point to",
    results: [
      { value: "07", label: "Markets rolled out live", cta: "See the case study", caseId: "alpiq" },
      { value: "90%", label: "Reduction in admin tasks", cta: "See the case study", caseId: "carehive" },
      { value: "Series A", label: "Funding acquired", cta: "See the case study", caseId: "paradigm" },
    ],
    faqTitle: "Questions we get",
    faqLead: "Straight answers to what buyers ask first. Anything else, drop us a line at",
    faqPerson: {
      name: "Hardy Sidhu",
      role: "Founder & CEO, Delta X",
      image: "/images/client-1.jpg",
    },
    faqs: [
      {
        question: "Can you modernise a legacy tool?",
        answer:
          "Yes. We start with an audit of the product, the data and the workflows, then agree what to fix, what to rebuild and what to leave alone. Most teams see a first improvement within weeks, not months.",
      },
      {
        question: "Can you work with our in-house team?",
        answer:
          "Yes. We often embed with product, design and engineering teams, in your rituals and your tools. The aim is that your team owns more of the platform at the end than at the start.",
      },
      {
        question: "How do you handle complex data and roles?",
        answer:
          "We map the data, roles and permissions first, with the people who use them. Then we design each view around the decisions that role makes. On the Alpiq portal, that cut cognitive load by 55% in testing.",
      },
      {
        question: "Who owns the code and the IP?",
        answer:
          "You do. The code lives in your repositories from day one, the design files in your Figma, the accounts in your name. When we step back, nothing is held back.",
      },
    ],
  },

  "ai-products-experiences": {
    slug: "ai-products-experiences",
    metaTitle: "AI products and experiences, designed and built — Delta X",
    metaDescription:
      "Agents, assistants and automation people trust. We design and build AI products with the intelligence built in, not bolted on, and hand you all of it.",
    breadcrumb: "AI products & experiences",
    title: "AI products & experiences",
    tagline: "New products built around AI.",
    lede: "Intelligence built in, not bolted on: AI as the infrastructure, doing real work for the people who use it. You see results, not the model.",
    primaryCta: "See AI work",
    secondaryCta: "Have a question?",
    heroStats: [
      { value: "08", label: "AI tools launched" },
      { value: "02", label: "AI roadmaps created" },
      { value: "100+", label: "Automations rolled-out" },
      { value: "5/5", label: "on Clutch" },
    ],
    overviewTitle: "AI people trust, not AI for show.",
    overviewLead:
      "Anyone can add a chatbot. Few build AI that people rely on twice. We design and build products where the intelligence does real work: agents, assistants and automation that understand intent, show their reasoning and know when to hand back to a person.",
    overviewParagraphs: [
      "That means the whole thing. The use case and the business case. The data, the model choice and the evaluation. The conversation design, UX and UI. The engineering, the APIs and the guardrails. Then the monitoring, feedback and release rhythm that keep it accurate after launch.",
      "One team carries it from first idea to the hundredth release. No handoff between the people who prototype it and the people who make it safe to ship.",
    ],
    reelImage: "/images/insight-4.jpg",
    reelCaption: "Applied AI · Agents & Guardrails",
    reelMeta: "LLM Systems · Evaluations · UX",
    coverTitle: "From first prompt to the hundredth release.",
    coverIntro:
      "Six disciplines that usually live in six different teams. Here they sit at one table, so nothing gets lost between the model, the interface and the code.",
    disciplines: [
      {
        num: "01",
        title: "Use case",
        question: "Why should this be AI?",
        body: "The job, the user and the business case. We test whether AI is the right answer before anyone writes a prompt.",
      },
      {
        num: "02",
        title: "Data",
        question: "What does it learn from?",
        body: "Sources, quality, privacy and access. The foundation that decides whether the output can be trusted.",
      },
      {
        num: "03",
        title: "Experience",
        question: "How does it feel?",
        body: "Conversation design, UX and UI for intent-driven products. People see what the AI did, and why.",
      },
      {
        num: "04",
        title: "Engineering",
        question: "How is it built?",
        body: "Models chosen on merit, plus retrieval, agents and integrations. Evaluated against real tasks, not demos.",
      },
      {
        num: "05",
        title: "Guardrails",
        question: "How does it stay safe?",
        body: "Testing, human review and fallbacks built in from day one. Clear limits on what it will and won’t do.",
      },
      {
        num: "06",
        title: "Growth",
        question: "How does it improve?",
        body: "Monitoring, feedback and evaluation runs that keep it accurate as your data and users change.",
      },
    ],
    runTitle: "How it runs",
    runIntro:
      "Four phases with a clear end to each, so you always know where you are, what’s next and what you’ve already got.",
    phases: [
      {
        phase: "Phase 1",
        duration: "2 weeks",
        title: "Discover",
        summary: "Use case, data, constraints.",
        leaveWith: "A case and a plan.",
        milestone: "Kickoff",
      },
      {
        phase: "Phase 2",
        duration: "2–3 weeks",
        title: "Define",
        summary: "Prototype with real data. Test with real people. Lock the MVP.",
        leaveWith: "A tested prototype and a locked MVP.",
      },
      {
        phase: "Phase 3",
        duration: "6–12 weeks",
        title: "Build",
        summary: "Design, engineering and evaluation together.",
        leaveWith: "Working software, every two weeks.",
        milestone: "Demo every 2 weeks",
      },
      {
        phase: "Phase 4",
        duration: "Ongoing",
        title: "Grow",
        summary: "Launch, monitor, improve. We stay as long as it keeps paying back.",
        leaveWith: "Releases, measured.",
        milestone: "Launch",
      },
    ],
    ownTitle: "What you own at the end.",
    ownIntro:
      "Not just a model. The strategy, the system, the code and the evaluation behind it, all yours, so it keeps working long after we step back.",
    ownership: [
      {
        num: "01",
        title: "AI strategy",
        badge: "Strategy Document",
        description:
          "The use case, the data plan and the success measures. Written down. Agreed. Yours.",
        image: "/images/insight-1.jpg",
      },
      {
        num: "02",
        title: "Design system",
        badge: "Live System",
        description:
          "Components and patterns for AI interfaces: prompts, answers, sources and handoffs.",
        image: "/images/case-3.jpg",
      },
      {
        num: "03",
        title: "Source code",
        badge: "Git Repositories",
        description:
          "Clean, documented, tested. In your repositories from day one.",
        image: "/images/team-6.jpg",
      },
      {
        num: "04",
        title: "Evaluation suite",
        badge: "Test Sets",
        description:
          "The tasks, test data and scores that tell you the AI is still doing its job.",
        image: "/images/insight-4.jpg",
      },
      {
        num: "05",
        title: "Platform and APIs",
        badge: "Cloud Accounts",
        description:
          "The models, retrieval, integrations and infrastructure it runs on.",
        image: "/images/case-1.jpg",
      },
      {
        num: "06",
        title: "Release playbook",
        badge: "Runbook",
        description:
          "How to ship, test, monitor and roll back. Your team runs it without us.",
        image: "/images/team-5.jpg",
      },
    ],
    statement: "Work that helped shape AI",
    caseStudies: [
      {
        id: "mobeus",
        client: "Mobeus",
        industry: "AI",
        headline: "A new kind of digital retail experience",
        description:
          "Three years with Mobeus turning immersive webcam technology into two-way digital retail, built on customer data and artificial intelligence.",
        image: "/images/insight-4.jpg",
        stats: [
          { value: "3 yrs", label: "Years of partnership" },
          { value: "2024", label: "Showcased at Dreamforce" },
        ],
        tags: ["Product design", "Intelligent interfaces"],
        year: "2026",
        overview:
          "Built a real-time conversational retail assistant combining live computer vision, CRM context, and transparent recommendation reasoning.",
        challenge:
          "Making AI-guided product advice feel warm, grounded, and verifiable instead of robotic or intrusive.",
        outcome:
          "Featured onstage at Dreamforce and expanded across global enterprise retail pilots over a three-year partnership.",
      },
      {
        id: "appgpt",
        client: "AppGPT",
        industry: "AI",
        headline: "Language-first enterprise automation",
        description:
          "Product strategy, experience design and positioning for AppGPT, a no-code enterprise workflow builder that works through conversation.",
        image: "/images/case-3.jpg",
        stats: [
          { value: "8 wks", label: "From idea to App Store" },
          { value: "30", label: "Individual agent skills designed" },
        ],
        tags: ["Product design", "Brand identity"],
        year: "2026",
        overview:
          "Translated complex multi-step enterprise integrations into natural language prompts backed by visual verification and explicit approval gates.",
        challenge:
          "Earning executive trust for autonomous workflows inside regulated organizations.",
        outcome:
          "Shipped from concept to App Store in 8 weeks with 30 audited, composable agent skills.",
      },
      {
        id: "triplekey",
        client: "TripleKey",
        industry: "SaaS",
        headline: "A transparency layer for software",
        description:
          "TripleKey lets technical and non-technical executives judge their software on the same evidence.",
        image: "/images/case-1.jpg",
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
          "Re-architected reporting flows and narrative dashboards that directly supported TripleKey’s Series B raise.",
      },
    ],
    resultsTitle: "Results we can point to",
    results: [
      { value: "03", label: "Industry use cases piloted", cta: "See the case study", caseId: "mobeus" },
      { value: "30", label: "Individual agent skills designed", cta: "See the case study", caseId: "appgpt" },
      { value: "06", label: "Areas of business AI explored", cta: "See the case study", caseId: "triplekey" },
    ],
    faqTitle: "Questions we get",
    faqLead: "Straight answers to what buyers ask first. Anything else, drop us a line at",
    faqPerson: {
      name: "Hardy Sidhu",
      role: "Founder & CEO, Delta X",
      image: "/images/client-1.jpg",
    },
    faqs: [
      {
        question: "Which models do you use?",
        answer:
          "Whichever does the job best for the cost and the risk. We compare options against your real tasks in Discover, write down why we chose one, and build so you can switch models later without a rewrite.",
      },
      {
        question: "Is our data safe?",
        answer:
          "We agree access, retention and privacy rules with you in Discover, before any data moves. Where it matters, data stays in your own accounts and a person reviews the output from the first release.",
      },
      {
        question: "Can you add AI to an existing product?",
        answer:
          "Yes, and that’s often where it pays back fastest. We find the tasks where AI saves real time, test them with real users, then ship them inside the product people already use.",
      },
      {
        question: "Who owns the code and the IP?",
        answer:
          "You do. The code, prompts, evaluation sets and design files live in your accounts from day one. When we step back, nothing is held back.",
      },
    ],
  },
};

export const ALL_SERVICE_SLUGS: ServiceSlug[] = [
  "websites",
  "mobile-applications",
  "digital-platforms",
  "ai-products-experiences",
];
