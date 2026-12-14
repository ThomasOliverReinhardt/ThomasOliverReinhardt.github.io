export type LensId =
  | "operator"
  | "reputation"
  | "growth"
  | "ai"
  | "community"
  | "brand";

export type CaseStudyId =
  | "m4markets"
  | "covesight"
  | "milio"
  | "aya"
  | "mimo"
  | "oneofus";

export type ProofCategory =
  | "All"
  | "AI & products"
  | "Reputation & ORM"
  | "Growth & ads"
  | "Community & bots"
  | "Brand, SEO & video";

export interface HeadlineMetric {
  value: string;
  label: string;
  context: string;
}

export interface RoleLens {
  id: LensId;
  label: string;
  eyebrow: string;
  headline: string;
  summary: string;
  whatIOwn: string[];
  toolsUsed: string[];
  linkedStudies: { id: CaseStudyId; label: string }[];
  activeLanes: string[];
}

export interface ReputationPillar {
  index: string;
  title: string;
  tag: string;
  description: string;
  practices: string[];
}

export interface VoiceStandardExample {
  eyebrow: string;
  scenario: string;
  templateLabel: string;
  templateCopy: string;
  humanLabel: string;
  humanCopy: string;
  why: string;
}

export interface CaseStudy {
  id: CaseStudyId;
  name: string;
  period: string;
  eyebrow: string;
  statusTag: string;
  primaryImage: string;
  primaryAlt: string;
  primaryFit: "cover" | "contain";
  primaryWidth: number;
  primaryHeight: number;
  primaryCaption?: string;
  secondaryImage?: string;
  secondaryAlt?: string;
  secondaryFit?: "cover" | "contain";
  secondaryWidth?: number;
  secondaryHeight?: number;
  diagramMode?: "m4-architecture" | "covesight-mobile" | "milio-ecosystem";
  stats: string[];
  problem: string;
  builtAndChanged: string[];
  outcomes: string[];
  lesson: string;
  links?: { label: string; href: string }[];
}

export interface ProofCard {
  id: string;
  category: Exclude<ProofCategory, "All">;
  title: string;
  subtitle: string;
  image?: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
  imageWidth?: number;
  imageHeight?: number;
  schematic?: "reddit-mcp" | "orm-s1-s4";
  detail: string;
  metrics: string[];
  links?: { label: string; href: string }[];
}

export interface TimelineEntry {
  id: string;
  period: string;
  organization: string;
  role: string;
  location: string;
  summary: string;
  bullets: string[];
  nestedBrands?: {
    name: string;
    period: string;
    role: string;
    detail: string;
  }[];
}

export interface ToolGroup {
  category: string;
  items: string[];
}

export const SITE_META = {
  name: "Thomas Reinhardt",
  fullName: "Thomas Oliver Reinhardt",
  location: "Germany & Manila (EU + APAC timezones)",
  languages: "Native German, Fluent English",
  email: "thomasoliverreinhardt@gmail.com",
  calendly: "https://calendly.com/thomasoliverreinhardt/30min",
  linkedin: "https://www.linkedin.com/in/thomasoliverreinhardt/",
  github: "https://github.com/ThomasOliverReinhardt",
  resumeHref: "./Thomas-Reinhardt-Resume.pdf",
};

export const HERO_CONTENT = {
  eyebrow: "Growth, community & marketing systems · Fintech, crypto, consumer apps & AI",
  headline: "Community and reputation lead. I build my own tools.",
  subhead:
    "8 years in crypto and fintech communities. I held a community together through a co-founder's exit and a rebrand, and grew Aya to 292k users before its app existed. These days I build the bots, dashboards, and apps myself with AI coding agents. Community is where I started, and it's still where I'm sharpest.",
  availability: "Full EU & APAC timezone overlap (Manila & Germany) · Open to senior remote roles",
  snapshotIndex: [
    { id: "m4markets" as CaseStudyId, label: "M4Markets systems", tag: "Mini App · ORM · AI" },
    { id: "covesight" as CaseStudyId, label: "CoveSight", tag: "Web/iOS/Android · Ads" },
    { id: "milio" as CaseStudyId, label: "Milio", tag: "iOS live · 14-lang ASO" },
    { id: "aya" as CaseStudyId, label: "AyaGames", tag: "292k+ pre-launch users" },
    { id: "mimo" as CaseStudyId, label: "Mimo, Parallel & TenX", tag: "$80M TVL · 3.3 to 4.6" },
    { id: "oneofus" as CaseStudyId, label: "ONE OF US.fit", tag: "7,000+ IRL participants" },
  ],
};

export const HEADLINE_METRICS: HeadlineMetric[] = [
  {
    value: "292k+",
    label: "Pre-launch users acquired",
    context: "AyaGames Telegram mini-game built before core wallet launch (15k active players, 100k+ news channel).",
  },
  {
    value: "161.8k",
    label: "X followers at peak",
    context: "Plus 20k+ peak Telegram members across the Mimo, Kuma, Parallel, Aya, and ONE OF US.fit ecosystem.",
  },
  {
    value: "$80M",
    label: "Peak DeFi TVL supported",
    context: "Sole public comms, DAO governance, and engineering escalation owner for Parallel & Kuma over ~5 years.",
  },
  {
    value: "3.3 to 4.6",
    label: "App Store rating in 2 weeks",
    context: "TenX (2019): German power users on the card waitlist. Google Play sat at 4.8 from 497 reviews (Apr 2020).",
  },
  {
    value: "7,000+",
    label: "IRL event participants",
    context: "Global fitness x crypto activations, creator collaborations, and Telegram retention loops in 2025.",
  },
  {
    value: "1,800+",
    label: "Compliance-tested texts",
    context: "Member-facing bot copy across 8 locales verified with automated no-advice CI checks at M4Markets.",
  },
];

export const ROLE_LENSES: RoleLens[] = [
  {
    id: "operator",
    label: "Full-stack operator",
    eyebrow: "Default view · Cross-functional marketing & product execution",
    headline: "One operator across community, reputation, attribution, agencies, and AI tooling.",
    summary:
      "At M4Markets, I started by scoping a 7-market APAC community plan and weekly trader campaigns. Because traders spend most of their time inside product tools, I also stepped across the wider marketing org to build the Telegram Mini App, write a 3-layer attribution spec, draft S1-S4 reputation playbooks, review agencies, and automate explainer video workflows.",
    whatIOwn: [
      "Build Telegram bots, mobile apps, Discord bots, MCP servers, and local ops dashboards solo with AI coding agents.",
      "Run community channels, sentiment tracking, Reddit/Discord ops, and crisis escalation alongside Legal, Compliance, Product, and Support.",
      "Connect paid and organic growth: Meta CAPI, Apple Search Ads, 14-language ASO, technical SEO audits, and clean-room AEO checks.",
      "Review external ORM, SEO, and analytics agencies on accuracy and compliance before bringing core execution in-house.",
    ],
    toolsUsed: [
      "Telegram Bot API & Mini Apps",
      "Discord & Reddit ops",
      "PostHog & SQL",
      "Meta & Apple Search Ads",
      "OpenAEO & SEMrush",
      "Claude Code, Remotion & ffmpeg",
    ],
    linkedStudies: [
      { id: "m4markets", label: "M4Markets systems" },
      { id: "covesight", label: "CoveSight" },
      { id: "aya", label: "AyaGames" },
    ],
    activeLanes: ["community", "reputation", "product", "growth", "creative", "ai"],
  },
  {
    id: "reputation",
    label: "Reputation, crisis & VoC",
    eyebrow: "Early-warning monitoring · S1-S4 escalation · Voice of Customer",
    headline: "Spot brand risk early in real threads, then feed user friction back into Product.",
    summary:
      "Most reputation problems show up in Reddit, Discord, or review threads long before leadership sees a ticket spike. From holding TenX and Mimo steady through a co-founder's exit and rebrand to writing a 26-page S1-S4 ORM playbook at a regulated broker, I keep public responses plain-spoken and backed by clear internal rules.",
    whatIOwn: [
      "Authored a 26-page ORM governance framework with S1-S4 severity tiers, channel SLAs, and Legal/Compliance/Support sign-off paths.",
      "Built a TypeScript MCP server for a financial services client mapping 26k+ AI citations across 2,500+ URLs with disclosed replies and human review.",
      "Handled public crisis comms through the TenX-to-Mimo rebrand and co-founder exit using Sprinklr, Hootsuite, Support, and Legal workflows.",
      "Turned player friction into Figma UX specs (Aya), traced smart-contract bugs on block explorers (Parallel/Kuma), and localized Onfido KYC flows in German.",
    ],
    toolsUsed: [
      "Reddit & Discord moderation",
      "App Store & Google Play ops",
      "Sprinklr & Hootsuite",
      "Reddit citation MCP",
      "Figma UX handoffs",
      "Release-blocking CI compliance checks",
    ],
    linkedStudies: [
      { id: "m4markets", label: "ORM & compliance" },
      { id: "mimo", label: "TenX / Mimo crisis" },
      { id: "milio", label: "65k-review study" },
    ],
    activeLanes: ["community", "reputation", "product"],
  },
  {
    id: "growth",
    label: "Growth, attribution & paid/organic",
    eyebrow: "Funnels · Organic + paid dashboards · SEO, ASO & AEO/GEO",
    headline: "Tie every channel to the people who stay.",
    summary:
      "Vanity traffic hides unit-economics problems fast. Across client and solo builds, I've scaled pre-launch funnels, lifted App Store ratings from 3.3 to 4.6 in two weeks, wired Meta CAPI and Apple Search Ads, caught 3.5x scraper inflation in PostHog, and mapped cross-channel UTM and revenue attribution.",
    whatIOwn: [
      "Wrote M4Markets' 3-layer attribution and UTM spec connecting paid ads, web events, CRM deposits, and messaging retention (agreed in principle; build next).",
      "Built CoveSight's 8-source local Ops Dashboard (Stripe, PostHog HogQL, Meta Ads, Apple Search Ads, Cloudflare, Neon Postgres, Worker API, nightly scans).",
      "Audited CoveSight funnel data: caught ~1,000 scrapers in ~1,700 monthly PostHog web visitors (3.5x inflation) and measured $2.89 Meta registrations.",
      "Executed 100+ coordinated X campaigns (+400% interactions), a 2,044-URL 11-language SEO audit, 14-language ASO, and 25-prompt OpenAEO reviews.",
    ],
    toolsUsed: [
      "PostHog (HogQL)",
      "Meta Ads & CAPI",
      "TikTok Events API",
      "Apple Search Ads",
      "Search Console & OpenSEO",
      "OpenAEO & Schema / llms.txt",
    ],
    linkedStudies: [
      { id: "covesight", label: "CoveSight growth lab" },
      { id: "aya", label: "AyaGames funnel" },
      { id: "m4markets", label: "Attribution spec" },
    ],
    activeLanes: ["growth", "creative", "ai"],
  },
  {
    id: "ai",
    label: "AI workflows & built products",
    eyebrow: "Hands-on builder · AI coding agents · Production pipelines",
    headline: "From scoping external devs to building apps, bots, and media pipelines myself.",
    summary:
      "I still scope and manage external engineers when needed, and I now build production bots, mobile apps, and automated creative pipelines directly with AI coding agents. That lets teams validate working software in weeks and gives me direct fluency with engineering, design, and IT security.",
    whatIOwn: [
      "Built the M4Markets Telegram bot and Mini App direction with AI coding agents (Python/FastAPI + React/Cloudflare Workers, 4,800+ automated CI tests).",
      "Built CoveSight solo: web, iOS, and Android apps, Linux VPS collector checking 100k+ monthly remote listings, AI resume scoring (24h auto-delete), and weekly OpenAEO runs.",
      "Built Milio (Expo React Native iOS/Android app with encrypted on-device diary, Cloudflare AI proxy, Discord bot, and a 73s Blender + Kling trailer).",
      "Built an unattended Remotion + ElevenLabs + ffmpeg explainer pipeline for regulated financial video, plus AI-cinema UGC ads with Whisper caption QA.",
    ],
    toolsUsed: [
      "Claude Code & Codex",
      "React, TypeScript & Expo",
      "Python, FastAPI & Postgres",
      "Cloudflare Workers & Durable Objects",
      "Remotion, Blender & ffmpeg",
      "ElevenLabs & Higgsfield",
    ],
    linkedStudies: [
      { id: "m4markets", label: "M4Markets Mini App" },
      { id: "covesight", label: "CoveSight stack" },
      { id: "milio", label: "Milio app & trailer" },
    ],
    activeLanes: ["product", "creative", "ai"],
  },
  {
    id: "community",
    label: "Multi-market community & events",
    eyebrow: "Team leadership · Local ecosystems · Online-to-offline loops",
    headline: "Launch communities from zero across regions, then tie IRL energy back into owned rooms.",
    summary:
      "I managed a distributed team of 6 at Mimo Capital (4 regional community managers, a social manager, and a designer), built 4 APAC market engines with local leaders, and scaled IRL fitness-and-crypto activations to 7,000+ participants. Good communities rely on clear onboarding, custom bots, fair rules, and local cultural context.",
    whatIOwn: [
      "Managed 4 regional Community Managers, a Social Media Manager, and a Designer across X, Discord, Telegram, Reddit, YouTube, and Instagram.",
      "Built AyaCommunity across India, Indonesia, Vietnam, and the Philippines with local leads, GitBook onboarding guides, and local events (running Manila ops myself).",
      "Scaled ONE OF US.fit to 7,000+ event participants in 2025 alongside creator/KOL partnerships and a 2,500+ Telegram community.",
      "Structured Discord servers and moderation tooling across Kuma (5.3k Discord), Parallel (1.5k Discord), and Milio (trimmed from 54 rooms to 19).",
    ],
    toolsUsed: [
      "Telegram forums & bots",
      "Discord architecture & bots",
      "Luma event ops",
      "KOL & ambassador programs",
      "Regional playbooks (APAC + DACH)",
      "DAO governance & proposals",
    ],
    linkedStudies: [
      { id: "oneofus", label: "ONE OF US.fit events" },
      { id: "aya", label: "AyaCommunity APAC" },
      { id: "mimo", label: "Team of 6 & protocols" },
    ],
    activeLanes: ["community", "reputation", "growth"],
  },
  {
    id: "brand",
    label: "Brand, agencies & cross-functional",
    eyebrow: "Agency reviews · Brand direction · Localization · Executive alignment",
    headline: "Align external agencies, product copy, and brand direction across teams.",
    summary:
      "Cross-functional work usually breaks in the handoffs between vendors, localization, creative, and data. I've reviewed external ORM and SEO vendors, worked on broker rebrand and 11-language site IA direction, referred a senior creative director, and translated regulated KYC and app copy into native German.",
    whatIOwn: [
      "Reviewed ORM and SEO agency work for accuracy and compliance before it went out, then moved ORM replies in-house.",
      "Wrote one cross-channel UTM and attribution tracking spec for Marketing, CRM, and Data engineering (agreed in principle; build next).",
      "Contributed to broker brand direction, 11-language website IA restructuring, and referred a senior creative director.",
      "Translated apps, websites, FAQs, compliance notices, and Onfido KYC flows into native German alongside PR, Legal, Support, and partner teams.",
    ],
    toolsUsed: [
      "Vendor & agency reviews",
      "Design briefs & Figma IA",
      "11-language site architecture",
      "German / English localization",
      "Executive briefings & RACI",
      "Compliance copy systems",
    ],
    linkedStudies: [
      { id: "m4markets", label: "Agencies & brand IA" },
      { id: "mimo", label: "TenX localization" },
      { id: "covesight", label: "Golden Hour brand" },
    ],
    activeLanes: ["reputation", "product", "creative"],
  },
];

export const REPUTATION_SYSTEM: ReputationPillar[] = [
  {
    index: "01",
    title: "Monitor & spot risk early",
    tag: "Reddit · Discord · Telegram · App stores",
    description:
      "Track brand sentiment where users actually compare notes so emerging product or policy issues surface before they compound.",
    practices: [
      "Continuous listening across Reddit, Discord, X, Telegram, App Store, and Google Play.",
      "Custom Telegram sentiment/thread analysis scripts alongside Sprinklr, Hootsuite, and agency listening tools.",
      "Separate isolated frustrations from coordinated misinformation, policy confusion, or real outages.",
    ],
  },
  {
    index: "02",
    title: "Escalate with clear rules",
    tag: "S1-S4 severity · Legal · Compliance · Support",
    description:
      "When a thread spikes or a regulator-sensitive question lands, teams move faster when severity tiers and owners exist before the incident.",
    practices: [
      "S1-S4 severity matrix with named owners across Community, Support, PR, Legal, Compliance, and Leadership.",
      "Release-blocking automated no-advice text filters covering member-facing copy across 8 locales.",
      "Authenticity-only review posture: zero fake reviews or sockpuppets, clear official verification and hand-off to Support.",
    ],
  },
  {
    index: "03",
    title: "Show up like a human",
    tag: "Plain-spoken voice · De-escalation · Zero corporate spin",
    description:
      "Online communities spot canned PR copy immediately. I respect each room's culture, answer directly, and stay quiet when jumping in makes it worse.",
    practices: [
      "Long-time Reddit & Discord operator fluent in moderation rules, disclosure expectations, and thread pacing.",
      "Handled public communications through a co-founder's exit and a high-scrutiny corporate rebrand.",
      "Native German and fluent English tone guidelines and coaching for regional managers.",
    ],
  },
  {
    index: "04",
    title: "Close the loop into Product",
    tag: "VoC · Figma specs · Engineering · Public updates",
    description:
      "Monitoring only pays off when recurring friction turns into shipped fixes and public follow-through once the bug or policy is resolved.",
    practices: [
      "Converted Aya user friction directly into Figma-ready UX specs ahead of wallet launch.",
      "Traced live DeFi protocol bugs on block explorers and escalated reproducible steps to developers.",
      "Analyzed 65,010 competitor app reviews (9,013 low-star) to shape Milio's no-surprise-paywall onboarding.",
    ],
  },
];

export const VOICE_STANDARD_EXAMPLE: VoiceStandardExample = {
  eyebrow: "Response standard · Voice comparison",
  scenario:
    "How my response style compares against standard corporate templates when a skeptical user asks a tough question in a public thread (illustrative example, not a pasted transcript).",
  templateLabel: "Generic corporate reply",
  templateCopy:
    "Thank you for sharing your valuable feedback with us! Our team is committed to delivering a best-in-class experience and we appreciate your patience while we look into this matter. Please reach out to support@company.com so our dedicated specialists can assist you further.",
  humanLabel: "Plain-spoken response standard",
  humanCopy:
    "That card restriction caught people off guard and we didn't explain it cleanly upfront. Here's what changed and which countries are unaffected: [link]. If your transfer is still stuck after 24 hours, drop the ticket ID here or DM me directly on my verified handle and I'll chase Support today.",
  why: "Own what went wrong, state the specific scope clearly, link to the answer, and give a real escalation path without PR filler.",
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "m4markets",
    name: "M4Markets",
    period: "Aug 2026 - Present",
    eyebrow: "Fintech / regulated CFD broker · Full-stack marketing & community systems",
    statusTag: "Telegram Mini App in internal rollout · Attribution spec agreed in principle",
    primaryImage: "./images/m4markets-share-card.jpg",
    primaryAlt: "Sample trade summary share card generated by the M4Markets Telegram bot",
    primaryFit: "contain",
    primaryWidth: 720,
    primaryHeight: 900,
    primaryCaption: "Sample trader data · QR blurred",
    diagramMode: "m4-architecture",
    stats: [
      "7-country APAC strategy",
      "Weekly competitions & draws",
      "1,800+ compliance texts",
      "4,800+ automated CI tests",
    ],
    problem:
      "Hired as Community Engagement Lead to build a trader community from zero across 7 Asian markets at a regulated CFD broker. Traders spend their time in trading tools, so that's where I put the community, and I picked up the attribution, reputation, and agency work around it.",
    builtAndChanged: [
      "Run the weekly and monthly APAC campaign calendar (trading competitions, leaderboards, lucky draws, results reviews) across seven markets, and brought ORM replies in-house.",
      "Built the Telegram bot and Mini App direction with AI coding agents (Python/FastAPI + React/Cloudflare Workers): account linking, leaderboards, provably fair lucky draws, share cards, partner hand-offs, and 4,800+ CI tests (internal rollout).",
      "Authored 1,800+ member-facing compliance texts across 8 locales alongside a release-blocking no-advice filter.",
      "Wrote the 3-layer attribution and UTM spec (paid, website, CRM, and Telegram under one client ID). Marketing and Data agreed it in principle; the build is next.",
      "Audited ORM/SEO agencies, reviewed 2,044 URLs across 11 languages for technical SEO and GEO accuracy, contributed to brand/site IA, and built an unattended Remotion + ElevenLabs + ffmpeg video pipeline.",
    ],
    outcomes: [
      "Delivered the 7-market APAC master strategy built on competitor teardowns and client cohort data, then shipped the Telegram bot from concept to pilot in 4 weeks.",
      "Established a 26-page S1-S4 ORM governance playbook and moved public community replies in-house.",
      "Aligned Marketing, CRM, and Data around one shared UTM spec and took an automated branded video workflow to house-style sign-off.",
    ],
    lesson:
      "Traders open their trading tools every day. Put the community there: competitions, leaderboards, and share cards, with every line checked by Compliance.",
  },
  {
    id: "covesight",
    name: "CoveSight",
    period: "Jun 2026 - Present",
    eyebrow: "Solo side project · Web, iOS, Android, paid ads, AI UGC & OpenAEO",
    statusTag: "Live on Web, iOS & Android · Pivoted 100% free Nov 2026 after unit-economics audit",
    primaryImage: "./images/covesight-matches-ui.jpg",
    primaryAlt: "CoveSight free remote jobs match feed showing eligibility scores and verified country filters",
    primaryFit: "cover",
    primaryWidth: 1345,
    primaryHeight: 960,
    secondaryImage: "./images/covesight-app-score.jpg",
    secondaryAlt: "CoveSight mobile app onboarding screen showing instant match scoring",
    secondaryFit: "contain",
    secondaryWidth: 900,
    secondaryHeight: 1951,
    diagramMode: "covesight-mobile",
    stats: [
      "100k+ monthly jobs checked",
      "3,300+ hiring systems",
      "$2.89 Meta reg (20.8% US/CA)",
      "8-source live Ops Dashboard",
    ],
    problem:
      "Most 'remote' job boards bury US-only or country restrictions inside fine print. I built CoveSight alone with AI coding agents as a side project under Covesight Limited to test product building, mobile store releases, paid acquisition, AI UGC video, analytics auditing, and AEO/SEO end-to-end.",
    builtAndChanged: [
      "Built the nightly Python verification pipeline on a Linux VPS checking 100k+ monthly postings across 3,300+ hiring systems, Cloudflare Worker + D1 edge routing, Neon Postgres, Web/iOS/Android apps, and AI resume scoring (24h auto-delete).",
      "Wired Meta CAPI, TikTok Events API, and Apple Search Ads, hitting $2.89 per Meta registration and a 20.8% signup rate on clean paid US/CA visitors.",
      "Built an 8-source local Ops Dashboard (Stripe, PostHog HogQL, Meta Ads, Apple Search Ads, Cloudflare, Neon Postgres, Worker API, nightly scans) plus an AI-cinema UGC video pipeline (never fake testimonials).",
      "Audited analytics and AI search: caught ~1,000 automated scrapers among ~1,700 monthly PostHog web visitors (3.5x inflation), added JSON-LD + llms.txt, and ran weekly 25-prompt OpenAEO + OpenSEO checks.",
    ],
    outcomes: [
      "Shipped across Web, iOS App Store, and Google Play under an incorporated HK entity (Covesight Limited).",
      "Ran the unit-economics math ($30-$45 LTV vs $206+ cost per payer at $0.72 CPC), refunded the paying subscribers, and pivoted CoveSight to 100% free on Nov 3, 2026.",
      "8.5% of tracked AI answers cited CoveSight (30 Nov run). In the week to 12 Dec, 4 of 7 web sign-ups came from AI assistants (13/13 AI crawlers returning 200 OK).",
    ],
    lesson:
      "Measurement was the hard part. Once I'd stripped out the scrapers, the numbers said paid ads couldn't pay for themselves, so I stopped them.",
    links: [{ label: "Visit covesight.com", href: "https://covesight.com" }],
  },
  {
    id: "milio",
    name: "Milio",
    period: "Nov 2026 - Present",
    eyebrow: "Solo side project · Live iOS app, 65k-review research, 14-lang ASO & Discord",
    statusTag: "Live on iOS App Store (v1.0.0) · v1.0.1 in review · Android closed test",
    primaryImage: "./images/milio-overview.jpg",
    primaryAlt: "Milio overview showcasing the iOS private diary interface and calm visual aesthetic",
    primaryFit: "contain",
    primaryWidth: 1600,
    primaryHeight: 957,
    secondaryImage: "./images/milio-hero.jpg",
    secondaryAlt: "Milio branded fennec fox companion artwork from the 73-second launch trailer",
    secondaryFit: "cover",
    secondaryWidth: 1344,
    secondaryHeight: 756,
    diagramMode: "milio-ecosystem",
    stats: [
      "65,010 reviews analyzed",
      "14 App Store languages",
      "470+ automated tests",
      "73s Blender + AI trailer",
    ],
    problem:
      "Adults looking for a low-pressure diary and habit tracker often churn from guilt-inducing streaks, surprise paywalls, and cloud-stored private journals. I wanted to test review-led consumer positioning and launch execution from zero.",
    builtAndChanged: [
      "Analyzed 65,010 App Store & Google Play reviews across 20 competitors (including 9,013 1- and 2-star reviews) plus 138 self-care pet apps to find why users quit.",
      "Built an Expo React Native app with AI coding agents with an encrypted on-device diary, passphrase local backup, non-punishing bulb-lighting habits, and a Cloudflare Worker AI proxy with prompt caching and cost caps.",
      "Localized store metadata into 14 App Store languages, wired privacy-first PostHog + RevenueCat telemetry, and built a scripted Blender + Kling + ffmpeg 73-second trailer in 16:9 and 9:16.",
      "Structured the 'Milio Burrow' Discord (trimmed from 54 rooms down to 19 active channels) and shipped a Cloudflare Worker welcome and prompt bot.",
    ],
    outcomes: [
      "Shipped Milio from concept to live iOS App Store release (v1.0.0) and Android closed test in under a month, backed by 470+ automated tests.",
      "Stated AI limits upfront with zero onboarding paywall, directly addressing the top frustration uncovered across 9,013 critical competitor reviews.",
    ],
    lesson:
      "Start from why real users gave competitors 1 star, and fix that first. Keep the first community rooms small enough to feel alive.",
    links: [{ label: "Visit getmilio.app", href: "https://getmilio.app" }],
  },
  {
    id: "aya",
    name: "AyaGames & AyaCommunity",
    period: "Jul 2024 - Apr 2026",
    eyebrow: "Under Mimo Capital · 0-to-1 pre-launch acquisition & 4-country APAC engine",
    statusTag: "292k+ users & 15k active players built before core wallet launch",
    primaryImage: "./images/ayacommunity-home.png",
    primaryAlt: "AyaCommunity landing page showcasing local APAC ambassador and hackathon tracks",
    primaryFit: "cover",
    primaryWidth: 1339,
    primaryHeight: 742,
    secondaryImage: "./images/AyaOneTwo.png",
    secondaryAlt: "AyaGames campaign graphic for Telegram mini-game onboarding and crystal rewards",
    secondaryFit: "contain",
    secondaryWidth: 1080,
    secondaryHeight: 1080,
    stats: [
      "292k+ total users",
      "15k active players",
      "100k+ Telegram news subs",
      "4 APAC country engines",
    ],
    problem:
      "Aya needed an active audience and real product feedback across Southeast Asia and India months before its AI-assisted non-custodial wallet was ready to ship.",
    builtAndChanged: [
      "Spotted the pre-launch gap, scoped requirements and budget, hired and managed an external developer, and shipped AyaGames: a Telegram mini-game pairing BD partnerships with social quests.",
      "Built AyaCommunity across India, Indonesia, Vietnam, and the Philippines, hiring local community managers, writing GitBook onboarding guides, and running local events (including Manila ops myself).",
      "Translated messy player questions and onboarding drop-offs directly into actionable Figma UX specs for core designers and engineers.",
    ],
    outcomes: [
      "Scaled AyaGames to 292k+ pre-launch users, 15k active players, and a 100k+ subscriber Telegram news channel (212.9k views on the launch post).",
      "Built a repeatable 4-country APAC community pipeline that fed structured user friction back into Product and BD.",
    ],
    lesson:
      "Strong pre-launch channels do two jobs at once: they pull real users in before launch, and they expose where onboarding breaks while there is still time to fix it.",
    links: [
      { label: "AyaGames Bot", href: "https://t.me/Ayagames_bot" },
      { label: "Aya News Channel", href: "https://t.me/theayawalletnews" },
    ],
  },
  {
    id: "mimo",
    name: "Mimo Capital, Parallel, Kuma & TenX",
    period: "Feb 2019 - May 2026",
    eyebrow: "7-year core tenure · Ecosystem growth, crisis comms, DAO ops & rating turnaround",
    statusTag: "Junior Community Manager to Growth & Community Lead (VP of Growth report)",
    primaryImage: "./images/mimo-ecosystem.png",
    primaryAlt: "Mimo Capital ecosystem overview spanning Mimo Labs, Parallel, and Kuma Protocol",
    primaryFit: "cover",
    primaryWidth: 1600,
    primaryHeight: 1000,
    secondaryImage: "./images/tenx-rating-48.jpg",
    secondaryAlt: "Google Play screenshot showing 4.8 rating from 497 reviews in April 2020 (cropped cleanly)",
    secondaryFit: "contain",
    secondaryWidth: 362,
    secondaryHeight: 264,
    stats: [
      "161.8k X followers at peak",
      "$80M peak DeFi TVL",
      "TenX 3.3 to 4.6 in 2 wks",
      "100+ campaigns (+400% lift)",
    ],
    problem:
      "Across 7+ years spanning TenX (crypto card and wallet) and Mimo Capital (Mimo Labs, Parallel stablecoin, Kuma tokenized RWA protocol), the brands faced a co-founder's exit, a public rebrand, complex DeFi support questions, and a 3.3 App Store rating.",
    builtAndChanged: [
      "Acted as main public comms point through a co-founder's departure and the TenX-to-Mimo rebrand, syncing with PR, Legal, and Support while monitoring channels via Sprinklr and Hootsuite.",
      "Owned German community and localized the TenX app, website, FAQs, compliance notices, and Onfido KYC flows. Lifted the App Store rating from 3.3 to 4.6 in 2 weeks (2019) by activating German power users on the debit card waitlist.",
      "Managed a distributed team of 6 (4 local Community Managers, a Social Media Manager, and a Designer) across X, Telegram, Discord, Reddit, YouTube, and forums.",
      "Scoped a Discord raffle and points bot with an external developer for Parallel and Kuma, managed DAO governance forums, and traced on-chain bugs on block explorers for engineering.",
    ],
    outcomes: [
      "Grew Mimo ecosystem to 161.8k X followers (Kuma 111.3k X / 5.3k Discord; Parallel 1.5k Discord / 3,079 Telegram), 20k+ peak Telegram members, and supported protocols up to $80M TVL.",
      "Executed 100+ coordinated campaigns lifting per-post X interactions by over 400%, all from real member activity. Google Play later sat at 4.8 from 497 reviews (Apr 2020).",
    ],
    lesson:
      "Trust in crypto and fintech is built in unglamorous moments: answering tough questions without hiding behind jargon, tracing a user's failed transaction yourself, and holding one line during a crisis.",
    links: [
      { label: "Mimo Labs", href: "https://www.mimo.capital/" },
      { label: "Parallel Docs", href: "https://docs.parallel.best/" },
      { label: "Kuma Protocol", href: "https://www.kuma.bond/" },
    ],
  },
  {
    id: "oneofus",
    name: "ONE OF US.fit",
    period: "Aug 2024 - Apr 2026",
    eyebrow: "Under Mimo Capital · Global fitness x crypto events, KOLs & community",
    statusTag: "7,000+ unique IRL participants in 2025 · 2,500+ active Telegram members",
    primaryImage: "./images/five.jpg",
    primaryAlt: "Large outdoor group workout hosted by ONE OF US.fit during an international Web3 event",
    primaryFit: "cover",
    primaryWidth: 1280,
    primaryHeight: 818,
    secondaryImage: "./images/six.jpg",
    secondaryAlt: "ONE OF US.fit community members after an IRL fitness activation session",
    secondaryFit: "cover",
    secondaryWidth: 1280,
    secondaryHeight: 960,
    stats: [
      "7,000+ event participants",
      "2,500+ Telegram members",
      "Global conference activations",
      "KOL & creator partnerships",
    ],
    problem:
      "ONE OF US.fit had one-off side events. It needed to look and operate like one global fitness-and-crypto movement.",
    builtAndChanged: [
      "Built the community and social channels from zero, coordinating Luma registration flows, event promotion, and post-event follow-ups.",
      "Managed local KOLs and fitness creators across run clubs, Muay Thai, Pilates, and conference activations, briefing creative and social deliverables.",
      "Represented the brand on the ground in the Philippines and at international Web3 conferences, funneling attendees into ongoing Telegram discussions.",
    ],
    outcomes: [
      "Drove 7,000+ unique participants across 2025 events while sustaining a 2,500+ active Telegram community.",
      "Connected offline workouts to repeat creator partnerships and ongoing community participation.",
    ],
    lesson:
      "Events die when follow-up is an afterthought. I get attendees into an active group chat while the energy's still warm.",
    links: [{ label: "Join Telegram", href: "https://t.me/oneofuscommunity" }],
  },
];

export const PROOF_CATEGORIES: ProofCategory[] = [
  "All",
  "AI & products",
  "Reputation & ORM",
  "Growth & ads",
  "Community & bots",
  "Brand, SEO & video",
];

export const PROOF_CARDS: ProofCard[] = [
  {
    id: "proof-m4-bot",
    category: "AI & products",
    title: "M4Markets Telegram community bot & Mini App",
    subtitle: "AI-built system · Account linking, draws, leaderboards & compliance",
    image: "./images/m4markets-share-card.jpg",
    imageAlt: "Sample trade share card generated by the M4Markets Telegram bot (QR blurred)",
    imageFit: "contain",
    imageWidth: 720,
    imageHeight: 900,
    detail:
      "Built with AI coding agents (Python/FastAPI + React/Cloudflare Workers): account linking, competition leaderboards, provably fair lucky draws, sample share cards (QR blurred), and partner/support hand-offs. Currently in internal rollout.",
    metrics: ["4,800+ CI tests", "1,800+ texts", "Internal rollout"],
  },
  {
    id: "proof-reddit-mcp",
    category: "Reputation & ORM",
    title: "Reddit AI source-layer MCP server",
    subtitle: "Financial services client · LLM citation mapping & disclosed replies",
    schematic: "reddit-mcp",
    detail:
      "Built a multi-client TypeScript MCP server for a financial services client mapping 26k+ AI citations across 2,500+ URLs and 90+ topic clusters. Shows where official answers are missing; every reply goes through human review on disclosed accounts only.",
    metrics: ["26k+ citations mapped", "TypeScript MCP", "Disclosed accounts"],
  },
  {
    id: "proof-orm-governance",
    category: "Reputation & ORM",
    title: "S1-S4 ORM governance & crisis playbook",
    subtitle: "Regulated fintech · Severity matrix, SLAs & agency oversight",
    schematic: "orm-s1-s4",
    detail:
      "Wrote a 26-page reputation framework connecting Support, Community, PR, Legal, and Compliance via S1-S4 severity tiers and regulatory complaint clocks, alongside bringing public ORM replies in-house.",
    metrics: ["26-page playbook", "S1-S4 SLAs", "Legal/Support RACI"],
  },
  {
    id: "proof-covesight-app",
    category: "AI & products",
    title: "CoveSight: solo web, iOS & Android platform",
    subtitle: "Side project · Remote jobs eligibility engine",
    image: "./images/covesight-matches-ui.jpg",
    imageAlt: "CoveSight web feed showing free remote jobs matched by location and eligibility",
    imageFit: "cover",
    imageWidth: 1345,
    imageHeight: 960,
    detail:
      "Built solo with AI coding agents, checking 100k+ monthly postings across 3,300+ hiring systems. Runs on a Linux VPS, Cloudflare Workers/D1, Neon Postgres, React Native/Expo, and AI resume fit scoring.",
    metrics: ["100k+ jobs/mo", "3,300+ systems", "Free since Nov 2026"],
    links: [{ label: "covesight.com", href: "https://covesight.com" }],
  },
  {
    id: "proof-milio",
    category: "AI & products",
    title: "Milio: live iOS app, 65k-review study & trailer",
    subtitle: "Side project · Mobile, 14-lang ASO & Blender/AI video",
    image: "./images/milio-overview.jpg",
    imageAlt: "Milio iOS self-care diary and AI companion app overview",
    imageFit: "contain",
    imageWidth: 1600,
    imageHeight: 957,
    detail:
      "Live on iOS (Android closed test). Anchored by a 65,010-review competitor study (9,013 1- and 2-star reviews), on-device diary encryption, 14-language ASO, a 73s Blender/Kling launch trailer, and a Cloudflare Discord bot.",
    metrics: ["65,010 reviews studied", "14 App Store langs", "470+ tests"],
    links: [{ label: "getmilio.app", href: "https://getmilio.app" }],
  },
  {
    id: "proof-covesight-growth",
    category: "Growth & ads",
    title: "8-source ops dashboard, Meta/ASA ads & OpenAEO",
    subtitle: "Analytics auditing · $2.89 Meta reg · AEO citation tracking",
    image: "./images/covesight-app-score.jpg",
    imageAlt: "CoveSight mobile match scoring flow screen",
    imageFit: "contain",
    imageWidth: 900,
    imageHeight: 1951,
    detail:
      "Built an 8-source local dashboard (Stripe, PostHog HogQL, Meta Ads, Apple Search Ads, Cloudflare, Neon Postgres, Worker API, nightly scans), hit $2.89 Meta registrations (20.8% US/CA signup), caught 3.5x scraper inflation, and ran OpenAEO checks.",
    metrics: ["$2.89 Meta reg", "3.5x scraper audit", "8.5% AI citations"],
  },
  {
    id: "proof-tenx-rating",
    category: "Growth & ads",
    title: "TenX App Store rating turnaround (3.3 to 4.6)",
    subtitle: "Power-user activation & German KYC/app localization",
    image: "./images/tenx-rating-48.jpg",
    imageAlt: "TenX Google Play rating card at 4.8 from 497 reviews in April 2020 (cropped cleanly)",
    imageFit: "contain",
    imageWidth: 362,
    imageHeight: 264,
    detail:
      "Lifted the TenX App Store rating from 3.3 to 4.6 in 2 weeks (2019) by activating a core cohort of German power users on the debit card waitlist alongside German Onfido KYC and FAQ localization. Google Play sat at 4.8 from 497 reviews (Apr 2020).",
    metrics: ["3.3 to 4.6 App Store", "4.8 Play Store (497)", "Onfido KYC DE"],
  },
  {
    id: "proof-ayagames",
    category: "Growth & ads",
    title: "AyaGames pre-launch funnel & Telegram growth",
    subtitle: "Gamified acquisition & BD quest loops",
    image: "./images/AyaOneTwo.png",
    imageAlt: "AyaGames Telegram mini-game campaign artwork",
    imageFit: "contain",
    imageWidth: 1080,
    imageHeight: 1080,
    detail:
      "Scoped requirements, hired and managed an external developer, and turned BD partnerships into playable quests inside Telegram. Reached 15k active pre-launch players and 212.9k launch post views.",
    metrics: ["292k+ total users", "15k active players", "100k+ TG channel"],
    links: [
      { label: "Open Bot", href: "https://t.me/Ayagames_bot" },
      { label: "News Channel", href: "https://t.me/theayawalletnews" },
    ],
  },
  {
    id: "proof-ayacommunity",
    category: "Community & bots",
    title: "AyaCommunity 4-country APAC & local events",
    subtitle: "Local managers · India, Indonesia, Vietnam & Philippines",
    image: "./images/ayacommunity-home.png",
    imageAlt: "AyaCommunity portal showing regional community tracks in four Asian markets",
    imageFit: "cover",
    imageWidth: 1339,
    imageHeight: 742,
    detail:
      "Built regional communities across India, Indonesia, Vietnam, and the Philippines. Hired local leads, authored GitBook launch onboarding guides, and ran local events (handling Manila ground ops myself).",
    metrics: ["4 APAC markets", "Local meetups", "GitBook guides"],
  },
  {
    id: "proof-discord-bot",
    category: "Community & bots",
    title: "Weekly raffle payouts & custom Discord bot",
    subtitle: "100+ coordinated X campaigns · +400% interactions",
    image: "./images/discord-raffle-payouts.jpg",
    imageAlt: "Discord channel showing weekly community raffle payouts with member handles anonymized",
    imageFit: "contain",
    imageWidth: 1034,
    imageHeight: 735,
    detail:
      "Scoped and shipped a custom Discord points-and-raffle bot with an external developer for Parallel (1.5k Discord) and Kuma (5.3k Discord), paired with 100+ X engagement campaigns that lifted interactions by over 400%.",
    metrics: ["+400% X interactions", "100+ campaigns", "Kuma 5.3k / Parallel 1.5k"],
  },
  {
    id: "proof-oneofus",
    category: "Community & bots",
    title: "ONE OF US.fit global events & KOL network",
    subtitle: "7,000+ IRL participants · 2,500+ Telegram hub",
    image: "./images/six.jpg",
    imageAlt: "ONE OF US.fit community members gathered outdoors after a branded fitness activation",
    imageFit: "cover",
    imageWidth: 1280,
    imageHeight: 960,
    detail:
      "Turned international conference workouts, Luma events, and local creator/KOL partnerships into a sticky 2,500+ member Telegram community and 7,000+ unique participants across 2025.",
    metrics: ["7,000+ participants", "2,500+ Telegram", "KOL partnerships"],
    links: [{ label: "Open Community", href: "https://t.me/oneofuscommunity" }],
  },
  {
    id: "proof-seo-video",
    category: "Brand, SEO & video",
    title: "Technical SEO, Aya docs & Remotion video pipelines",
    subtitle: "2,044-URL SEO audit · Remotion + ElevenLabs · GitBook",
    image: "./images/parallel-kuma-docs.png",
    imageAlt: "Protocol documentation portal maintained during the Mimo Capital ecosystem tenure",
    imageFit: "cover",
    imageWidth: 1428,
    imageHeight: 900,
    detail:
      "Audited 2,044 URLs across 11 languages at M4Markets alongside GEO compliance checks, authored Aya GitBook launch onboarding guides, and built an unattended Remotion + ElevenLabs + ffmpeg explainer pipeline.",
    metrics: ["2,044 URLs audited", "11 languages", "Remotion + ffmpeg"],
    links: [
      { label: "Parallel Docs", href: "https://docs.parallel.best/" },
      { label: "Mimo Labs", href: "https://www.mimo.capital/" },
    ],
  },
];

export const TIMELINE_ITEMS: TimelineEntry[] = [
  {
    id: "tl-m4",
    period: "Aug 2026 - Present",
    organization: "M4Markets",
    role: "Community Engagement Lead",
    location: "Global Remote",
    summary:
      "Building trader engagement across 7 Asian markets while expanding across product bots, attribution, ORM governance, agency reviews, technical SEO, and AI video pipelines.",
    bullets: [
      "Run the 7-market APAC community strategy and weekly/monthly competitions, leaderboards, and lucky draws while moving public ORM replies in-house.",
      "Built the Telegram community bot and Mini App direction with AI coding agents (account linking, draws, leaderboards, share cards, 1,800+ compliance texts, 4,800+ CI tests; internal rollout).",
      "Wrote the 3-layer attribution and UTM spec (agreed in principle; build next), drafted the 26-page S1-S4 ORM framework, audited ORM/SEO agencies across 2,044 URLs, and shipped a Remotion explainer pipeline.",
    ],
  },
  {
    id: "tl-covesight-ltd",
    period: "Jun 2026 - Present",
    organization: "Covesight Limited (CoveSight & Milio)",
    role: "Solo side projects (built with AI coding agents)",
    location: "Remote · Hong Kong entity",
    summary:
      "Two self-funded consumer side projects used to test full-funnel acquisition, store shipping, analytics auditing, and OpenAEO/SEO directly.",
    bullets: [
      "CoveSight (covesight.com): Built Web, iOS, and Android apps checking 100k+ monthly remote jobs across 3,300+ systems, plus an 8-source Ops Dashboard, $2.89 Meta reg tests, 3.5x scraper audit, and free pivot.",
      "Milio (getmilio.app): Shipped an encrypted private-diary & AI companion app on iOS (Android closed test) backed by 65,010 competitor reviews, 14-language ASO, a 73s Blender/AI trailer, and a Discord bot.",
    ],
  },
  {
    id: "tl-mimo",
    period: "Sep 2019 - May 2026",
    organization: "Mimo Capital",
    role: "Growth & Community Lead",
    location: "Global Remote · Reported to VP of Growth",
    summary:
      "Led growth and community across Mimo's multi-brand Web3 ecosystem, managing a distributed team of 6 (4 regional CMs, social media manager, designer) and running multiple brands in parallel.",
    bullets: [
      "Grew ecosystem reach to 161.8k X followers and 20k+ peak Telegram members while supporting DeFi protocols up to $80M TVL.",
      "Ran all public crisis comms through the TenX-to-Mimo rebrand alongside PR, Legal, and Support, plus 100+ X campaigns lifting per-post interactions by over 400%.",
    ],
    nestedBrands: [
      {
        name: "Aya (AyaGames & AyaCommunity)",
        period: "Jul 2024 - Apr 2026",
        role: "Growth & Community",
        detail:
          "Scoped and launched the AyaGames Telegram mini-game (292k+ users, 15k active players, 100k+ TG channel), turned user friction into Figma specs, and led 4 APAC country communities.",
      },
      {
        name: "ONE OF US.fit",
        period: "Aug 2024 - Apr 2026",
        role: "Partnerships, Events & Community",
        detail:
          "Built social and community from zero, coordinating KOLs and conference fitness activations that drove 7,000+ unique participants in 2025.",
      },
      {
        name: "Parallel & Kuma",
        period: "Jul 2020 - Apr 2026",
        role: "Growth, Community & Support",
        detail:
          "Sole comms and DAO support owner for ~5 years (Kuma 111.3k X / 5.3k Discord; Parallel 1.5k Discord / 3,079 TG). Shipped a Discord raffle bot and traced bugs on block explorers.",
      },
    ],
  },
  {
    id: "tl-tenx",
    period: "Feb 2019 - Aug 2019",
    organization: "TenX",
    role: "Junior Community Manager",
    location: "Remote · Singapore HQ",
    summary:
      "Joined a global crypto payments and Visa card company (later rebranded to Mimo), owning German users, localization, crisis response, and store rating recovery.",
    bullets: [
      "Lifted the TenX App Store rating from 3.3 to 4.6 in 2 weeks (2019) with a targeted campaign activating German power users on the debit card waitlist.",
      "Handled public community comms after a co-founder's departure alongside PR/Legal, monitored sentiment with Sprinklr & Hootsuite, and localized the app, FAQs, and Onfido KYC into German.",
    ],
  },
  {
    id: "tl-buhler",
    period: "Sep 2014 - Feb 2018",
    organization: "Bühler GmbH",
    role: "Electronics Technician Apprenticeship (Elektroniker für Betriebstechnik)",
    location: "Reichshof, Germany",
    summary:
      "Completed German dual vocational training (grade 1.6), building practical electrical troubleshooting habits before moving full-time into tech and community operations.",
    bullets: [
      "Developed the structured debugging mindset I still rely on when reading API docs, block explorers, server logs, and analytics funnels.",
    ],
  },
];

export const TOOL_GROUPS: ToolGroup[] = [
  {
    category: "Community & reputation",
    items: [
      "Discord architecture & bots",
      "Telegram forums & Mini Apps",
      "Reddit native ops",
      "App Store & Google Play ops",
      "Sprinklr & Hootsuite",
      "S1-S4 crisis & compliance comms",
    ],
  },
  {
    category: "Growth, ads & search",
    items: [
      "PostHog (HogQL & funnels)",
      "Meta Ads & Conversions API",
      "TikTok Events API",
      "Apple Search Ads & 14-lang ASO",
      "UTM & 3-layer attribution",
      "OpenSEO, GSC & OpenAEO / GEO",
    ],
  },
  {
    category: "AI building & product",
    items: [
      "Claude Code & Codex",
      "TypeScript, React & Expo",
      "Python, FastAPI & Postgres",
      "Cloudflare Workers, D1 & DO",
      "MCP server development",
      "Figma UX spec handoffs",
    ],
  },
  {
    category: "Creative, video & localization",
    items: [
      "Remotion programmatic video",
      "ffmpeg & Whisper audio QA",
      "ElevenLabs & Higgsfield",
      "Blender 3D & Kling pipeline",
      "GitBook documentation",
      "Native German / Fluent English",
    ],
  },
];
