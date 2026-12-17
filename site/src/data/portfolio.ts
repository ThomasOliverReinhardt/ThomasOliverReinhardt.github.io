export type LensId = "trust" | "partners" | "aiops";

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
  | "Growth & ads"
  | "Community & bots"
  | "Brand, SEO & video";

export interface RoleLens {
  id: LensId;
  kicker: string;
  label: string;
  subtitle: string;
  headline: string;
  summary: string;
  whatIOwn: string[];
  toolsUsed: string[];
  linkedStudies: { id?: CaseStudyId; anchor?: string; label: string }[];
}

export interface ReputationPillar {
  index: string;
  title: string;
  description: string;
}

export interface OrmTier {
  tier: string;
  scope: string;
  owners: string;
  sla: string;
}

export interface VoiceStandardExample {
  scenario: string;
  templateLabel: string;
  templateCopy: string;
  humanLabel: string;
  humanCopy: string;
  why: string;
}

export interface CaseStudyTrack {
  title: string;
  subtitle: string;
  points: string[];
}

export interface UgcVideoItem {
  id: string;
  title: string;
  format: string;
  hook: string;
  src: string;
  poster: string;
}

export interface CaseStudy {
  id: CaseStudyId;
  name: string;
  period: string;
  shortScope: string;
  ledgerOutcome: string;
  subtitle: string;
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
  stats: string[];
  summary: string;
  tracks?: CaseStudyTrack[];
  sideOutcomes?: string[];
  departments?: { name: string; scope: string }[];
  highlights: string[];
  lesson: string;
  youtubeTrailer?: {
    videoId: string;
    poster: string;
    title: string;
    watchUrl: string;
  };
  ugcShowcase?: {
    title: string;
    subtitle: string;
    highlights: string[];
    videos: UgcVideoItem[];
  };
  campaignShowcase?: {
    title: string;
    subtitle: string;
    image: string;
    imageAlt: string;
    imageWidth: number;
    imageHeight: number;
    caption: string;
    highlights: string[];
    liveUrl: string;
    liveLabel: string;
  };
  links?: { label: string; href: string }[];
}

export interface ProofCard {
  id: string;
  category: Exclude<ProofCategory, "All">;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imageAspect: "portrait" | "square" | "landscape";
  imageWidth: number;
  imageHeight: number;
  videos?: { id: string; label: string; src: string; poster: string }[];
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

export const EDITORIAL_ASSETS = {
  heroStudio: "./images/hero-thomas-studio.webp",
  heroCutout: "./images/hero-thomas-cutout.webp",
};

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
  subhead:
    "**8 years** across regulated fintech, crypto, and consumer apps (**EU + APAC**). I lead **reputation and crisis systems**, scale **creator and regional partner networks**, and align **Marketing, Data, CRM, and Compliance** around governed AI workflows and measurable growth.",
  availability:
    "German National · Native German & Fluent English · EU + APAC (Germany & Manila)",
};

export const ROLE_LENSES: RoleLens[] = [
  {
    id: "trust",
    kicker: "SEAT 01 · REGULATED FINTECH, CRYPTO INFRASTRUCTURE & FRONTIER AI LABS",
    label: "01 · Trust, Reputation & Crisis Lead",
    subtitle: "Regulated Fintech, Crypto Infra & Frontier AI Labs",
    headline: "Own brand trust where public scrutiny, compliance, and real money collide.",
    summary:
      "Issues surface in Reddit, Discord, and app reviews weeks before tickets spike. From **TenX’s co-founder exit and rebrand** to five years owning public trust across **$80M peak TVL DeFi protocols** and a **26-page S1-S4 Online Reputation Management playbook** at M4Markets, I replace boilerplate agency replies with direct human accountability partnered with Legal and Compliance.",
    whatIOwn: [
      "**In-house S1-S4 reputation systems:** Authored M4Markets’ **26-page ORM playbook** defining severity tiers, channel SLAs, and Legal/Compliance sign-off, moving core review responses in-house.",
      "**Disclosed AI-citation & Reddit governance:** Built the **reddit-source-layer** TypeScript MCP mapping **26k+ AI citations** across **2,500+ URLs** and **90+ topics** using strictly disclosed brand accounts.",
      "**Frontline crisis & store recovery:** Directed public comms during **TenX’s co-founder exit** and **TenX-to-Mimo rebrand**, and lifted App Store ratings from **3.3 to 4.6 in 2 weeks** by mobilizing German waitlist power users alongside native **Onfido KYC localization**.",
      "**Voice of Customer to engineering fixes:** Traced stuck on-chain transactions on block explorers for developers and turned user friction directly into shipped **Figma UX specs**.",
    ],
    toolsUsed: [
      "26-page S1-S4 ORM Playbook",
      "Reddit Disclosed Ops & MCP",
      "Legal & Compliance Sign-Off",
      "App Store & Play Recovery",
      "Sprinklr & Hootsuite",
      "Native German / English",
    ],
    linkedStudies: [
      { id: "m4markets", label: "M4Markets ORM & Governance" },
      { id: "mimo", label: "Mimo & TenX Crisis Comms" },
      { anchor: "reputation", label: "Inspect S1-S4 Playbook" },
    ],
  },
  {
    id: "partners",
    kicker: "SEAT 02 · EU REMOTE & APAC HUBS (GERMANY & MANILA COVERAGE)",
    label: "02 · Partner, Ecosystem & Creator Growth Lead",
    subtitle: "EU Remote & APAC Hubs (Germany & Manila)",
    headline: "Build real human distribution across creators, local leads, and in-person events.",
    summary:
      "As digital feeds fill with synthetic noise, trusted human distribution networks become the real moat. I scaled **ONE OF US.fit** to **7,000+ in-person event participants** through creator and KOL partnerships, hired and ran **4 APAC country hubs**, and converted BD partnerships into a **292k-user** pre-launch funnel.",
    whatIOwn: [
      "**Creator & in-person ecosystem scaling:** Grew **ONE OF US.fit** to **7,000+ in-person event participants (2025)** and **2,500+ Telegram members** through creator/KOL partnerships, Luma ops, and live activations.",
      "**4 APAC country hubs built from zero:** Built **AyaCommunity** across India, Indonesia, Vietnam, and the Philippines, hiring local managers, authoring GitBook guides, and running Manila events personally.",
      "**Partner quests to owned funnel:** Scoped and launched **AyaGames** turning BD partnerships into Telegram quests (**292k+ users**, **15k active players**, **100k+ Telegram news subscribers**).",
      "**Broker KOL & regional rollout:** Designed M4Markets’ **7-market APAC strategy** and built dedicated **KOL/influencer entry paths** into the copy-trading Telegram Mini App.",
    ],
    toolsUsed: [
      "Creator & KOL Networks",
      "4 APAC Local Hubs",
      "Luma & In-Person Activations",
      "BD Partner Quests",
      "Distributed Team of 6",
      "EU + APAC Physical Presence",
    ],
    linkedStudies: [
      { id: "aya", label: "AyaGames & AyaCommunity" },
      { id: "oneofus", label: "ONE OF US.fit Events & KOLs" },
      { id: "m4markets", label: "M4Markets APAC & KOLs" },
    ],
  },
  {
    id: "aiops",
    kicker: "SEAT 03 · MARKETING, DATA, CRM, COMPLIANCE & AGENCY IN-HOUSING",
    label: "03 · Cross-Functional Growth & AI-Ops Lead",
    subtitle: "Marketing, Data, CRM & Agency In-Housing",
    headline: "Unify broken attribution, audit agencies, and build governed AI workflows that compound team output.",
    summary:
      "AI makes it cheap to produce noise; the real leverage is measurement integrity and cross-team alignment. I united **Marketing, Data, and CRM** around M4Markets’ **3-layer attribution spec**, audited external ORM and SEO/GEO agencies to bring execution in-house, and caught **3.5x PostHog scraper inflation** on my own paid funnel.",
    whatIOwn: [
      "**Cross-functional attribution truth:** Wrote M4Markets’ **3-layer attribution and UTM architecture** connecting Paid, Web, CRM, and Telegram under one client ID across **8 internal departments**.",
      "**Measurement integrity & honest kill calls:** Built an **8-source Ops Dashboard** for Covesight, stripped **~1,000 automated scrapers out of ~1,700 PostHog visitors (3.5x inflation)**, and proved consumer CPA ($206+) vs LTV ($30-$45) math to pivot free instead of burning budget.",
      "**Agency replacement & governed AI ops:** Fact-checked external Chinese ORM and SEO/GEO agencies, moved core ORM in-house, and built **compliance-gated Remotion video automation** plus **8-locale no-advice release gates**.",
      "**Review-driven growth experiments:** Ran **$2.89 Meta registration tests (20.8% US/Canada signup)**, hit **8.5% AI search citations**, and analyzed **65,010 competitor reviews** across **138 apps**.",
    ],
    toolsUsed: [
      "3-Layer Attribution & UTMs",
      "PostHog HogQL & Ops Dashboards",
      "ORM & SEO/GEO Agency Audits",
      "8-Locale Policy Release Gates",
      "Meta CAPI, ASA & 14-Language ASO",
      "Remotion & Claude Code Workflows",
    ],
    linkedStudies: [
      { id: "m4markets", label: "M4Markets Attribution & Agencies" },
      { id: "covesight", label: "Covesight 3.5x Audit Lab" },
      { id: "milio", label: "Milio 65k-Review Lab" },
    ],
  },
];

export const REPUTATION_SYSTEM: ReputationPillar[] = [
  {
    index: "01",
    title: "Monitor & spot risk early",
    description:
      "Track early sentiment across Reddit, Discord, X, Telegram, and app stores before complaints compound into churn or escalations.",
  },
  {
    index: "02",
    title: "Escalate with clear rules",
    description:
      "Lock S1-S4 severity tiers, owners, and Legal/Compliance sign-off paths before an incident hits. Disclosed official replies only.",
  },
  {
    index: "03",
    title: "Show up like a human",
    description:
      "Communities reject canned PR templates on sight. Answer plainly in native German or English, or hold fire until Support has the facts.",
  },
  {
    index: "04",
    title: "Close the loop into Product",
    description:
      "Turn Voice of Customer friction into shipped Figma UX specs or traced engineering bugs, then follow back up in public.",
  },
];

export const ORM_TIERS: OrmTier[] = [
  {
    tier: "S1",
    scope: "Critical trust, regulatory or security risk",
    owners: "Legal, Leadership, PR & Compliance",
    sla: "Immediate",
  },
  {
    tier: "S2",
    scope: "Service outage, billing or policy confusion",
    owners: "Support Lead & Comms Lead",
    sla: "Same hour",
  },
  {
    tier: "S3",
    scope: "Recurring onboarding or UX friction",
    owners: "Voice of Customer to Product & Engineering",
    sla: "Same day",
  },
  {
    tier: "S4",
    scope: "Routine questions & community feedback",
    owners: "Disclosed human response",
    sla: "Daily queue",
  },
];

export const VOICE_STANDARD_EXAMPLE: VoiceStandardExample = {
  scenario:
    "How my reply style compares against standard corporate boilerplate on a tough public thread (illustrative example, not a pasted transcript).",
  templateLabel: "Generic corporate reply",
  templateCopy:
    "Thank you for sharing your valuable feedback with us! Our team is committed to delivering a best-in-class experience and we appreciate your patience while we look into this matter. Please reach out to support@company.com so our dedicated specialists can assist you further.",
  humanLabel: "Plain-spoken response standard",
  humanCopy:
    "That card restriction caught people off guard and we didn’t explain it cleanly upfront. Here’s what changed and which countries are unaffected: [link]. If your transfer is still stuck after 24 hours, drop the ticket ID here or DM me directly on my verified handle and I’ll chase Support today.",
  why: "Own the mistake directly, state the exact scope, link the answer, and give a real escalation path without filler.",
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "m4markets",
    name: "M4Markets",
    period: "Aug 2026 - Present",
    shortScope: "In-house ORM, 3-layer attribution, agencies & Mini App",
    ledgerOutcome: "ORM brought in-house · 3-layer attribution · Pilot in 4 wks",
    subtitle: "Regulated multi-asset CFD broker · In-house ORM, 3-layer attribution, agencies & Mini App",
    statusTag: "ORM in-house · Attribution spec agreed · Mini App internal rollout",
    primaryImage: "./images/m4markets-miniapp-flow.webp",
    primaryAlt: "M4Markets copy-trading Telegram Mini App design flow showing trader cards, worst drop explanations, and sample performance screens",
    primaryFit: "cover",
    primaryWidth: 1600,
    primaryHeight: 889,
    primaryCaption: "Copy-trading Mini App UX flow · Sample traders & figures shown",
    stats: [
      "**26-page** S1-S4 ORM playbook",
      "**3-layer** Paid/Web/CRM/TG spec",
      "**7-country** APAC rollout plan",
      "Mini App pilot in **4 weeks**",
    ],
    summary:
      "Split across aligning **CRM, Compliance, Legal, IT, Data, and external agencies** around in-house ORM and attribution, and shipping a **compliant Telegram Mini App for 7 APAC markets**.",
    sideOutcomes: [
      "**ORM brought in-house:** 26-page S1-S4 playbook replacing inconsistent agency replies.",
      "**Unified 3-layer tracking:** Aligned Marketing, Data, and CRM under one client ID.",
      "**Governed AI & agencies:** Audited ORM/SEO vendors and automated Remotion video ops.",
    ],
    tracks: [
      {
        title: "Track 01 · In-House ORM, 3-Layer Attribution & Agency Ops",
        subtitle: "Cross-functional alignment, audits, rebrand & governed AI workflows",
        points: [
          "**Online Reputation Management & APAC strategy:** Delivered the **7-market APAC rollout plan**, weekly trading competitions, and a **26-page S1-S4 ORM playbook** bringing review-site monitoring and escalation SLAs in-house with Legal and Compliance.",
          "**3-layer attribution spec:** Aligned **Marketing, Data, and CRM** around one shared **UTM and client-ID architecture** connecting Paid, Web, CRM, and Telegram.",
          "**Agency reviews, rebrand & AI video ops:** Audited external **ORM and SEO/GEO agencies** for compliance and message accuracy, supported **rebrand direction and 11-language site structure**, and integrated unattended **AI + Remotion** explainers.",
        ],
      },
      {
        title: "Track 02 · Telegram Bot & Copy-Trading Mini App Pilot",
        subtitle: "Partner/KOL entry doors, product direction & policy gates",
        points: [
          "**Pilot in 4 weeks:** Built the Telegram bot and social copy-trading Mini App (**Python/FastAPI + React/Cloudflare Workers**) in internal rollout.",
          "**KOL & community entry paths:** Two entry doors (channel CTA + **influencer/KOL referral links**), trader cards, fee/drawdown drawers, account linking, leaderboards, and provably fair draws.",
          "**Release-gated messaging:** Cleared member-facing copy and automated **no-advice policy gates across 8 locales** alongside Legal and Compliance.",
        ],
      },
    ],
    departments: [
      { name: "CRM", scope: "Account linking, deposit attribution & trader lifecycle triggers" },
      { name: "Compliance", scope: "Regulated copy sign-off, risk disclaimers & 8-locale no-advice gates" },
      { name: "Legal", scope: "Terms review, S1 crisis escalations & regional marketing rules" },
      { name: "IT & Security", scope: "Telegram bot rollout, environment reviews & internal access checks" },
      { name: "Data", scope: "3-layer attribution model uniting Paid, Web, CRM & Telegram IDs" },
      { name: "Product & Brand", scope: "Copy-trading Mini App UX, KOL entry flows & rebrand site IA" },
      { name: "External Agencies", scope: "ORM & SEO vendor reviews, compliance QA & agency feedback" },
      { name: "Regional Marketing", scope: "7-market APAC plans, weekly draws & Remotion video automation" },
    ],
    highlights: [],
    campaignShowcase: {
      title: "Festive Quest visuals, landing page & 12-size banner kit",
      subtitle:
        "Stepped in to close visual, UX, and front-end delivery gaps for an **8-market APAC campaign**: 12 recolored 3D brand assets, responsive WordPress handoff, and a **12-size / 13-placement** banner generator.",
      image: "./images/m4markets-festive-quest.webp",
      imageAlt:
        "M4Markets Festive Quest landing page hero showing Trade the day. Open your gift., 3D Mystery Gift Box, live GMT+2 countdown, and Unlock your Mystery Gift Box call to action",
      imageWidth: 1600,
      imageHeight: 1014,
      caption: "Festive Quest hero · Live GMT+2 countdown, 3D Mystery Gift Box & 8-language WordPress handoff",
      highlights: [
        "**Visuals & 12-size banner kit:** Recolored **12 3D brand assets** to exact M4Markets blue and built a single-source HTML banner generator outputting **13 placements** (Reels, Feed, LinkedIn, Email, CRM pop-up, Sticky bar) from one copy block per language.",
        "**Responsive WordPress handoff:** Refined the HTML/CSS landing page with live **GMT+2 countdown**, interactive **31-day Mystery Gift Box calendar**, daily & 7-platform social quests, **14-prize Lucky Draw**, and clean developer hooks.",
        "**Localization & pre-launch QA:** Renamed Mystery Box to **Mystery Gift Box** for clean translation across **8 Asian languages**, reframed tier cards to **reward-first M4Coins (50 / 180 / 400)**, and flagged a pre-launch daily reset timezone conflict.",
      ],
      liveUrl: "https://m4markets.com/promotions/festive-rewards/",
      liveLabel: "View live Festive Quest page",
    },
    lesson:
      "Regulated brokers win on trust and clean attribution first, then meet traders daily with compliant tools.",
  },
  {
    id: "mimo",
    name: "Mimo Capital, Parallel, Kuma & TenX",
    period: "Feb 2019 - May 2026",
    shortScope: "Crisis comms, team of 6, $80M TVL & store turnaround",
    ledgerOutcome: "161.8k X followers · $80M TVL · TenX 3.3 to 4.6",
    subtitle: "7-year core tenure · Ecosystem growth, crisis comms & rating recovery",
    statusTag: "Junior CM to Growth & Community Lead (VP of Growth report)",
    primaryImage: "./images/mimo-ecosystem.png",
    primaryAlt: "Mimo Capital ecosystem overview spanning Mimo Labs, Parallel, and Kuma Protocol",
    primaryFit: "cover",
    primaryWidth: 1600,
    primaryHeight: 1000,
    secondaryImage: "./images/tenx-rating-48.jpg",
    secondaryAlt: "Google Play screenshot showing 4.8 rating from 497 reviews in April 2020",
    secondaryFit: "contain",
    secondaryWidth: 362,
    secondaryHeight: 264,
    stats: [
      "**161.8k** X followers at peak",
      "**$80M** peak DeFi TVL",
      "TenX **3.3 to 4.6** in 2 weeks",
      "**Team of 6** · 100+ campaigns",
    ],
    summary:
      "Seven years progressing from Junior Community Manager to **Growth & Community Lead** reporting to the VP of Growth across **TenX, Mimo Capital, Parallel, and Kuma**.",
    highlights: [
      "**Crisis & rebrand comms:** Frontline public comms through a **co-founder’s departure** and the **TenX-to-Mimo rebrand** alongside PR, Legal, and Support (**Sprinklr & Hootsuite**).",
      "**App Store recovery & localization:** Lifted **TenX from 3.3 to 4.6 in 2 weeks (2019)** by mobilizing German waitlist power users alongside native **Onfido KYC localization** (**4.8 on Google Play, 497 reviews, Apr 2020**).",
      "**Team & ecosystem scale:** Led a **distributed team of 6** across **161.8k X followers**, **20k+ Telegram members**, and **$80M peak DeFi TVL** (**Kuma 111.3k X / 5.3k Discord**; **Parallel 1.5k Discord / 3,079 Telegram**).",
      "**Technical audiences & root-cause debugging:** Handled technical DeFi and DAO comms for **Parallel & Kuma**, traced stuck on-chain user transactions directly for engineers, scoped a custom **Discord raffle bot**, and delivered **100+ X campaigns (+400% interaction lift)**.",
    ],
    lesson:
      "Trust in fintech and crypto is earned in tough threads: trace the bug yourself, skip the jargon, and hold one honest line.",
    links: [
      { label: "Mimo Labs", href: "https://www.mimo.capital/" },
      { label: "Parallel Docs", href: "https://docs.parallel.best/" },
      { label: "Kuma Protocol", href: "https://www.kuma.bond/" },
    ],
  },
  {
    id: "aya",
    name: "AyaGames & AyaCommunity",
    period: "Jul 2024 - Apr 2026",
    shortScope: "BD partner quests (292k users) & 4 APAC country hubs",
    ledgerOutcome: "292k+ users · 15k active players · 100k+ Telegram subs",
    subtitle: "Under Mimo Capital · Pre-launch funnel & 4-country APAC engine",
    statusTag: "292k+ users & 15k active players built pre-launch",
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
      "**292k+** pre-launch users",
      "**15k** active players",
      "**100k+** Telegram news subs",
      "**4 APAC** country hubs",
    ],
    summary:
      "Scaled pre-launch distribution and **4 APAC regional hubs** across Southeast Asia and India months before Aya’s wallet launched.",
    highlights: [
      "**BD partnerships into playable funnel:** Scoped budget and managed an external developer to ship **AyaGames**, turning **BD partnerships into Telegram quests** (**292k+ users**, **15k active players**).",
      "**100k+ owned channel:** Grew the Telegram news channel past **100k subscribers** with **212.9k views** on the launch announcement.",
      "**4 APAC country engines:** Built **AyaCommunity** in India, Indonesia, Vietnam, and the Philippines, hiring local leads, authoring **GitBook guides**, and running **Manila events** personally.",
      "**Voice of Customer to UX:** Converted regional onboarding drop-offs directly into **Figma UX specs** for product designers and engineers.",
    ],
    lesson:
      "Partner quests pull real users in early and expose onboarding friction while there is still time to fix the product.",
    links: [
      { label: "AyaGames Bot", href: "https://t.me/Ayagames_bot" },
      { label: "Aya News Channel", href: "https://t.me/theayawalletnews" },
    ],
  },
  {
    id: "oneofus",
    name: "ONE OF US.fit",
    period: "Aug 2024 - Apr 2026",
    shortScope: "In-person fitness activations (7,000+ participants) & KOLs",
    ledgerOutcome: "7,000+ 2025 participants · 2,500+ Telegram members",
    subtitle: "Under Mimo Capital · Global in-person fitness activations, KOL partnerships & community",
    statusTag: "7,000+ in-person participants in 2025 · 2,500+ Telegram members",
    primaryImage: "./images/five.jpg",
    primaryAlt: "Large outdoor group workout hosted by ONE OF US.fit during an international Web3 event",
    primaryFit: "cover",
    primaryWidth: 1280,
    primaryHeight: 818,
    secondaryImage: "./images/six.jpg",
    secondaryAlt: "ONE OF US.fit community members after an in-person fitness activation session",
    secondaryFit: "cover",
    secondaryWidth: 1280,
    secondaryHeight: 960,
    stats: [
      "**7,000+** 2025 participants",
      "**2,500+** Telegram members",
      "Global conference events",
      "**KOL & creator** partnerships",
    ],
    summary:
      "Turned isolated global Web3 conference workouts into a recurring **in-person event, creator partnership, and owned community engine**.",
    highlights: [
      "**7,000+ in-person participants (2025):** Ran Luma registration, promotion, and on-ground activations across run clubs, Muay Thai, Pilates, and **Philippines ops**.",
      "**2,500+ Telegram hub:** Built owned Telegram and social channels from zero to retain conference attendees immediately after each session.",
      "**Creator & KOL network:** Managed partner, creator, and media-asset workflows turning one-off workouts into recurring community chapters.",
    ],
    lesson:
      "In-person energy decays quickly without a live loop. Bring attendees into the group chat while the momentum is warm.",
    links: [{ label: "Join Telegram", href: "https://t.me/oneofuscommunity" }],
  },
  {
    id: "covesight",
    name: "Covesight (Measurement & Growth Lab)",
    period: "Jun 2026 - Present",
    shortScope: "3.5x PostHog bot audit, Meta CAPI, ASA & OpenAEO",
    ledgerOutcome: "3.5x scraper audit · $2.89 Meta reg · 8.5% AI citations",
    subtitle: "3.5x PostHog bot audit, Meta CAPI, Apple Search Ads & OpenAEO",
    statusTag: "Live on Web, iOS & Android · Pivoted 100% free (Nov 2026)",
    primaryImage: "./images/covesight-web-hero.webp",
    primaryAlt: "Covesight dark-mode cove homepage with resume drop and 7-question eligibility quiz",
    primaryFit: "cover",
    primaryWidth: 1600,
    primaryHeight: 765,
    secondaryImage: "./images/covesight-appstore-strip.webp",
    secondaryAlt: "Three dark-mode Covesight iOS App Store frames highlighting Remote jobs you can actually get, Country Check, and resume matching",
    secondaryFit: "cover",
    secondaryWidth: 1600,
    secondaryHeight: 1145,
    stats: [
      "**3.5x** PostHog scraper audit",
      "**$2.89** Meta reg (**20.8% US/CA**)",
      "**8.5%** tracked AI search citations",
      "**100k+** monthly jobs checked",
    ],
    summary:
      "Built solo across **Web, iOS, and Android** as a real-money testbed for **Meta AI UGC testing, CAPI attribution, Apple Search Ads, and PostHog measurement integrity**.",
    highlights: [
      "**3.5x PostHog bot audit & honest pivot:** Built an **8-source Ops Dashboard**, stripped **~1,000 automated scrapers out of ~1,700 PostHog visitors**, proved consumer CPA ($206+) vs LTV ($30-$45), and pivoted **100% free (Nov 2026)**.",
      "**Structured Meta Ads & CAPI:** Executed Testing vs Scaling creative sets, Apple Search Ads, and TikTok Events API hitting **$2.89 per Meta registration** (**20.8% US/Canada signup rate**).",
      "**Answer Engine Optimization (AEO):** Shipped JSON-LD, llms.txt, and weekly 25-prompt OpenAEO checks reaching **8.5% AI citations** (**4 of 7 weekly web sign-ups** from AI assistants).",
      "**Production verification pipeline:** Linux VPS collector scanning **100k+ monthly jobs across 3,300+ boards**, Cloudflare Workers/D1, Neon Postgres, and AI resume matching.",
    ],
    ugcShowcase: {
      title: "Paid acquisition & CAPI hook testing",
      subtitle:
        "Created the ad accounts, separated **Testing vs Scaling campaigns**, wrote **Sabri-style hook variations**, and judged AI-disclosed variants on **3,000-impression equal exposure**, **stop-rate CTR (all)**, and **link CTR**.",
      highlights: [
        "**Ad ops & compliance:** Dedicated Testing ad sets (equal-impression pacing, no Advantage+ overrides), Employment special ad category, explicit AI disclosure enabled.",
        "**Hook isolation:** Tested scroll-stopping openers (country limits, app proof in first 3 seconds) over a locked body to isolate winning angles.",
        "**Real measurement:** Verified signups via Meta CAPI and PostHog HogQL with **Whisper word-level caption QA** before pivoting 100% free.",
      ],
      videos: [
        {
          id: "theo-app",
          title: "Theo · Bali Poolside App Proof",
          format: "App Promotion · 9:16",
          hook: "“Quickest way to find a remote job in 2026” + live App Store & quiz demo",
          src: "./videos/covesight-meta-theo-app.mp4",
          poster: "./images/ugc-poster-theo-app.webp",
        },
        {
          id: "christina-app",
          title: "Christina · Native Creator Hook",
          format: "App Promotion · 9:16",
          hook: "Pain-point hook contrasted against live Covesight country filtering",
          src: "./videos/covesight-meta-christina-app.mp4",
          poster: "./images/ugc-poster-christina-app.webp",
        },
        {
          id: "t07-hook",
          title: "T07 · Street Interview Opener",
          format: "Motion Creative Test · 9:16",
          hook: "Pattern-interrupt kinetic text hook testing remote job-search frustration",
          src: "./videos/covesight-meta-hook-t07.mp4",
          poster: "./images/ugc-poster-t07-hook.webp",
        },
      ],
    },
    lesson: "Clean data saves budget faster than optimistic reporting. Audit vanity traffic before scaling paid spend.",
    links: [{ label: "Visit covesight.com", href: "https://covesight.com" }],
  },
  {
    id: "milio",
    name: "Milio (Voice of Customer & Launch Lab)",
    period: "Nov 2026 - Present",
    shortScope: "65,010-review competitor study, 14-language ASO & iOS launch",
    ledgerOutcome: "65,010 reviews studied · 14-language ASO · iOS live",
    subtitle: "65,010-review competitor study, 14-language ASO & Blender launch trailer",
    statusTag: "Live on iOS App Store (v1.0.0) · Android closed test",
    primaryImage: "./images/milio-appstore-5.webp",
    primaryAlt: "First five Milio iOS App Store screenshots: encrypted diary, AI chat companion, PIN lock, burrow room, and non-punishing bulb habits",
    primaryFit: "cover",
    primaryWidth: 1800,
    primaryHeight: 779,
    primaryCaption: "App Store screenshots 01 to 05 · Encrypted diary, companion chat, PIN lock, burrow home, and bulb habits",
    youtubeTrailer: {
      videoId: "2q3znY2bdtc",
      poster: "./images/milio-trailer-poster.webp",
      title: "Milio 73-second Blender & AI launch trailer",
      watchUrl: "https://www.youtube.com/watch?v=2q3znY2bdtc",
    },
    stats: [
      "**65,010** competitor reviews studied",
      "**9,013** 1- & 2-star reviews mined",
      "**14-language** App Store localization",
      "Concept to iOS in **<1 month**",
    ],
    summary:
      "Voice of Customer product lab shipped **concept to App Store in under a month**, built systematically from **65,010 competitor reviews** and **14-language App Store Optimization**.",
    highlights: [
      "**Review-driven product thesis:** Studied **65,010 competitor reviews** (**9,013 1- and 2-star**) across **138 apps** to eliminate surprise paywalls and guilt-driven streaks.",
      "**Global 14-language ASO & launch film:** Localized App Store metadata across **14 languages** and produced the **73-second Blender + Kling launch trailer**.",
      "**Focused Discord architecture:** Built a custom Discord bot and streamlined server channels from **54 down to 19** so early conversations stay dense.",
      "**Live encrypted iOS build:** Shipped solo in **Expo React Native** with on-device encryption, passphrase backup, and a Cloudflare Worker AI proxy (**Android in closed test**).",
    ],
    lesson: "Start with why users leave competitors 1-star reviews and solve those exact trust failures first.",
    links: [{ label: "Visit getmilio.app", href: "https://getmilio.app" }],
  },
];

export const PROOF_CATEGORIES: ProofCategory[] = [
  "All",
  "AI & products",
  "Growth & ads",
  "Community & bots",
  "Brand, SEO & video",
];

export const PROOF_CARDS: ProofCard[] = [
  {
    id: "proof-m4-bot",
    category: "AI & products",
    title: "M4Markets copy-trading Mini App & Telegram bot",
    subtitle: "Product spec & MVP · KOL flows, leaderboards & compliance UX",
    image: "./images/m4markets-miniapp-flow.webp",
    imageAlt: "M4Markets copy-trading Telegram Mini App UI flow showing trader cards and transparent risk drawers",
    imageAspect: "landscape",
    imageWidth: 1600,
    imageHeight: 889,
    detail:
      "Built the **Telegram community bot and copy-trading Mini App MVP** (**Python/FastAPI + React/Cloudflare Workers**) featuring trader performance cards, risk disclosures, **KOL partner entry doors**, account linking, leaderboards, and fair lucky draws (**internal rollout**).",
    metrics: ["Copy-trading Mini App", "8 compliant locales", "Pilot in 4 weeks"],
  },
  {
    id: "proof-m4-festive-quest",
    category: "Brand, SEO & video",
    title: "M4Markets Festive Quest visuals, landing page & 12-size banner kit",
    subtitle: "Live on m4markets.com · 8 APAC markets · HTML landing page & 13 placements",
    image: "./images/m4markets-festive-banners.webp",
    imageAlt:
      "M4Markets Festive Quest omnichannel banner suite showcasing LinkedIn, WhatsApp/Telegram/X, Reels, CRM pop-up, Email, News, and Sticky Bar formats",
    imageAspect: "landscape",
    imageWidth: 1600,
    imageHeight: 1000,
    detail:
      "Stepped in to close the visual, UX, and front-end delivery gaps for an **8-market APAC campaign**: recolored **12 3D brand assets**, built a single-source HTML generator exporting **12 banner sizes across 13 placements**, and refined the responsive **31-day Mystery Gift Box** WordPress landing page with **reward-first M4Coins (50 / 180 / 400)** copy.",
    metrics: ["Live on m4markets.com", "12 sizes · 13 placements", "8 APAC markets · HTML"],
    links: [{ label: "View Live Page", href: "https://m4markets.com/promotions/festive-rewards/" }],
  },
  {
    id: "proof-tenx-rating",
    category: "Growth & ads",
    title: "TenX App Store rating turnaround (3.3 to 4.6)",
    subtitle: "Power-user activation & German KYC localization",
    image: "./images/tenx-rating-48.jpg",
    imageAlt: "TenX Google Play rating card at 4.8 from 497 reviews in April 2020",
    imageAspect: "landscape",
    imageWidth: 362,
    imageHeight: 264,
    detail:
      "Lifted the **TenX App Store score from 3.3 to 4.6 in 2 weeks (2019)** by mobilizing German waitlist power users alongside native **Onfido KYC localization**. Google Play reached **4.8 across 497 reviews (Apr 2020)**.",
    metrics: ["3.3 to 4.6 App Store", "4.8 Play Store (497)", "Onfido KYC German"],
  },
  {
    id: "proof-ayagames",
    category: "Growth & ads",
    title: "AyaGames pre-launch funnel & Telegram growth",
    subtitle: "Gamified acquisition & BD partner quests",
    image: "./images/AyaOneTwo.png",
    imageAlt: "AyaGames Telegram mini-game campaign artwork",
    imageAspect: "square",
    imageWidth: 1080,
    imageHeight: 1080,
    detail:
      "Scoped and managed an external developer to turn BD partnerships into playable Telegram quests, scaling to **292k+ users**, **15k active players**, and **212.9k launch post views**.",
    metrics: ["292k+ total users", "15k active players", "100k+ Telegram channel"],
    links: [
      { label: "Open Bot", href: "https://t.me/Ayagames_bot" },
      { label: "News Channel", href: "https://t.me/theayawalletnews" },
    ],
  },
  {
    id: "proof-ayacommunity",
    category: "Community & bots",
    title: "AyaCommunity 4-country APAC & local events",
    subtitle: "Regional leads · India, Indonesia, Vietnam & Philippines",
    image: "./images/ayacommunity-home.png",
    imageAlt: "AyaCommunity portal showing regional community tracks in four Asian markets",
    imageAspect: "landscape",
    imageWidth: 1339,
    imageHeight: 742,
    detail:
      "Built regional hubs across **4 Asian markets**, hired local managers, wrote **GitBook launch guides**, and ran Manila meetups directly on the ground.",
    metrics: ["4 APAC markets", "Local meetups", "GitBook guides"],
  },
  {
    id: "proof-oneofus",
    category: "Community & bots",
    title: "ONE OF US.fit global events & KOL network",
    subtitle: "In-person fitness activations · Telegram hub",
    image: "./images/six.jpg",
    imageAlt: "ONE OF US.fit community members gathered outdoors after a branded fitness activation",
    imageAspect: "landscape",
    imageWidth: 1280,
    imageHeight: 960,
    detail:
      "Converted international conference workouts and creator/KOL collaborations into **7,000+ unique 2025 participants** and an active **2,500+ Telegram community**.",
    metrics: ["7,000+ participants", "2,500+ Telegram", "KOL partnerships"],
    links: [{ label: "Open Community", href: "https://t.me/oneofuscommunity" }],
  },
  {
    id: "proof-discord-bot",
    category: "Community & bots",
    title: "Weekly raffle payouts & custom Discord bot",
    subtitle: "100+ coordinated X campaigns · +400% interactions",
    image: "./images/discord-raffle-payouts.jpg",
    imageAlt: "Discord channel showing weekly community raffle payouts with member handles anonymized",
    imageAspect: "landscape",
    imageWidth: 1034,
    imageHeight: 735,
    detail:
      "Scoped and shipped a custom **Discord points-and-raffle bot** for **Parallel (1.5k Discord)** and **Kuma (5.3k Discord)** paired with **100+ X engagement campaigns (+400% interactions)**.",
    metrics: ["+400% X interactions", "100+ campaigns", "Kuma 5.3k / Parallel 1.5k"],
  },
  {
    id: "proof-seo-video",
    category: "Brand, SEO & video",
    title: "AI marketing workflows, agency SEO reviews & docs",
    subtitle: "Agency SEO & GEO reviews · Rebrand direction · Remotion + ElevenLabs",
    image: "./images/parallel-kuma-docs.png",
    imageAlt: "Protocol documentation portal maintained during the Mimo Capital ecosystem tenure",
    imageAspect: "landscape",
    imageWidth: 1428,
    imageHeight: 900,
    detail:
      "Audited external **SEO and ORM agencies** for compliance and GEO accuracy, supported **rebrand direction across 11 languages**, authored Aya **GitBook onboarding docs**, and integrated an unattended **Remotion + ElevenLabs + ffmpeg** video pipeline to replace manual bottlenecks.",
    metrics: ["AI marketing workflows", "SEO & agency reviews", "Remotion + ffmpeg"],
    links: [
      { label: "Parallel Docs", href: "https://docs.parallel.best/" },
      { label: "Mimo Labs", href: "https://www.mimo.capital/" },
    ],
  },
  {
    id: "proof-covesight-growth",
    category: "Growth & ads",
    title: "Covesight Ops Dashboard, 3.5x bot audit & OpenAEO",
    subtitle: "Measurement integrity · $2.89 Meta reg · 8.5% AI citations",
    image: "./images/covesight-appstore-strip.webp",
    imageAlt: "Three dark-mode Covesight iOS App Store showcase frames for match feed, Country Check, and resume matching",
    imageAspect: "landscape",
    imageWidth: 1600,
    imageHeight: 1145,
    detail:
      "Built an **8-source Ops Dashboard** (Stripe, PostHog HogQL, Meta Ads, Apple Search Ads, Cloudflare, Neon), caught **3.5x PostHog scraper inflation**, proved CPA vs LTV math honestly, and hit **8.5% AI answer citations**.",
    metrics: ["$2.89 Meta reg", "3.5x scraper audit", "8.5% AI citations"],
    links: [{ label: "covesight.com", href: "https://covesight.com" }],
  },
  {
    id: "proof-covesight-ugc",
    category: "Growth & ads",
    title: "Meta Ads & matched multi-creator AI UGC testbed",
    subtitle: "Theo & Christina matched variants · Hook testing · Whisper captions",
    image: "./images/ugc-poster-theo-app.webp",
    imageAlt: "Matched 9:16 AI UGC Meta Ads featuring creators Theo and Christina demonstrating Covesight",
    imageAspect: "landscape",
    imageWidth: 1600,
    imageHeight: 900,
    videos: [
      {
        id: "proof-theo",
        label: "Theo · App Proof",
        src: "./videos/covesight-meta-theo-app.mp4",
        poster: "./images/ugc-poster-theo-app.webp",
      },
      {
        id: "proof-christina",
        label: "Christina · Matched Copy",
        src: "./videos/covesight-meta-christina-app.mp4",
        poster: "./images/ugc-poster-christina-app.webp",
      },
    ],
    detail:
      "Structured **Testing vs Scaling Meta campaigns** and produced **matched multi-creator AI UGC variants** (**Theo & Christina**) with identical hook pacing, live phone screen overlays, and **Whisper caption verification** (**20.8% US/Canada signup rate**).",
    metrics: ["Matched creator variants", "20.8% US/CA signup", "Whisper QA & AI disclosed"],
  },
  {
    id: "proof-covesight-app",
    category: "AI & products",
    title: "Covesight: Web, iOS & Android verification pipeline",
    subtitle: "Measurement Lab · Remote eligibility engine & daily resume fit",
    image: "./images/covesight-web-hero.webp",
    imageAlt: "Covesight dark-mode cove homepage featuring resume matching and 7-question quiz",
    imageAspect: "landscape",
    imageWidth: 1600,
    imageHeight: 765,
    detail:
      "Built solo across **Web, iOS, and Android**, checking **100k+ monthly postings across 3,300+ hiring systems** on a Linux VPS, Cloudflare Workers/D1, Neon Postgres, and AI resume matching.",
    metrics: ["100k+ monthly jobs", "3,300+ hiring systems", "Free since Nov 2026"],
    links: [{ label: "covesight.com", href: "https://covesight.com" }],
  },
  {
    id: "proof-milio",
    category: "AI & products",
    title: "Milio: 65,010-review Voice of Customer study & 14-language ASO",
    subtitle: "Launch Lab · Encrypted iOS diary, App Store screens & launch trailer",
    image: "./images/milio-appstore-5.webp",
    imageAlt: "First five Milio iOS App Store screens showing diary, AI chat, PIN lock, burrow room, and habit lights",
    imageAspect: "landscape",
    imageWidth: 1800,
    imageHeight: 779,
    detail:
      "Live on iOS (**Android closed test**). Guided by a **65,010-review competitor study** (**9,013 1- and 2-star** across **138 apps**), featuring on-device encryption, **14-language App Store localization**, a **73-second Blender launch trailer**, and a streamlined Discord.",
    metrics: ["65,010 reviews studied", "14-language ASO", "73s Blender trailer"],
    links: [
      { label: "getmilio.app", href: "https://getmilio.app" },
      { label: "Watch Trailer", href: "https://www.youtube.com/watch?v=2q3znY2bdtc" },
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
      "Expanded from a 7-market APAC mandate into cross-functional ownership across **in-house Online Reputation Management, 3-layer attribution, external agency governance, and compliant product automation**.",
    bullets: [
      "**In-house ORM & agency audits:** Authored the **26-page S1-S4 ORM playbook**, audited external **ORM and SEO/GEO agencies** for message accuracy, supported 11-language rebrand IA, and built governed Remotion video pipelines.",
      "**Attribution & Mini App MVP:** Aligned Marketing, Data, and CRM around a **3-layer UTM and client-ID spec**, and shipped the compliant Telegram bot and copy-trading Mini App pilot in **4 weeks** (internal rollout).",
    ],
  },
  {
    id: "tl-covesight-ltd",
    period: "Jun 2026 - Present",
    organization: "Covesight Limited (Measurement & Growth Labs)",
    role: "Founder (Covesight & Milio)",
    location: "Remote · Hong Kong entity",
    summary:
      "Two live consumer products shipped end-to-end as real-money testbeds for **PostHog data auditing, Meta CAPI creative testing, Answer Engine Optimization, and Voice of Customer product discovery**.",
    bullets: [
      "**Covesight (covesight.com):** Stripped **3.5x scraper inflation** via an 8-source Ops Dashboard, compared ad cost against customer value before pivoting 100% free, ran **$2.89 Meta registration tests**, and hit **8.5% AI search citations**.",
      "**Milio (getmilio.app):** Distilled **65,010 competitor reviews** across **138 apps** into a live encrypted iOS app with **14-language ASO**, a **73s Blender trailer**, and Discord architecture streamlined from **54 to 19** channels.",
    ],
  },
  {
    id: "tl-mimo",
    period: "Sep 2019 - May 2026",
    organization: "Mimo Capital",
    role: "Growth & Community Lead",
    location: "Global Remote · Reported to VP of Growth",
    summary:
      "Led a **distributed team of 6** across trust, reputation, creator ecosystems, and in-person events spanning multiple DeFi, RWA, and consumer brands simultaneously.",
    bullets: [
      "Directed public crisis comms through the **TenX-to-Mimo rebrand** with PR/Legal/Support while scaling ecosystem reach to **161.8k X followers** and **$80M peak DeFi TVL**.",
      "Turned **Voice of Customer** friction into shipped **Figma UX specs** and coordinated **100+ X campaigns (+400% interaction lift)**.",
    ],
    nestedBrands: [
      {
        name: "Aya (AyaGames & AyaCommunity)",
        period: "Jul 2024 - Apr 2026",
        role: "Ecosystem Growth & APAC Partnerships",
        detail:
          "Scoped and launched **AyaGames** (**292k+ users**, **15k active players**, **100k+ Telegram channel**), converted **Voice of Customer** friction into Figma specs, and led **4 APAC markets**.",
      },
      {
        name: "ONE OF US.fit",
        period: "Aug 2024 - Apr 2026",
        role: "Partnerships, Creator/KOL Network & In-Person Events",
        detail:
          "Built social and Telegram from zero (**2,500+ members**), coordinating **KOLs and global workout events** totaling **7,000+ unique participants in 2025**.",
      },
      {
        name: "Parallel & Kuma",
        period: "Jul 2020 - Apr 2026",
        role: "Trust, Governance & Support",
        detail:
          "Sole comms and DAO owner for ~5 years (**Kuma 111.3k X / 5.3k Discord**; **Parallel 1.5k Discord / 3,079 Telegram**). Shipped Discord raffle bot and traced on-chain bugs.",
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
      "Owned German community, crisis support, and native **Onfido KYC localization** at a global crypto Visa card company.",
    bullets: [
      "Lifted the **TenX App Store rating from 3.3 to 4.6 in 2 weeks (2019)** by mobilizing German waitlist power users; Google Play reached **4.8 across 497 reviews (Apr 2020)**.",
      "Managed public sentiment through a **co-founder departure** alongside PR and Legal (**Sprinklr & Hootsuite**).",
    ],
  },
  {
    id: "tl-buhler",
    period: "Sep 2014 - Feb 2018",
    organization: "Bühler GmbH",
    role: "Electronics Technician Apprenticeship (Elektroniker für Betriebstechnik)",
    location: "Reichshof, Germany",
    summary:
      "Completed German dual vocational training (**grade 1.6**), forming systematic troubleshooting habits before transitioning into trust, distribution, and growth.",
    bullets: [
      "Built the **structured root-cause debugging discipline** I still apply to attribution leaks, block explorers, server logs, and paid funnels.",
    ],
  },
];

export const TOOL_GROUPS: ToolGroup[] = [
  {
    category: "Trust, reputation & governance",
    items: [
      "26-page S1-S4 ORM & crisis playbooks",
      "Legal, Compliance & PR escalation SLAs",
      "Reddit disclosed ops & citation MCP",
      "App Store & Google Play recovery ops",
      "Sprinklr, Hootsuite & Discord/Telegram",
      "Native German / Onfido KYC localization",
    ],
  },
  {
    category: "Partnerships & distribution",
    items: [
      "Creator & KOL network programs",
      "4 APAC regional hubs (IN, ID, VN, PH)",
      "In-person event ops (Luma, 7,000+ attendees)",
      "BD partner quest & referral loops",
      "Distributed team leadership (6 reports)",
      "EU + APAC physical coverage (DE & MNL)",
    ],
  },
  {
    category: "Attribution & measurement",
    items: [
      "3-layer Paid/Web/CRM/Telegram UTM spec",
      "PostHog HogQL & 3.5x bot/scraper audits",
      "Meta Ads (AI UGC testing) & Meta CAPI",
      "Apple Search Ads & 14-language ASO",
      "External ORM & SEO/GEO agency audits",
      "65k-review Voice of Customer synthesis",
    ],
  },
  {
    category: "Governed AI & product systems",
    items: [
      "8-locale no-advice policy release gates",
      "Claude Code, Codex & TypeScript MCPs",
      "Telegram Mini Apps (FastAPI + React)",
      "Remotion, ffmpeg & Whisper QA pipelines",
      "Cloudflare Workers, D1 & Postgres",
      "Figma Voice of Customer UX specs",
    ],
  },
];
