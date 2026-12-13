// The one list of Glory's projects. Home, the Work grid and the case study
// pages all read from here, so a project is described in exactly one place.
//
// Every string below is Glory's approved copy (copy/site-copy-final.md).

export type Category =
  | "AI & automation"
  | "Web apps"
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
  cat: Category;
  /** Folder under /public/projects holding the mockups, when Glory has them. */
  assets?: string;
};

export const FILTERS: ["All", ...Category[]] = [
  "All",
  "AI & automation",
  "Web apps",
  "Calculators & tools",
  "Websites",
];

export const PROJECTS: Project[] = [
  {
    slug: "ai-program-importer",
    title: "AI Program Importer",
    client: "JustGains",
    type: "AI tool",
    year: "2026",
    line: "Turns any training plan, PDF, text or spreadsheet, into a ready-to-use program. AI reads each page like a coach would.",
    tags: ["AI vision", "C#", "React"],
    cat: "AI & automation",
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
    assets: "workout-importer",
  },
  {
    slug: "dance-and-activity-tracking",
    title: "Dance & activity tracking",
    client: "JustGains",
    type: "Feature",
    year: "2026",
    line: "Lets dancers and athletes log sessions that aren't sets and reps, built by a dancer who needed it.",
    tags: ["C#", "React", "Mobile"],
    cat: "Web apps",
    assets: "dance-and-activities",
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
    type: "Design + build",
    year: "2026",
    line: "Designed and built from scratch, with scroll animations, a custom cursor and a lot of lilac.",
    tags: ["Next.js", "GSAP", "Design"],
    cat: "Websites",
  },
  {
    slug: "talenttent",
    title: "TalentTent",
    type: "Website",
    year: "2025–2026",
    line: "WordPress page building and site maintenance for a recruitment and talent management agency, through Oh Blimey Marketing Agency.",
    tags: ["WordPress"],
    cat: "Websites",
  },
  {
    slug: "syncurio",
    title: "Syncurio",
    type: "Website",
    year: "2025–2026",
    line: "WordPress page building and site maintenance for a care home management software company, through Oh Blimey Marketing Agency.",
    tags: ["WordPress"],
    cat: "Websites",
  },
];

// ---------------------------------------------------------------------------
// Mockups. Glory's exported files live in /public/projects/<assets>/ and are
// the masters: serve them through next/image and never resize them by hand.
// ---------------------------------------------------------------------------

/** A screen in the case study's "Inside the app" strip. */
export type Screen = {
  /** Served path of the desktop (or, for phone-only projects, the main) shot. */
  src: string;
  title: string;
  /** Only where Glory wrote one in the copy doc. */
  caption?: string;
  /** A phone shot shown beside the screen, where one exists. */
  phone?: string;
  /** A tall full-page export that needs a scrolling frame, not squashing. */
  tall?: boolean;
  /** Phone-shaped, so it gets a phone frame rather than a browser one. */
  phoneOnly?: boolean;
};

const dir = (p: Project, file: string) => `/projects/${p.assets}/${file}`;

/** The cover for a given slot, or null where Glory has no mockups yet. */
export const cover = (
  p: Project,
  slot: "home" | "work" | "hero"
): string | null => {
  if (!p.assets) return null;
  // Dance & activities has no cover files — it uses its three phones instead.
  if (p.slug === "dance-and-activity-tracking") return null;
  const name = {
    home: "cover-home-16x10-transparent.png",
    work: "cover-work-4x3-transparent.png",
    hero: "cover-hero-2x1-transparent.png",
  }[slot];
  return dir(p, name);
};

/** The three phones used in place of a cover for Dance & activities. */
export const DANCE_PHONES = ["dance", "history", "lap"].map(
  (n) => `/projects/dance-and-activities/${n}-front.png`
);

/** The tilted versions, for the scroll drift on the Dance case study. */
export const DANCE_TILTS = ["dance", "history", "lap"].map(
  (n) => `/projects/dance-and-activities/${n}-tilt.png`
);

const IMPORTER_PHONE = "/projects/ai-program-importer-discover-mobile";

/** Screens for the case study strip, in order. Empty where there are none. */
export const screens = (p: Project): Screen[] => {
  switch (p.slug) {
    case "ai-program-importer":
      return [
        {
          src: dir(p, "01-upload-transparent.png"),
          title: "Upload anything",
          caption: "Coaches drag in the file they already have.",
        },
        { src: dir(p, "02-reading-transparent.png"), title: "Reading" },
        {
          src: dir(p, "03-review-matches-transparent.png"),
          title: "Review matches",
          caption: "Every week, exercise and set, matched to the library.",
        },
        { src: dir(p, "04-program-builder-transparent.png"), title: "Program builder" },
        { src: dir(p, "05-content-pages-transparent.png"), title: "Content pages" },
        {
          src: dir(p, "06-discover-transparent.png"),
          title: "Discover",
          phone: `${IMPORTER_PHONE}/discover-phone-01-transparent.png`,
        },
      ];
    case "workout-importer":
      return [
        { src: dir(p, "01-upload-transparent.png"), title: "Upload" },
        { src: dir(p, "02-map-exercises-transparent.png"), title: "Map exercises" },
        { src: dir(p, "03-submit-transparent.png"), title: "Submit" },
        { src: dir(p, "04-import-complete-transparent.png"), title: "Import complete" },
      ];
    case "ai-exercise-matching":
      return [
        { src: dir(p, "01-consolidated-mappings-transparent.png"), title: "Consolidated mappings" },
        { src: dir(p, "02-caliber-mappings-transparent.png"), title: "Caliber mappings" },
        { src: dir(p, "03-ai-suggestions-transparent.png"), title: "AI suggestions" },
      ];
    case "real-estate-simulator":
      return [
        { src: dir(p, "01-landing-transparent.png"), title: "Landing" },
        { src: dir(p, "02-dashboard-transparent.png"), title: "Dashboard" },
        { src: dir(p, "03-simulation-type-transparent.png"), title: "Simulation type" },
        { src: dir(p, "04-financial-details-transparent.png"), title: "Financial details" },
        { src: dir(p, "05-simulation-results-transparent.png"), title: "Simulation results" },
        { src: dir(p, "06-saved-simulations-transparent.png"), title: "Saved simulations" },
      ];
    case "saas-pricing-calculator":
      return [
        { src: dir(p, "01-start-transparent.png"), title: "Start" },
        { src: dir(p, "02-price-questions-transparent.png"), title: "Price questions" },
        { src: dir(p, "03-pricing-results-transparent.png"), title: "Pricing results" },
        { src: dir(p, "04-price-sensitivity-chart-transparent.png"), title: "Price sensitivity chart" },
        { src: dir(p, "05-email-signup-transparent.png"), title: "Email signup" },
      ];
    case "lead-gen-quiz":
      return [
        { src: dir(p, "01-quiz-question-transparent.png"), title: "Quiz question" },
        { src: dir(p, "02-diagnostic-results-transparent.png"), title: "Diagnostic results" },
        // A 1920x2226 full-page export: show it scrolling, not squashed.
        { src: dir(p, "03-biggest-wins-transparent.png"), title: "Biggest wins", tall: true },
      ];
    case "orygoai-auth":
      return [
        { src: dir(p, "01-sign-in-transparent.png"), title: "Sign in" },
        { src: dir(p, "02-sign-in-filled-transparent.png"), title: "Sign in filled" },
        { src: dir(p, "03-home-transparent.png"), title: "Home" },
      ];
    case "dance-and-activity-tracking":
      // Phone screens only. The cards and hero use the front views; the strip
      // uses the tilted ones, which drift in as you reach it.
      return [
        { src: dir(p, "dance-tilt.png"), title: "Dance", phoneOnly: true },
        { src: dir(p, "history-tilt.png"), title: "History", phoneOnly: true },
        { src: dir(p, "lap-tilt.png"), title: "Lap", phoneOnly: true },
      ];
    default:
      return [];
  }
};

/** The Discover scroll video, shown inside a phone frame on the importer. */
export const DISCOVER_VIDEO = {
  webm: `${IMPORTER_PHONE}/discover-phone-scroll-transparent.webm`,
  mp4: `${IMPORTER_PHONE}/discover-phone-scroll.mp4`,
  poster: `${IMPORTER_PHONE}/discover-phone-01-transparent.png`,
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
