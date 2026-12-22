/* All copy and figures for the page. */

export const LINKS = {
  email: "thomasoliverreinhardt@gmail.com",
  calendly: "https://calendly.com/thomasoliverreinhardt/30min",
  linkedin: "https://www.linkedin.com/in/thomasoliverreinhardt/",
  recommendation: "https://www.linkedin.com/in/thomasoliverreinhardt/details/recommendations/",
  github: "https://github.com/ThomasOliverReinhardt",
  cv: "./Thomas-Reinhardt-CV.pdf",
};

export const NAV = [
  { id: "work", label: "Work" },
  { id: "in-person", label: "In person" },
  { id: "career", label: "Career" },
  { id: "contact", label: "Contact" },
];

export const STATEMENT =
  "Most growth people come from ads or data. I came up in the chats and on official brand accounts. I know what makes users show up, stay and come back, and I build campaigns, bots and apps around that.";

export const NUMBERS = [
  { value: 292439, suffix: "", label: "sign-ups for Aya while the wallet was still being built" },
  { value: 100, suffix: "+", label: "campaigns with the Discord points bot I scoped" },
  { value: 7000, suffix: "+", label: "people joined ONE OF US.fit events in 2025" },
  { value: 5, suffix: " weeks", label: "from first commit to the App Store, for Milio" },
];

export interface StageContent {
  id: string;
  who: string;
  /* The growth job this case stands for. "What you'd hire me for" picks the same words up again. */
  job: string;
  role: string;
  title: string;
  text: string;
  facts: [string, string][];
  links?: { label: string; href: string }[];
}

export const STAGES: StageContent[] = [
  {
    id: "aya",
    who: "Aya",
    job: "Getting users in",
    role: "Growth and community, 2024 to 2026",
    title: "Users before there was a product",
    text: "Aya was building a crypto wallet and had nobody to launch to. I suggested a set of games inside Telegram, wrote the requirements, hired and managed the developer, and set up local communities in four Asian countries.",
    facts: [
      ["292,439", "sign-ups"],
      ["15,512", "active players"],
      ["534,670", "games played"],
    ],
  },
  {
    id: "mimo",
    who: "TenX, later Mimo",
    job: "Winning trust",
    role: "From moderator to Community Lead, 2018 to 2026",
    title: "The campaign that fixed our app rating",
    text: "In early 2020 I started a campaign with Ops and engineering. People from our community got the new TenX card first, and once it worked, we asked them for a rating. In about two weeks we went from 3.3 to 4.8 on Google Play. When TenX became Mimo, I built up the new community from scratch, later led a team of six and reported to the VP of Growth.",
    facts: [
      ["3.3 to 4.8", "on Google Play"],
      ["6", "on the team"],
      ["161,800", "on X at peak"],
    ],
  },
  {
    id: "m4markets",
    who: "M4Markets",
    job: "Opening new markets",
    role: "Community Engagement Lead, since August 2026",
    title: "Seven Asian markets, from scratch",
    text: "I interviewed the local teams and wrote a plan for each market. For newer traders I built the pilot of a Telegram Mini App. I also made the banners, reworked the page for the year-end campaign, and set up how we follow a sign-up from the ad to Telegram.",
    facts: [
      ["7", "markets"],
      ["4 weeks", "to the Mini App"],
      ["8", "campaign markets"],
    ],
  },
  {
    id: "kuma",
    who: "Kuma and Parallel",
    job: "Keeping them",
    role: "Growth, community and support, 2020 to 2026",
    title: "A reason to come back every week",
    text: "Both protocols had followers, but a post only got a handful of interactions. I scoped a Discord bot from scratch and hired the developer. People joined 24-\u2060hour campaigns on X, earned points and won tokens in weekly raffles. Interactions per post went up to mid double digits.",
    facts: [
      ["100+", "campaigns"],
      ["111,300", "Kuma on X at peak"],
      ["5,300", "on Discord"],
    ],
  },
  {
    id: "covesight",
    who: "Covesight",
    job: "Building it myself",
    role: "My own product, since June 2026",
    title: "A job board that reads the fine print",
    text: "Too many listings say remote in the title and US only in paragraph seven. Covesight reads every posting to the end and shows you the ones open to where you live. I built it with AI coding agents, ran the Meta ads, compared their cost with what a paying customer is worth, and made it free.",
    facts: [
      ["100,000+", "postings checked"],
      ["$2.89", "per registration"],
      ["Free", "web and mobile"],
    ],
    links: [{ label: "covesight.com", href: "https://covesight.com" }],
  },
  {
    id: "milio",
    who: "Milio",
    job: "Building it myself",
    role: "My own product, since November 2026",
    title: "A diary app shaped by 9,013 bad reviews",
    text: "In nine of 20 competing apps, the top complaint was finding out late that it costs money. So Milio shows no paywall during setup, needs no account, and never scolds you for missing a day.",
    facts: [
      ["65,010", "reviews studied"],
      ["5 weeks", "to the App Store"],
      ["Just me", "design, code and launch"],
    ],
    links: [
      { label: "getmilio.app", href: "https://getmilio.app" },
      { label: "Watch the trailer", href: "https://www.youtube.com/watch?v=2q3znY2bdtc" },
    ],
  },
];

export const ROOMS = [
  { src: "./images/v5/in-paris.webp", w: 1800, h: 704, place: "Paris", what: "Night run during Paris Blockchain Week, ONE OF US.fit", alt: "Dozens of runners in a tunnel at night, with graffiti along the wall" },
  { src: "./images/v5/in-dubai.webp", w: 1400, h: 692, place: "Dubai", what: "Morning run, ONE OF US.fit", alt: "Runners on a palm-lined beach track in front of the Burj Al Arab" },
  { src: "./images/v5/in-saigon.webp", w: 1280, h: 818, place: "Ho Chi Minh City", what: "AyaCommunity evening", alt: "An evening talk with around forty people facing a large screen" },
  { src: "./images/v5/in-singapore.webp", w: 1400, h: 567, place: "Singapore", what: "After the run, ONE OF US.fit", alt: "Group photo of runners under trees in a park" },
  { src: "./images/v5/in-manila.webp", w: 1500, h: 990, place: "Manila", what: "Presenting at our Tech & AI meetup, August 2025", alt: "Thomas Reinhardt speaking into a microphone between two presentation screens" },
];

export const HIRE: [string, string][] = [
  ["Getting users in", "Campaigns, games, partners and creators that bring people to a product, even before it’s ready."],
  ["Keeping them", "Points, raffles, local communities and events that give people a reason to come back."],
  ["Winning trust", "Ratings, reviews and honest answers in public, also in rough times like a rebrand or a token swap."],
  ["Opening new markets", "I ask the local teams first and then write the plan. From Germany to India, Vietnam and the Philippines."],
  ["Building it myself", "Bots, dashboards and apps, built with AI coding agents. If it takes a developer, I write the requirements and manage the work."],
];

export const CAREER = [
  { when: "2026 to now", role: "Community Engagement Lead", where: "M4Markets", note: "Seven Asian markets" },
  { when: "2026 to now", role: "Founder", where: "Covesight and Milio", note: "Two apps, built and run alone" },
  { when: "2021 to 2026", role: "Community Lead", where: "Mimo Capital", note: "Five brands, a team of six, reporting to the VP of Growth" },
  { when: "2019 to 2021", role: "Community Manager", where: "TenX, renamed Mimo in 2020", note: "Crypto card and wallet" },
  { when: "2018 to 2019", role: "Community Moderator, part-time", where: "TenX", note: "Next to the day job" },
  { when: "2014 to 2019", role: "Electronics technician", where: "Bühler", note: "Machines for chocolate factories, with work on site in China and the US" },
];
