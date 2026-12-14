// Case study copy for every project page.
//
// Every string here is Glory's approved text from copy/case-studies.md (and,
// for the AI Program Importer, copy/site-copy-final.md). Client quotes are real
// reviews: never reword them.

export type Fact = [label: string, value: string];
export type Step = { n: string; h: string; p: string };
/** A big value with its label, used by "At a glance" and the result numbers. */
export type Stat = { b: string; s: string };

export type CaseStudy = {
  /** The plum eyebrow above the title. */
  label: string;
  title: string;
  line: string;
  facts: Fact[];
  problem: string;
  whatIDid: string;
  steps: Step[];
  glance: Stat[];
  /** A small line under the "At a glance" card, where the copy has one. */
  glanceNote?: string;
  /** Only the AI Program Importer has a pull quote. */
  pullQuote?: string;
  /** Left out where the copy says "no numbers row". */
  resultNumbers?: Stat[];
  resultLine: string;
  /** Left out where the copy says "no quote". */
  quote?: { text: string; name: string; org?: string };
};

export const CASE_STUDIES: Record<string, CaseStudy> = {
  "ai-program-importer": {
    label: "Case study · AI tool",
    title: "AI Program Importer",
    line: "Coaches or users upload a training plan in any format. The importer reads it page by page and builds the program for them.",
    facts: [
      ["Client", "JustGains"],
      ["Role", "Design + build"],
      ["Stack", "AI vision, C#, React"],
      ["Result", "70+ programs imported"],
    ],
    problem:
      "Coaches or users keep their training plans as PDFs, plain text and spreadsheets, each laid out their own way. Typing one into the app by hand could take hours, sometimes days.",
    whatIDid:
      "I designed and built an importer that treats every plan the way a person would. Each page becomes an image, AI reads it, and every exercise, set and rep is mapped into a real program inside JustGains.",
    steps: [
      { n: "1", h: "Upload", p: "The coach drops in a PDF, text or CSV. No templates." },
      {
        n: "2",
        h: "Read",
        p: "For PDFs, each page becomes an image that AI vision reads, tables and all. For CSVs, each cell is read and AI makes sense of it. For text, AI reads it and makes sense of it.",
      },
      {
        n: "3",
        h: "Map",
        p: "Exercises, sets and reps are shaped into a JustGains program, then matched to the JustGains exercise library.",
      },
      { n: "4", h: "Ready", p: "A complete program appears, ready to assign and use." },
    ],
    glance: [
      { b: "70+", s: "programs imported" },
      { b: "Fewer", s: "manual checks needed" },
    ],
    glanceNote: "Still improving today.",
    pullQuote:
      "Typing one plan into the app took hours, sometimes days. Now it\u2019s one upload.",
    resultNumbers: [
      { b: "70+", s: "Programs imported" },
      { b: "Hours \u2192 one upload", s: "Per program" },
      { b: "Fewer", s: "Manual checks" },
    ],
    resultLine:
      "Adding coaches\u2019 and creators\u2019 programs to the app is now faster and more accurate than doing it by hand, because the importer balances AI with fixed, predictable rules.",
    quote: {
      text: "Out of 10+ devs I've had work on this project, she was the only one who got up and running without help.",
      name: "James Greene",
      org: "JustGains",
    },
  },

  "workout-importer": {
    label: "Case study · Data + AI",
    title: "Workout Importer",
    line: "People bring their whole workout history over from other fitness apps, so switching to JustGains costs them nothing.",
    facts: [
      ["Client", "JustGains"],
      ["Role", "Build + ongoing upkeep"],
      ["Stack", "C#, React"],
      ["Result", "Thousands of workouts imported"],
    ],
    problem:
      "People don't switch fitness apps lightly. Years of workouts, sets and personal bests live in their old app, and starting from zero feels like losing all that progress.",
    whatIDid:
      "I built most of the importer and I look after it today, fixing and expanding it as more apps are added. It reads each app's export, matches every exercise to the JustGains library and brings the whole history over intact.",
    steps: [
      { n: "1", h: "Pick the app", p: "Strong, Hevy, FitBod, StrengthLog or Caliber." },
      { n: "2", h: "Upload", p: "Drop in the app's export file." },
      {
        n: "3",
        h: "Match",
        p: "Exercises match to the JustGains library on their own. The few that don't are shown to pick by hand.",
      },
      { n: "4", h: "Import", p: "Every workout, set and weight lands in JustGains." },
    ],
    glance: [
      { b: "5", s: "apps supported" },
      { b: "3", s: "simple steps" },
      { b: "Thousands", s: "of workouts imported" },
    ],
    resultNumbers: [
      { b: "5", s: "Apps" },
      { b: "Full history", s: "Kept" },
      { b: "Thousands", s: "Of workouts imported" },
    ],
    resultLine:
      "Switching to JustGains no longer means starting over. People keep every workout they ever logged.",
    quote: {
      text: "Out of 10+ devs I've had work on this project, she was the only one who got up and running without help.",
      name: "James Greene",
      org: "JustGains",
    },
  },

  "activity-tracking": {
    label: "Case study · Feature",
    title: "Activity tracking",
    line: "Lets people track the activities that aren't sets and reps, from dance and swimming to gymnastics and basketball, and share them with their squad.",
    facts: [
      ["Client", "JustGains"],
      ["Role", "Design + build"],
      ["Stack", "C#, React, Mobile"],
      ["Result", "20+ activities to track"],
    ],
    problem:
      "JustGains was built around the gym: sets, reps and weights. A dance class, a swim or a basketball game didn't fit anywhere, so a lot of real training went untracked.",
    whatIDid:
      "I designed and built activity tracking. You pick what you're doing, record the session as it happens, add where it was and what kind of session it was, and save it. If you choose, it shows up on your feed for your squad to see.",
    steps: [
      {
        n: "1",
        h: "Pick an activity",
        p: "Browse or search 20+ activities, from dance and gymnastics to swimming and yoga.",
      },
      {
        n: "2",
        h: "Record it live",
        p: "A timer runs while you move, keeps going in the background, and lets you tag moments.",
      },
      {
        n: "3",
        h: "Log the details",
        p: "Add the place, the session type, how hard it felt, photos and notes.",
      },
      {
        n: "4",
        h: "Look back and share",
        p: "Every session is saved to your history, and can show on your feed.",
      },
    ],
    glance: [
      { b: "20+", s: "activities" },
      { b: "Hundreds", s: "of sessions logged" },
      { b: "Feed", s: "sharing built in" },
    ],
    resultNumbers: [
      { b: "20+", s: "Sports and activities can be tracked" },
      { b: "Hundreds", s: "Of sessions logged" },
    ],
    resultLine:
      "Dancers and athletes can finally count the work that doesn't happen under a barbell.",
  },

  "ai-exercise-matching": {
    label: "Case study · AI",
    title: "AI exercise matching",
    line: "Matches exercises from other fitness apps to the JustGains library, even when every app names them differently.",
    facts: [
      ["Client", "JustGains"],
      ["Role", "Design + build"],
      ["Stack", "LLMs, matching, C#"],
      ["Result", "Thousands of exercises matched"],
    ],
    problem:
      "Every fitness app names its exercises its own way. \u201c45\u00b0 incline dumbbell press\u201d in one app is something slightly different in the next. For the Workout Importer to work, each of those names has to point to the right exercise in JustGains. With hundreds to thousands of exercises per app, matching them by hand is slow and tedious, so AI matching makes adding a new app to the importer much easier.",
    whatIDid:
      "I built a matching tool that pulls every exercise from five competitor apps into one list, suggests a JustGains match for each with a confidence score, and lets the team accept matches a row at a time, a page at a time, or for an entire competitor library at once.",
    steps: [
      {
        n: "1",
        h: "Gather",
        p: "Exercises from Strong, Hevy, FitBod, StrengthLog and Caliber in one table.",
      },
      { n: "2", h: "Spot gaps", p: "Missing and unmatched exercises are flagged." },
      {
        n: "3",
        h: "Suggest",
        p: "AI suggests the best JustGains match, with a confidence score.",
      },
      {
        n: "4",
        h: "Accept",
        p: "The team accepts, changes or auto-matches a whole page or an entire competitor library.",
      },
    ],
    glance: [
      { b: "Thousands", s: "of exercises matched" },
      { b: "5", s: "competitor apps" },
      { b: "Confidence", s: "score on every match" },
    ],
    resultNumbers: [
      { b: "Thousands", s: "Of exercises matched" },
      { b: "5", s: "Competitor apps" },
      { b: "Whole libraries", s: "In one click" },
    ],
    resultLine:
      "Imports land on the right exercises, so people's history makes sense the moment it arrives.",
  },

  "real-estate-simulator": {
    label: "Case study · Web app",
    title: "Real Estate Simulator",
    line: "Property investors enter a property's numbers and see cash flow, returns and refinancing play out year by year.",
    facts: [
      ["Client", "Philippe Tinawi"],
      ["Role", "Design + full build"],
      ["Stack", "Next.js, Supabase, TypeScript"],
      ["Result", "47 formulas, 46 test files"],
    ],
    problem:
      "Deciding whether a property is worth buying means running a lot of numbers: mortgage, taxes, vacancy, rent growth, repairs. Doing it in a spreadsheet is slow, easy to break, and hard to compare across prices and interest rates.",
    whatIDid:
      "I designed and built the whole web app, from the financial engine to the final screens. The maths lives in small, tested modules, so every result can be trusted, and investors can save, reopen and export their simulations.",
    steps: [
      {
        n: "1",
        h: "Choose a scenario",
        p: "One property, a comparison, or a refinance.",
      },
      {
        n: "2",
        h: "Enter the numbers",
        p: "Several buy prices, rents and interest rates if you like. Each combination runs as its own scenario.",
      },
      {
        n: "3",
        h: "See the results",
        p: "Cash flow, cash-on-cash return, break-even and total return, year by year.",
      },
      {
        n: "4",
        h: "Save and share",
        p: "Keep simulations to reopen later, or export them to PDF or CSV.",
      },
    ],
    glance: [
      { b: "47", s: "formulas" },
      { b: "46", s: "test files" },
      { b: "PDF + CSV", s: "exports" },
    ],
    resultNumbers: [
      { b: "47", s: "Formulas" },
      { b: "46", s: "Test files" },
      { b: "3", s: "Scenario types" },
    ],
    resultLine:
      "Investors get answers in minutes instead of an afternoon in a spreadsheet, and every number is backed by a tested formula.",
    quote: {
      text: "The quality of the web app delivered exceeded expectations.",
      name: "Philippe Tinawi",
    },
  },

  "saas-pricing-calculator": {
    label: "Case study · Calculator",
    title: "SaaS Pricing Calculator",
    line: "Helps SaaS founders find the right price, using the Van Westendorp method and live charts.",
    facts: [
      ["Client", "Oh Blimey"],
      ["Role", "Full build"],
      ["Stack", "JavaScript, Chart.js, Squarespace"],
      ["Result", "A clear price range in 4 questions"],
    ],
    problem:
      "Most SaaS founders guess their price. The Van Westendorp method gives a real answer, but working it out by hand means a spreadsheet full of curves most founders won't build.",
    whatIDid:
      "I built an interactive calculator inside the agency's Squarespace site. Founders answer four questions, and it works out the price range their users are happy to pay, with a chart that shows why.",
    steps: [
      { n: "1", h: "Start", p: "Add your website and pick a currency." },
      {
        n: "2",
        h: "Answer",
        p: "Four price questions, from \u201ctoo cheap\u201d to \u201ctoo expensive\u201d, plus how many users you asked.",
      },
      {
        n: "3",
        h: "Get your range",
        p: "The calculator finds the acceptable price range.",
      },
      {
        n: "4",
        h: "See the chart",
        p: "A live price sensitivity chart shows where the answers cross.",
      },
    ],
    glance: [
      { b: "4", s: "questions" },
      { b: "1", s: "clear price range" },
      { b: "Live", s: "chart" },
    ],
    // The copy says: no numbers row on this page.
    resultLine:
      "A free tool that gives founders a real answer and brings the agency new leads at the same time.",
    quote: {
      text: "She took initiative, she was hugely communicative, and a pleasure to work with.",
      name: "Lucy Heskins",
      org: "Oh Blimey",
    },
  },

  "lead-gen-quiz": {
    label: "Case study · Interactive tool",
    title: "Lead-gen quiz",
    line: "A quiz that guides visitors to the right product and sends every answer straight to the sales team.",
    facts: [
      ["Client", "Backlight"],
      ["Role", "Build + result page design"],
      ["Stack", "JavaScript, Google Sheets, HubSpot"],
      ["Result", "1,500+ leads collected"],
    ],
    problem:
      "Backlight's visitors didn't always know whether they needed a media asset management tool, and the sales team had no easy way to see who was a good fit.",
    whatIDid:
      "I built a 14-question quiz from their stock assets and designed a new results page with them in Figma. Each visitor gets a tailored diagnosis, and every answer goes to a Google Sheet for the sales team.",
    steps: [
      {
        n: "1",
        h: "Answer",
        p: "Visitors go through 14 quick questions, with a progress bar.",
      },
      { n: "2", h: "Get a diagnosis", p: "The answers decide which result they see." },
      {
        n: "3",
        h: "See the wins",
        p: "The results page lists what the product would improve for them.",
      },
      {
        n: "4",
        h: "Follow up",
        p: "Answers land in a Google Sheet, ready for sales.",
      },
    ],
    glance: [
      { b: "14", s: "questions" },
      { b: "Tailored", s: "results" },
      { b: "1,500+", s: "leads collected" },
    ],
    resultNumbers: [
      { b: "14", s: "Questions" },
      { b: "Tailored", s: "Results" },
      { b: "1,500+", s: "Leads collected" },
    ],
    resultLine:
      "Visitors learn something useful about their own setup, and sales knows who to talk to next.",
    quote: {
      text: "Glory is very responsive, quick to resolve feedback, and ready to answer all the little unexpected questions that pop up along the way.",
      name: "Steve Ferris",
      org: "Backlight",
    },
  },

  "orygoai-auth": {
    label: "Case study · Web app",
    title: "Authentication",
    line: "Secure sign-up and login for an AI platform, plugged into an existing Next.js and Python app.",
    facts: [
      ["Client", "OrygoAI"],
      ["Role", "Authentication build"],
      ["Stack", "Logto, Next.js, FastAPI"],
      ["Result", "Sign-in with email, Google or GitHub"],
    ],
    problem:
      "OrygoAI's AI platform was already running, but it needed proper accounts: a safe way for people to sign up, sign in and get back in when they forget a password.",
    whatIDid:
      "I set up Logto and connected it to the existing Next.js front end and Python (FastAPI) back end, working alongside the team's lead developer. People can sign in with email and password, or with Google or GitHub.",
    steps: [
      {
        n: "1",
        h: "Sign up or sign in",
        p: "Email and password, or one click with Google or GitHub.",
      },
      {
        n: "2",
        h: "Stay safe",
        p: "Password reset and account creation are built in.",
      },
      { n: "3", h: "Protected app", p: "Only signed-in people reach the app." },
      {
        n: "4",
        h: "Straight in",
        p: "After signing in, people land where they can start searching.",
      },
    ],
    glance: [
      { b: "3", s: "ways to sign in" },
      { b: "Next.js + FastAPI", s: "connected" },
      { b: "Live", s: "built inside a live product" },
    ],
    resultNumbers: [
      { b: "3", s: "Sign-in options" },
      { b: "2", s: "Codebases connected" },
      { b: "Live", s: "Product" },
    ],
    resultLine:
      "OrygoAI got secure accounts without pausing the product, and people can sign in the way they prefer.",
    quote: {
      text: "Glory is a great developer and an amazing professional. I 100% recommend her.",
      name: "Davide Petruzzi",
      org: "OrygoAI",
    },
  },
};
