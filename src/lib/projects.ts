// The one list of Glory's projects. Home, the Work grid and the case study
// pages all read from here, so a project is described in exactly one place.
//
// Every string below is Glory's approved copy (copy/site-copy-final.md).

export type Category =
  | "AI & automation"
  | "Web apps"
  | "Mobile"
  | "Calculators & tools"
  | "Websites";

export type Project = {
  slug: string;
  title: string;
  /** Who it was for. Omitted on the two agency sites, which name no client. */
  client?: string;
  /** "AI tool", "Web app", "Website"… — the second half of the meta row. */
  type: string;
  year: string;
  /** The one-line description from the copy doc. */
  line: string;
  tags: string[];
  /** The project's primary category — where it sits in the "All" ordering. */
  cat: Category;
  /** Extra categories it should also appear under when that filter is picked,
   *  without changing its primary category. Listed after the primary ones. */
  extraCats?: Category[];
  /** Folder under /public/projects holding the mockups, when Glory has them. */
  assets?: string;
  /** Archived: kept in the data but hidden everywhere on the site. Remove this
   *  flag (or set it false) to bring the project back. */
  archived?: boolean;
};

export const FILTERS: ["All", ...Category[]] = [
  "All",
  "AI & automation",
  "Web apps",
  "Mobile",
  "Calculators & tools",
  "Websites",
];

// The full list, archived entries included. `PROJECTS` (exported below) is the
// live list the site renders; it drops anything marked `archived`.
const ALL_PROJECTS: Project[] = [
  {
    slug: "ai-program-importer",
    title: "AI Program Importer",
    client: "JustGains",
    type: "AI tool",
    year: "2026",
    line: "Turns any training plan, PDF, text or spreadsheet, into a ready-to-use program. AI reads each page like a coach would.",
    tags: ["AI vision", "C#", "React"],
    cat: "AI & automation",
    extraCats: ["Web apps", "Calculators & tools"],
    assets: "ai-program-importer",
  },
  {
    slug: "workout-importer",
    title: "Workout Importer",
    client: "JustGains",
    type: "Data + AI",
    year: "2025",
    line: "Brings people's full workout history over from other fitness apps, so switching costs them nothing.",
    tags: ["C#", "React", "Data"],
    cat: "AI & automation",
    extraCats: ["Web apps"],
    assets: "workout-importer",
  },
  {
    slug: "activity-tracking",
    title: "Activity tracking",
    client: "JustGains",
    type: "Feature",
    year: "2026",
    line: "Lets people track the activities that aren't sets and reps, from dance and swimming to gymnastics and basketball.",
    tags: ["C#", "React", "Mobile"],
    cat: "Mobile",
    assets: "activity-tracking",
  },
  {
    slug: "ai-exercise-matching",
    title: "AI exercise matching",
    client: "JustGains",
    type: "AI",
    year: "2026",
    line: "Matches exercises from other apps to the JustGains library, even when every app names them differently.",
    tags: ["LLMs", "Matching", "C#"],
    cat: "AI & automation",
    assets: "ai-exercise-matching",
    archived: true,
  },
  {
    slug: "real-estate-simulator",
    title: "Real Estate Simulator",
    client: "Philippe Tinawi",
    type: "Web app",
    year: "2025",
    line: "Multi-year cash flow, returns and refinancing scenarios for property investors, with PDF and CSV exports.",
    tags: ["Next.js", "Supabase", "TypeScript"],
    cat: "Web apps",
    assets: "real-estate-simulator",
  },
  {
    slug: "saas-pricing-calculator",
    title: "SaaS Pricing Calculator",
    client: "Oh Blimey",
    type: "Calculator",
    year: "2025",
    line: "Helps SaaS founders find their price using the Van Westendorp method, with live charts.",
    tags: ["JavaScript", "Chart.js", "Squarespace"],
    cat: "Calculators & tools",
    assets: "saas-pricing-calculator",
  },
  {
    slug: "lead-gen-quiz",
    title: "Lead-gen quiz",
    client: "Backlight",
    type: "Interactive tool",
    year: "2023",
    line: "A quiz that guides visitors to the right product and sends every answer straight to a Google Sheet for the sales team.",
    tags: ["JavaScript", "Google Sheets", "HubSpot"],
    cat: "Calculators & tools",
    assets: "lead-gen-quiz",
  },
  {
    slug: "orygoai-auth",
    title: "Authentication",
    client: "OrygoAI",
    type: "Web app",
    year: "2025",
    line: "Secure sign-up and login for an AI platform, plugged into an existing Next.js and Python app.",
    tags: ["Logto", "Next.js", "FastAPI"],
    cat: "Web apps",
    assets: "orygoai-auth",
  },
  {
    slug: "codeselah",
    title: "codeselah.com",
    client: "This site",
    type: "Website",
    year: "2026",
    line: "My own portfolio: designed from a blank page, then built in Next.js with scroll-driven motion.",
    tags: ["Next.js", "GSAP", "Design"],
    cat: "Websites",
    assets: "codeselah",
  },
  {
    slug: "talenttent",
    title: "TalentTent",
    type: "Website",
    year: "2025–2026",
    line: "WordPress build work for a recruitment company that hires at volume for regulated industries.",
    tags: ["WordPress", "Breakdance", "Front-end"],
    cat: "Websites",
    assets: "talenttent",
  },
  {
    slug: "syncurio",
    title: "Syncurio",
    type: "Website",
    year: "2025–2026",
    line: "WordPress build work for a care home HR system that brings rostering, payroll and time tracking together.",
    tags: ["WordPress", "Front-end"],
    cat: "Websites",
    assets: "syncurio",
  },
];

/** The live projects the site shows, in order — archived entries removed. */
export const PROJECTS: Project[] = ALL_PROJECTS.filter((p) => !p.archived);

// ---------------------------------------------------------------------------
// Mockups. The screens the site serves live in /public/projects-trim/<assets>/.
// Serve them through next/image and never resize them by hand. (The only thing
// left under /public/projects/ is the Discover scroll video below.)
// ---------------------------------------------------------------------------

/** A file inside this project's trimmed-screen folder. */
const dir = (p: Project, file: string) => `/projects-trim/${p.assets}/${file}`;

/**
 * The cover screen: ONE real screen per card, shown big and bleeding off the
 * card's corner (design/pages/covers-a-*.html). Width and height are the file's
 * real pixel size, so the card can size the screen without a layout shift.
 */
export type Cover = { src: string; w: number; h: number; phone?: boolean };

const COVERS: Record<string, Cover> = {
  "ai-program-importer": { src: "01-upload.png", w: 1500, h: 764 },
  "workout-importer": { src: "01-upload.png", w: 1136, h: 1060 },
  // Phone-shaped: centred and taller than the card, so it runs off the bottom.
  "activity-tracking": { src: "01-all-activities.png", w: 1142, h: 2352, phone: true },
  "ai-exercise-matching": { src: "03-ai-suggestions.png", w: 1550, h: 569 },
  "real-estate-simulator": { src: "01-landing.png", w: 1560, h: 809 },
  "saas-pricing-calculator": { src: "04-price-sensitivity-chart.png", w: 1388, h: 785 },
  "lead-gen-quiz": { src: "01-quiz-question.png", w: 1560, h: 892 },
  "orygoai-auth": { src: "03-home.png", w: 1560, h: 626 },
  // The three website projects: cover style A, the framed home/hero screen.
  codeselah: { src: "01-home-hero.png", w: 1500, h: 675 },
  talenttent: { src: "01-hero.png", w: 1500, h: 795 },
  syncurio: { src: "01-hero.png", w: 1500, h: 761 },
};

/** The cover for a project, or null where Glory has no screens yet. */
export const cover = (p: Project): Cover | null => {
  const c = p.assets ? COVERS[p.slug] : undefined;
  return c ? { ...c, src: dir(p, c.src) } : null;
};

const IMPORTER_PHONE = "/projects-trim/ai-program-importer-discover-mobile";

/** The Discover scroll video, shown inside a phone frame on the importer. */
export const DISCOVER_VIDEO = {
  // The videos only ship untrimmed; the poster is the trimmed still.
  webm: "/projects/ai-program-importer-discover-mobile/discover-phone-scroll-transparent.webm",
  mp4: "/projects/ai-program-importer-discover-mobile/discover-phone-scroll.mp4",
  poster: `${IMPORTER_PHONE}/discover-phone-01.png`,
};

/** "JustGains · AI tool", or just "Website" where there's no client. */
export const metaLine = (p: Project) =>
  p.client ? `${p.client} · ${p.type}` : p.type;

export const getProject = (slug: string) =>
  PROJECTS.find((p) => p.slug === slug);

/** The project after this one, wrapping at the end — for "Next project →". */
export const nextProject = (slug: string) => {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
};
