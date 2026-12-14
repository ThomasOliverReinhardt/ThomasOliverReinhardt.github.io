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
  | "Growth & ads"
  | "Community & bots"
  | "Brand, SEO & video";

export interface RoleLens {
  id: LensId;
  label: string;
  headline: string;
  summary: string;
  whatIOwn: string[];
  toolsUsed: string[];
  linkedStudies: { id: CaseStudyId; label: string }[];
}

export interface ReputationPillar {
  index: string;
  title: string;
  description: string;
  practices: string[];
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
    "**8 years** across fintech, crypto, and consumer apps, working **both strategically and hands-on**. I set the strategy, playbooks, and attribution specs, then execute directly in **public threads, Meta Ads, Telegram bots, mobile apps, and AI workflows** (**292k+ Aya pre-launch users**, two live solo apps).",
};

export const ROLE_LENSES: RoleLens[] = [
  {
    id: "operator",
    label: "Hands-on & strategic",
    headline: "Strategy when setting direction. Hands-on in threads, ads, data, and code.",
    summary:
      "At **M4Markets**, I started with a **7-market APAC community plan** and expanded into cross-functional marketing: scoping the **Telegram Mini App**, writing one **3-layer attribution spec**, auditing agencies, and automating video production.",
    whatIOwn: [
      "Build **Telegram bots, mobile apps, Discord bots, and ops dashboards** solo with AI coding agents.",
      "Run **Reddit, Discord, and Telegram ops** with Legal, Compliance, Product, and Support alignment.",
      "Manage **Meta Ads (AI UGC creative testing), Meta CAPI, Apple Search Ads, 14-language ASO, SEO audits, and AEO tracking**.",
      "Audit external **ORM and SEO agencies** for compliance accuracy and move core replies in-house.",
    ],
    toolsUsed: [
      "Telegram Bot API & Mini Apps",
      "Meta Ads & AI UGC",
      "PostHog & SQL",
      "Apple Search Ads & ASO",
      "OpenSEO & OpenAEO",
      "Claude Code, Remotion & ffmpeg",
    ],
    linkedStudies: [
      { id: "m4markets", label: "M4Markets" },
      { id: "covesight", label: "Covesight" },
      { id: "aya", label: "AyaGames" },
    ],
  },
  {
    id: "reputation",
    label: "Reputation, crisis & Voice of Customer",
    headline: "Catch reputation risk in real threads early, then turn Voice of Customer friction into product fixes.",
    summary:
      "Brand issues surface in Reddit, Discord, and app reviews weeks before support tickets spike. From the **TenX-to-Mimo rebrand and co-founder exit** to a **26-page S1-S4 Online Reputation Management playbook**, I keep public replies direct and backed by clear internal owners.",
    whatIOwn: [
      "Authored a **26-page Online Reputation Management playbook** defining S1-S4 severity rules, channel SLAs, and Legal/Compliance sign-off.",
      "Built the **TypeScript Reddit MCP (`reddit-source-layer`)** for a financial client using strictly disclosed accounts and human approval.",
      "Led public crisis comms during **TenX’s co-founder departure and rebrand** alongside PR, Legal, and Support.",
      "Turned **Voice of Customer** complaints into Figma specs (Aya), block-explorer bug reports (Parallel/Kuma), and German KYC flows.",
    ],
    toolsUsed: [
      "Reddit & Discord moderation",
      "App Store & Google Play ops",
      "Sprinklr & Hootsuite",
      "Reddit citation MCP",
      "Figma UX handoffs",
      "Compliance copy gates",
    ],
    linkedStudies: [
      { id: "m4markets", label: "M4Markets" },
      { id: "mimo", label: "TenX / Mimo" },
      { id: "milio", label: "Milio" },
    ],
  },
  {
    id: "growth",
    label: "Growth, ads & paid/organic",
    headline: "Connect paid hooks and organic channels to verified signups and real unit economics.",
    summary:
      "I run structured **Meta Ads hook tests using AI UGC creators**, wire **Meta CAPI and Apple Search Ads**, catch bot inflation in **PostHog**, lift App Store ratings (**3.3 to 4.6 in two weeks**), and write cross-channel attribution specs.",
    whatIOwn: [
      "Wrote M4Markets’ **3-layer attribution and UTM spec** uniting Paid, Web, CRM, and Telegram under one client ID.",
      "Ran Covesight Meta Ads tests hitting **$2.89 per Meta registration** (**20.8% US/Canada signup rate**) using Testing vs Scaling creative sets.",
      "Built an **8-source local Ops Dashboard** and stripped **~1,000 scrapers out of ~1,700 PostHog visitors (3.5x inflation)**.",
      "Delivered **100+ X campaigns (+400% interactions)**, **SEO/GEO agency reviews**, **14-language ASO**, and **AI-accelerated marketing workflows**.",
    ],
    toolsUsed: [
      "Meta Ads & Conversions API",
      "PostHog (HogQL)",
      "Apple Search Ads",
      "TikTok Events API",
      "Search Console & OpenSEO",
      "OpenAEO & Schema / llms.txt",
    ],
    linkedStudies: [
      { id: "covesight", label: "Covesight" },
      { id: "aya", label: "AyaGames" },
      { id: "m4markets", label: "M4Markets" },
    ],
  },
  {
    id: "ai",
    label: "AI workflows & built products",
    headline: "From scoping external devs to building apps, bots, and AI UGC pipelines myself.",
    summary:
      "I still scope and manage engineers when needed, and I now build working software and video pipelines directly with **AI coding agents** so teams can validate products in days.",
    whatIOwn: [
      "Built the **M4Markets Telegram bot and Mini App MVP** (Python/FastAPI + React/Cloudflare Workers) in internal rollout.",
      "Built **Covesight solo** across Web, iOS, and Android: Linux VPS pipeline scanning **100k+ monthly jobs across 3,300+ boards**.",
      "Built and shipped **Milio** on the iOS App Store (**encrypted on-device diary**, Cloudflare AI proxy, Discord bot, Blender trailer).",
      "Built automated **Remotion + ElevenLabs** explainers plus **AI UGC Meta Ad pipelines** with Whisper caption checks.",
    ],
    toolsUsed: [
      "Claude Code & Codex",
      "React, TypeScript & Expo",
      "Python, FastAPI & Postgres",
      "Cloudflare Workers & D1",
      "Remotion, Blender & ffmpeg",
      "ElevenLabs & Higgsfield",
    ],
    linkedStudies: [
      { id: "m4markets", label: "M4Markets" },
      { id: "covesight", label: "Covesight" },
      { id: "milio", label: "Milio" },
    ],
  },
  {
    id: "community",
    label: "Multi-market community & events",
    headline: "Build regional communities from zero, then bring IRL energy back to owned channels.",
    summary:
      "I managed a **distributed team of 6 at Mimo Capital**, built **4 APAC community hubs** with local leads, and scaled **ONE OF US.fit** fitness events to **7,000+ participants in 2025**.",
    whatIOwn: [
      "Led **4 regional Community Managers, a Social Media Manager, and a Designer** across X, Discord, Telegram, Reddit, and YouTube.",
      "Built **AyaCommunity** across India, Indonesia, Vietnam, and the Philippines, running Manila ground ops personally.",
      "Grew **ONE OF US.fit** to **7,000+ IRL participants** and a **2,500+ Telegram community** through creator partnerships.",
      "Managed Discord architecture and custom raffle bots for **Kuma (5.3k Discord)**, **Parallel (1.5k Discord)**, and **Milio**.",
    ],
    toolsUsed: [
      "Telegram forums & bots",
      "Discord architecture & bots",
      "Luma event ops",
      "KOL & ambassador programs",
      "Regional playbooks (APAC + DACH)",
      "DAO governance",
    ],
    linkedStudies: [
      { id: "oneofus", label: "ONE OF US.fit" },
      { id: "aya", label: "AyaCommunity" },
      { id: "mimo", label: "Mimo & Protocols" },
    ],
  },
  {
    id: "brand",
    label: "Brand, agencies & cross-functional",
    headline: "Coordinate agencies, compliance, product copy, and brand direction across teams.",
    summary:
      "Handoffs break between external agencies, compliance, localization, and data. I review vendor output directly, bridge Marketing with Engineering and Legal, and localize regulated flows into **native German**.",
    whatIOwn: [
      "Audited external **ORM and SEO agencies** for regulatory accuracy before publishing and moved ORM responses in-house.",
      "Aligned **Marketing, Data, and CRM** around one shared cross-channel **UTM and attribution spec**.",
      "Advised on **broker rebrand direction, 11-language site IA**, and referred a senior creative director.",
      "Localized apps, compliance notices, and **Onfido KYC flows** into native German alongside PR and Legal.",
    ],
    toolsUsed: [
      "Vendor & agency reviews",
      "Design briefs & Figma IA",
      "11-language site architecture",
      "German / English localization",
      "Executive briefings & RACI",
      "Regulated copy systems",
    ],
    linkedStudies: [
      { id: "m4markets", label: "M4Markets" },
      { id: "mimo", label: "TenX Localization" },
      { id: "covesight", label: "Covesight" },
    ],
  },
];

export const REPUTATION_SYSTEM: ReputationPillar[] = [
  {
    index: "01",
    title: "Monitor & spot risk early",
    description:
      "Track sentiment in public threads before complaints compound into churn or public escalations.",
    practices: [
      "**Public channel watch:** Daily monitoring across **Reddit, Discord, X, Telegram, App Store, and Google Play** using custom Telegram scripts, **Sprinklr, and Hootsuite**.",
      "**Signal over noise:** Separate isolated frustration from real outages, policy confusion, or coordinated misinformation.",
    ],
  },
  {
    index: "02",
    title: "Escalate with clear rules",
    description:
      "Teams respond faster when severity tiers and owners are locked in before an incident hits.",
    practices: [
      "**S1-S4 governance:** Locked sign-off paths across Support, PR, Legal, and Compliance with automated no-advice checks across **8 locales**.",
      "**Disclosed replies only:** Zero fake reviews or astroturfing; only verified official responses.",
    ],
  },
  {
    index: "03",
    title: "Show up like a human",
    description:
      "Communities reject canned PR templates on sight. Answer plainly or hold fire until Support has the facts.",
    practices: [
      "**Frontline crisis comms:** Directed public replies during **TenX’s co-founder departure and corporate rebrand** across Reddit, Discord, and X.",
      "**Clear tone guides:** Native **German and English** response standards and coaching for regional managers.",
    ],
  },
  {
    index: "04",
    title: "Close the loop into Product",
    description:
      "Turn Voice of Customer friction into shipped fixes and follow back up in public once resolved.",
    practices: [
      "**Product & engineering handoffs:** Converted Aya onboarding drop-offs into **Figma UX specs** and traced **on-chain transaction failures** on block explorers.",
      "**Review-led design:** Studied **65,010 competitor reviews** to design Milio’s no-surprise-paywall onboarding.",
    ],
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
    id: "covesight",
    name: "Covesight",
    period: "Jun 2026 - Present",
    shortScope: "Solo product, Meta AI UGC ads, Apple Search Ads & analytics audit",
    ledgerOutcome: "$2.89 Meta reg · 3.5x scraper audit · 8.5% AI citations",
    subtitle: "Solo side project · Web, iOS, Android, Meta AI UGC ads & OpenAEO",
    statusTag: "Live on Web, iOS & Android · 100% free since Nov 2026",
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
      "**100k+** monthly jobs verified",
      "**$2.89** Meta registration (**20.8% US/CA**)",
      "**3.5x** PostHog scraper audit",
      "**8.5%** tracked AI search citations",
    ],
    summary:
      "Built solo across **Web, iOS, and Android** to solve hidden remote-job country traps and execute **Meta AI UGC ads, Apple Search Ads, and Answer Engine Optimization** firsthand.",
    highlights: [
      "**Full-stack build:** Linux VPS Python scraper checking **100k+ monthly jobs across 3,300+ boards**, Cloudflare Workers/D1, Neon Postgres, and AI resume matching.",
      "**Paid acquisition:** Launched **Meta Ads + CAPI, TikTok Events API, and Apple Search Ads** tests hitting **$2.89 per Meta registration** (**20.8% US/Canada signup rate**).",
      "**8-source Ops Dashboard & audit:** Stripped **~1,000 automated scrapers out of ~1,700 PostHog visitors (3.5x inflation)**, proving consumer LTV math ($30-$45 vs $206+ CPA) and pivoting **100% free (Nov 2026)**.",
      "**Answer Engine Optimization (AEO):** Shipped JSON-LD, llms.txt, and weekly 25-prompt OpenAEO checks reaching **8.5% AI citations** (**4 of 7 weekly web sign-ups** from AI assistants).",
    ],
    ugcShowcase: {
      title: "Paid acquisition, Meta Ads & AI UGC creative system",
      subtitle:
        "Created the ad accounts, structured **Testing vs Scaling campaigns**, wrote **Sabri-style hook variations**, and produced AI-disclosed UGC videos judged on **3,000-impression equal exposure**, **stop-rate CTR (all)**, and **link CTR**.",
      highlights: [
        "**Ad Ops & Compliance:** Dedicated Testing ad sets (equal-impression pacing, no Advantage+ overrides), Employment special ad category, explicit AI disclosure enabled.",
        "**Hook & Copy Testing:** Separated scroll-stopping hooks (country limits, remote frustration, app proof in first 3 seconds) over a locked body to isolate winning angles.",
        "**Production Quality:** Real phone recordings composited onto clean AI creator footage (**Seedance / Google Flow**) with **Whisper word-level caption verification**.",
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
    lesson: "Clean data saves budget faster than optimistic reporting.",
    links: [{ label: "Visit covesight.com", href: "https://covesight.com" }],
  },
  {
    id: "milio",
    name: "Milio",
    period: "Nov 2026 - Present",
    shortScope: "iOS app, 65k-review research, 14-language ASO & YouTube trailer",
    ledgerOutcome: "Live on iOS · 65,010 reviews studied · 14-language ASO",
    subtitle: "Solo side project · Encrypted iOS diary, App Store Optimization & Blender launch",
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
      "**14-language** App Store localization",
      "**73s Blender + AI** launch trailer",
      "Shipped **concept to iOS in <1 month**",
    ],
    summary:
      "Review-led consumer iOS app shipped **concept to App Store in under a month**, built around **65,010 competitor reviews** and **14-language App Store Optimization**.",
    highlights: [
      "**Review-driven product:** Studied **65,010 competitor reviews** (**9,013 1- and 2-star**) across **138 apps** to eliminate surprise paywalls and guilt streaks.",
      "**Live encrypted iOS app:** Built solo in **Expo React Native** with on-device encryption, passphrase backup, and a Cloudflare Worker AI proxy (**Android in closed test**).",
      "**Global ASO & launch film:** Localized metadata across **14 App Store languages** and produced the **73-second Blender + Kling launch trailer**.",
      "**Focused community:** Built a custom Discord bot and streamlined server channels from **54 down to 19** so early conversations stay active.",
    ],
    lesson: "Start with why users leave competitors 1-star reviews and fix those friction points first.",
    links: [{ label: "Visit getmilio.app", href: "https://getmilio.app" }],
  },
  {
    id: "m4markets",
    name: "M4Markets",
    period: "Aug 2026 - Present",
    shortScope: "Telegram Mini App, cross-functional marketing, agencies & ORM",
    ledgerOutcome: "7 APAC markets · Mini App pilot in 4 wks · AI marketing ops",
    subtitle: "Regulated CFD broker · Community product build & cross-functional marketing",
    statusTag: "Mini App in internal rollout · Attribution spec agreed in principle",
    primaryImage: "./images/m4markets-miniapp-flow.webp",
    primaryAlt: "M4Markets copy-trading Telegram Mini App design flow showing trader cards, worst drop explanations, and sample performance screens",
    primaryFit: "cover",
    primaryWidth: 1600,
    primaryHeight: 889,
    primaryCaption: "Copy-trading Mini App UX flow · Sample traders & figures shown",
    stats: [
      "**7-country** APAC strategy",
      "Bot pilot in **4 weeks**",
      "**26-page** S1-S4 ORM playbook",
      "**AI-accelerated** marketing & video ops",
    ],
    summary:
      "Split across building a **compliant Telegram Mini App for 7 APAC markets** and aligning **CRM, Compliance, Legal, IT, Data, and external agencies**.",
    sideOutcomes: [
      "**Bot pilot in 4 weeks:** Telegram bot and copy-trading Mini App in internal rollout.",
      "**ORM brought in-house:** 26-page S1-S4 playbook replacing inconsistent agency replies.",
      "**Unified tracking & video:** 3-layer attribution spec agreed plus automated Remotion ops.",
    ],
    tracks: [
      {
        title: "Track 01 · Telegram Bot & Copy-Trading Mini App",
        subtitle: "Product direction, KOL entry paths & compliance UX",
        points: [
          "**MVP in 4 weeks:** Built the Telegram bot and copy-trading Mini App (**Python/FastAPI + React/Cloudflare Workers**) with AI coding agents.",
          "**KOL & community loops:** Two entry doors (channel CTA + **influencer/KOL links**), trader cards, fee/drawdown sheets, account linking, leaderboards, and lucky draws.",
          "**Compliance built in:** Cleared wording and automated **no-advice policy checks across 8 locales** with Legal and Compliance.",
        ],
      },
      {
        title: "Track 02 · Cross-Functional Marketing, ORM & Agency Ops",
        subtitle: "Attribution, audits, rebrand direction & video automation",
        points: [
          "**7-market APAC & ORM:** Delivered the APAC launch plan, weekly competitions, and a **26-page S1-S4 Online Reputation Management playbook**.",
          "**3-layer attribution spec:** Aligned Marketing, Data, and CRM around one shared **UTM and client-ID architecture** (paid, web, CRM, Telegram).",
          "**AI workflows, agencies & rebrand:** Reviewed external **ORM and SEO agencies**, supported **rebrand direction and 11-language site structure**, and integrated **AI + Remotion video workflows** for faster execution.",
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
        "**Localization & conversion UX:** Renamed Mystery Box to **Mystery Gift Box** for clean translation across **8 Asian languages**, reframed tier cards to **reward-first M4Coins (50 / 180 / 400)**, and flagged a pre-launch daily reset timezone conflict.",
      ],
      liveUrl: "https://m4markets.com/promotions/festive-rewards/",
      liveLabel: "View live Festive Quest page",
    },
    lesson:
      "Traders open their tools every day. Meet them there with compliant copy-trading flows, then align every internal department behind the scenes.",
  },
  {
    id: "aya",
    name: "AyaGames & AyaCommunity",
    period: "Jul 2024 - Apr 2026",
    shortScope: "Pre-launch Telegram acquisition & 4 APAC country engines",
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
      "Scaled pre-launch acquisition and **4 APAC country engines** across Southeast Asia and India months before Aya’s wallet launched.",
    highlights: [
      "**292k+ pre-launch funnel:** Scoped budget and managed an external developer to ship **AyaGames**, turning **BD partnerships into Telegram quests** (**15k active players**).",
      "**100k+ owned channel:** Grew the Telegram news channel past **100k subscribers** with **212.9k views** on the launch announcement.",
      "**4 APAC hubs:** Built **AyaCommunity** in India, Indonesia, Vietnam, and the Philippines, hiring local leads, authoring **GitBook guides**, and running **Manila events** personally.",
      "**Voice of Customer to UX:** Converted regional onboarding drop-offs directly into **Figma UX specs** for product designers and engineers.",
    ],
    lesson:
      "Good pre-launch funnels pull real users in early and expose broken onboarding flows while there is still time to fix them.",
    links: [
      { label: "AyaGames Bot", href: "https://t.me/Ayagames_bot" },
      { label: "Aya News Channel", href: "https://t.me/theayawalletnews" },
    ],
  },
  {
    id: "mimo",
    name: "Mimo Capital, Parallel, Kuma & TenX",
    period: "Feb 2019 - May 2026",
    shortScope: "Multi-brand growth lead, crisis comms, DAO ops & store recovery",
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
      "**100+** campaigns (**+400%** lift)",
    ],
    summary:
      "Seven years from Junior Community Manager to **Growth & Community Lead** across **TenX, Mimo Capital, Parallel, and Kuma** (reporting to VP of Growth).",
    highlights: [
      "**Crisis & rebrand comms:** Frontline public comms through a **co-founder’s exit** and the **TenX-to-Mimo rebrand** alongside PR, Legal, and Support (**Sprinklr & Hootsuite**).",
      "**App Store recovery & localization:** Lifted **TenX from 3.3 to 4.6 in 2 weeks (2019)** via German waitlist activation and owned native **Onfido KYC localization** (**4.8 on Google Play, 497 reviews, Apr 2020**).",
      "**Team & ecosystem scale:** Led a **distributed team of 6** across **161.8k X followers**, **20k+ Telegram members**, and **$80M peak DeFi TVL** (**Kuma 111.3k X / 5.3k Discord**; **Parallel 1.5k Discord / 3,079 Telegram**).",
      "**Engagement & tooling:** Delivered **100+ X campaigns (+400% interaction lift)**, scoped a custom **Discord raffle bot**, and traced stuck on-chain user transactions directly for engineers.",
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
    id: "oneofus",
    name: "ONE OF US.fit",
    period: "Aug 2024 - Apr 2026",
    shortScope: "Global IRL fitness activations, KOLs & Telegram community",
    ledgerOutcome: "7,000+ 2025 participants · 2,500+ Telegram members",
    subtitle: "Under Mimo Capital · Global fitness x crypto events, KOLs & community",
    statusTag: "7,000+ IRL participants in 2025 · 2,500+ Telegram members",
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
      "**7,000+** 2025 participants",
      "**2,500+** Telegram members",
      "Global conference events",
      "**KOL & creator** partnerships",
    ],
    summary:
      "Turned isolated global Web3 conference workouts into a unified **IRL event and creator community engine**.",
    highlights: [
      "**7,000+ IRL participants (2025):** Ran Luma registration, event promotion, and on-ground activations across run clubs, Muay Thai, Pilates, and **Philippines ops**.",
      "**2,500+ Telegram hub:** Built owned Telegram and social channels from zero to retain conference attendees immediately after each session.",
      "**Creator & KOL network:** Partnered with local fitness creators and KOLs to turn one-off workouts into recurring community chapters.",
    ],
    lesson:
      "Events lose momentum fast if follow-up waits. Move attendees into the group chat while the energy is still warm.",
    links: [{ label: "Join Telegram", href: "https://t.me/oneofuscommunity" }],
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
    id: "proof-covesight-app",
    category: "AI & products",
    title: "Covesight: solo Web, iOS & Android platform",
    subtitle: "Side project · Remote eligibility engine & daily resume fit",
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
    title: "Milio: live iOS app, 65k-review study & 14-language ASO",
    subtitle: "Side project · Encrypted diary, App Store screens & launch trailer",
    image: "./images/milio-appstore-5.webp",
    imageAlt: "First five Milio iOS App Store screens showing diary, AI chat, PIN lock, burrow room, and habit lights",
    imageAspect: "landscape",
    imageWidth: 1800,
    imageHeight: 779,
    detail:
      "Live on iOS (**Android closed test**). Guided by a **65,010-review competitor study**, featuring on-device encryption, **14-language App Store localization**, a **73-second Blender launch trailer**, and a streamlined Discord.",
    metrics: ["65,010 reviews studied", "14-language ASO", "73s Blender trailer"],
    links: [
      { label: "getmilio.app", href: "https://getmilio.app" },
      { label: "Watch Trailer", href: "https://www.youtube.com/watch?v=2q3znY2bdtc" },
    ],
  },
  {
    id: "proof-covesight-growth",
    category: "Growth & ads",
    title: "App Store assets, Apple Search Ads, Ops Dashboard & AEO",
    subtitle: "Analytics auditing · $2.89 Meta reg · 3.5x scraper detection",
    image: "./images/covesight-appstore-strip.webp",
    imageAlt: "Three dark-mode Covesight iOS App Store showcase frames for match feed, Country Check, and resume matching",
    imageAspect: "landscape",
    imageWidth: 1600,
    imageHeight: 1145,
    detail:
      "Built an **8-source Ops Dashboard** (Stripe, PostHog HogQL, Meta Ads, Apple Search Ads, Cloudflare, Neon), caught **3.5x PostHog scraper inflation**, shipped dark-mode store frames, and hit **8.5% AI answer citations**.",
    metrics: ["$2.89 Meta reg", "3.5x scraper audit", "8.5% AI citations"],
  },
  {
    id: "proof-covesight-ugc",
    category: "Growth & ads",
    title: "Meta Ads & matched multi-creator AI UGC pipeline",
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
      "Lifted the **TenX App Store score from 3.3 to 4.6 in 2 weeks (2019)** by activating German waitlist power users alongside native **Onfido KYC localization**. Google Play reached **4.8 across 497 reviews (Apr 2020)**.",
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
    id: "proof-oneofus",
    category: "Community & bots",
    title: "ONE OF US.fit global events & KOL network",
    subtitle: "IRL fitness activations · Telegram hub",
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
      "Reviewed external **SEO and ORM agencies** for compliance and GEO accuracy, supported **rebrand direction across 11 languages**, authored Aya **GitBook onboarding docs**, and integrated an unattended **Remotion + ElevenLabs + ffmpeg** video pipeline to move faster.",
    metrics: ["AI marketing workflows", "SEO & agency reviews", "Remotion + ffmpeg"],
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
      "Split across building a **compliant Telegram Mini App for 7 APAC markets** and driving **cross-functional marketing, Online Reputation Management, attribution, and agency reviews**.",
    bullets: [
      "**Telegram Bot & Copy-Trading Mini App:** Shipped pilot in **4 weeks** with account linking, KOL entry paths, leaderboards, draws, and **Legal/Compliance** checks across **8 locales**.",
      "**Cross-Functional, Agencies & AI Ops:** Aligned Marketing, Data, and CRM on a **3-layer attribution spec**, set up the **S1-S4 ORM playbook**, reviewed external **SEO/ORM agencies**, supported **rebrand direction**, and integrated **AI + Remotion** workflows to speed up execution.",
    ],
  },
  {
    id: "tl-covesight-ltd",
    period: "Jun 2026 - Present",
    organization: "Covesight Limited (Covesight & Milio)",
    role: "Solo side projects (built with AI coding agents)",
    location: "Remote · Hong Kong entity",
    summary:
      "Two live consumer products built end-to-end to execute **Meta AI UGC ads, Apple Search Ads, App Store Optimization, and Answer Engine Optimization** firsthand.",
    bullets: [
      "**Covesight (covesight.com):** Live on Web, iOS, and Android (**100k+ monthly jobs**, **3,300+ boards**), **$2.89 Meta reg tests**, AI UGC Reels, **8-source Ops Dashboard**, **3.5x scraper audit**, and **8.5% AI citations**.",
      "**Milio (getmilio.app):** Live on **iOS App Store** (**65,010 competitor reviews**, **14-language ASO**, **73s Blender trailer**, encrypted on-device diary, and Discord bot).",
    ],
  },
  {
    id: "tl-mimo",
    period: "Sep 2019 - May 2026",
    organization: "Mimo Capital",
    role: "Growth & Community Lead",
    location: "Global Remote · Reported to VP of Growth",
    summary:
      "Led growth and community across Mimo’s multi-brand Web3 ecosystem, managing a **distributed team of 6** across multiple brands simultaneously.",
    bullets: [
      "Scaled ecosystem reach to **161.8k X followers** and **20k+ Telegram members** supporting DeFi protocols up to **$80M TVL**.",
      "Directed public crisis comms through the **TenX-to-Mimo rebrand** with PR/Legal/Support and delivered **100+ X campaigns (+400% interactions)**.",
    ],
    nestedBrands: [
      {
        name: "Aya (AyaGames & AyaCommunity)",
        period: "Jul 2024 - Apr 2026",
        role: "Growth & Community",
        detail:
          "Scoped and launched **AyaGames** (**292k+ users**, **15k active players**, **100k+ Telegram channel**), converted **Voice of Customer** friction into Figma specs, and led **4 APAC markets**.",
      },
      {
        name: "ONE OF US.fit",
        period: "Aug 2024 - Apr 2026",
        role: "Partnerships, Events & Community",
        detail:
          "Built social and Telegram from zero (**2,500+ members**), coordinating **KOLs and global workout events** totaling **7,000+ unique participants in 2025**.",
      },
      {
        name: "Parallel & Kuma",
        period: "Jul 2020 - Apr 2026",
        role: "Growth, Community & Support",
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
      "Lifted the **TenX App Store rating from 3.3 to 4.6 in 2 weeks (2019)** by mobilizing waitlist German power users; Google Play reached **4.8 across 497 reviews (Apr 2020)**.",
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
      "Completed German dual vocational training (**grade 1.6**), forming systematic troubleshooting habits before transitioning into digital communities and growth.",
    bullets: [
      "Built the **structured root-cause debugging discipline** I still apply to APIs, block explorers, server logs, and paid funnels.",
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
      "Apple Search Ads & 14-language ASO",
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
