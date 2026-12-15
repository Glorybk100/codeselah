/** The "Inside the app" rows, in order, with the captions from the copy. */
export type Screen = {
  src: string;
  title: string;
  caption: string;
  /** Row 06 of the importer: the Discover phone sits beside the web screen. */
  discover?: boolean;
  /** A very tall full-page export: it scrolls inside its panel. */
  tall?: boolean;
};

export const SCREENS: Record<string, Screen[]> = {
  "ai-program-importer": [
    { src: "/projects-trim/ai-program-importer/01-upload.png", title: "Upload anything", caption: "Coaches drag in the file they already have: PDF, spreadsheet, doc or pasted text." },
    { src: "/projects-trim/ai-program-importer/02-reading.png", title: "AI reads it", caption: "Each page is read, even scanned ones, and turned into weeks, days and exercises." },
    { src: "/projects-trim/ai-program-importer/03-review-matches.png", title: "Review the matches", caption: "Every exercise is matched to the library. Anything unsure is flagged for a quick look." },
    { src: "/projects-trim/ai-program-importer/04-program-builder.png", title: "Fine-tune and publish", caption: "The finished program opens in the builder, ready to tweak before it goes live." },
    { src: "/projects-trim/ai-program-importer/05-content-pages.png", title: "The written parts too", caption: "Guides and notes from the plan come in as pages, so nothing from the original is lost." },
    { src: "/projects-trim/ai-program-importer/06-discover.png", title: "Live in the app", caption: "The program shows up on Discover in the JustGains app, ready for clients to start.", discover: true },
  ],
  "workout-importer": [
    { src: "/projects-trim/workout-importer/01-upload.png", title: "Pick your old app", caption: "Bring your history over from Strong, Hevy, FitBod, StrengthLog or Caliber. Drop in the export file and go." },
    { src: "/projects-trim/workout-importer/02-map-exercises.png", title: "Match the leftovers", caption: "Most exercises match on their own. The few that don't are listed, so you pick the right one in a tap." },
    { src: "/projects-trim/workout-importer/03-submit.png", title: "Check before you import", caption: "See exactly what's coming in (here, 186 exercises and 2,710 sets) before you press Import." },
    { src: "/projects-trim/workout-importer/04-import-complete.png", title: "All moved over", caption: "Every workout, set and weight lands in JustGains, with a clear summary at the end." },
  ],
  "activity-tracking": [
    { src: "/projects-trim/activity-tracking/01-all-activities.png", title: "Every activity in one place", caption: "Search or browse dance, gymnastics, water sports, yoga and more, with your recent ones at the top." },
    { src: "/projects-trim/activity-tracking/02-pick-dance-style.png", title: "Pick your style", caption: "For dance, choose one style or a few, from Hip Hop to K-Pop." },
    { src: "/projects-trim/activity-tracking/03-record-live.png", title: "Record it live", caption: "The timer keeps running in the background. Tag a moment, pause, or finish." },
    { src: "/projects-trim/activity-tracking/04-hands-free-laps.png", title: "Hands-free laps", caption: "Say “lap”, “time” or “set” and it logs one, so you never stop to tap the screen." },
    { src: "/projects-trim/activity-tracking/05-wrap-up.png", title: "Wrap it up", caption: "Add where it was, what kind of session it was, and how hard it felt." },
    { src: "/projects-trim/activity-tracking/06-photos-and-notes.png", title: "Make it yours", caption: "Add photos, a short video and notes, then choose what to share." },
    { src: "/projects-trim/activity-tracking/07-history.png", title: "Every session saved", caption: "Your history keeps each session, with totals for the week and all time." },
    { src: "/projects-trim/activity-tracking/08-feed.png", title: "Share with your squad", caption: "If you choose, the session shows on your feed with its time and effort." },
  ],
  "ai-exercise-matching": [
    { src: "/projects-trim/ai-exercise-matching/01-consolidated-mappings.png", title: "One list from every app", caption: "Exercises from Strong, Hevy, FitBod, StrengthLog and Caliber in one table, with the gaps flagged." },
    { src: "/projects-trim/ai-exercise-matching/02-caliber-mappings.png", title: "AI suggests the match", caption: "Each exercise gets a suggested JustGains match with a confidence score, ready to accept or change." },
    { src: "/projects-trim/ai-exercise-matching/03-ai-suggestions.png", title: "A page or a whole library in one click", caption: "Auto-match a page or an entire library at once, then check only the ones that need a second look." },
  ],
  "real-estate-simulator": [
    { src: "/projects-trim/real-estate-simulator/01-landing.png", title: "Start with one click", caption: "A clear landing page that gets investors straight into their first simulation." },
    { src: "/projects-trim/real-estate-simulator/02-dashboard.png", title: "Your dashboard", caption: "Recent simulations, quick actions and a how-to guide, all on one screen." },
    { src: "/projects-trim/real-estate-simulator/03-simulation-type.png", title: "Choose your scenario", caption: "One property, a side-by-side comparison, or a refinance. Each one runs different maths." },
    { src: "/projects-trim/real-estate-simulator/04-financial-details.png", title: "Fill in the numbers", caption: "Mortgage, taxes, rent growth, vacancy and more, each with a short tip explaining it." },
    { src: "/projects-trim/real-estate-simulator/05-simulation-results.png", title: "See the results", caption: "Cash flow, break-even and returns year by year, worked out from 47 formulas." },
    { src: "/projects-trim/real-estate-simulator/06-saved-simulations.png", title: "Keep every simulation", caption: "Save, search, sort and export your simulations to come back to later." },
  ],
  "saas-pricing-calculator": [
    { src: "/projects-trim/saas-pricing-calculator/01-start.png", title: "Start in seconds", caption: "Add your website and pick a currency. That's all it needs to begin." },
    { src: "/projects-trim/saas-pricing-calculator/02-price-questions.png", title: "Four simple questions", caption: "At what price does your product feel too cheap, a bargain, expensive, or too expensive? Add the answers you collected from users." },
    { src: "/projects-trim/saas-pricing-calculator/03-pricing-results.png", title: "Your price range", caption: "The calculator gives you the range your users are happy to pay (here, £36.67 to £55.71)." },
    { src: "/projects-trim/saas-pricing-calculator/04-price-sensitivity-chart.png", title: "The chart behind it", caption: "A price sensitivity chart shows where the four answers cross, so the range is easy to trust." },
    { src: "/projects-trim/saas-pricing-calculator/05-email-signup.png", title: "Get the full guide", caption: "Visitors can sign up for a pricing guide, which turns the tool into a source of leads." },
  ],
  "lead-gen-quiz": [
    { src: "/projects-trim/lead-gen-quiz/01-quiz-question.png", title: "One question at a time", caption: "A 14-question quiz about how a team handles its media, with a progress bar so it never feels long." },
    { src: "/projects-trim/lead-gen-quiz/02-diagnostic-results.png", title: "A personal diagnosis", caption: "The answers turn into a short, tailored result about the team's media setup." },
    { src: "/projects-trim/lead-gen-quiz/03-biggest-wins.png", title: "The wins, spelled out", caption: "Based on the answers, the page lists what the product would improve for them, then invites them to a free trial.", tall: true },
  ],
  "orygoai-auth": [
    { src: "/projects-trim/orygoai-auth/01-sign-in.png", title: "Sign in your way", caption: "Email and password, or one click with Google or GitHub." },
    { src: "/projects-trim/orygoai-auth/02-sign-in-filled.png", title: "Clear, simple forms", caption: "Labels that stay visible, plus password reset and account creation in the same place." },
    { src: "/projects-trim/orygoai-auth/03-home.png", title: "Straight into the app", caption: "Once signed in, people land right where they can start searching." },
  ],
  codeselah: [
    { src: "/projects-trim/codeselah/01-home-hero.png", title: "The first thing you see", caption: "A full-width name, my photo cut into the type, and one line that says who I build for." },
    { src: "/projects-trim/codeselah/02-selected-work.png", title: "Work that leads with the outcome", caption: "Each project shows the result first, then the stack, then a way in." },
    { src: "/projects-trim/codeselah/03-work-page.png", title: "Everything, filterable", caption: "All eleven projects in one grid, filtered by the kind of work." },
    { src: "/projects-trim/codeselah/04-about.png", title: "The person behind it", caption: "The about page opens with a photo and the parts of me that aren't code." },
    { src: "/projects-trim/codeselah/05-how-i-work.png", title: "How working together goes", caption: "Four steps from first message to launch, so nobody has to guess." },
    { src: "/projects-trim/codeselah/06-dance.png", title: "Dance, properly", caption: "Styles, favourite choreographers and the routines I've learned, with the real videos." },
    { src: "/projects-trim/codeselah/07-off-screen.png", title: "Off the keyboard", caption: "Books, languages and K-dramas, on a shelf and three cards rather than a wall of text." },
  ],
  talenttent: [
    { src: "/projects-trim/talenttent/01-hero.png", title: "The hero", caption: "Big type, a single clear promise and two ways in." },
    { src: "/projects-trim/talenttent/02-problems.png", title: "Problems in four columns", caption: "Each column names a hiring problem and answers it in two short paragraphs." },
    { src: "/projects-trim/talenttent/03-outcomes.png", title: "Outcomes, then a statement", caption: "Three highlighted outcomes above one wide line about the industries they serve." },
    { src: "/projects-trim/talenttent/04-sectors.png", title: "Sector cards", caption: "An illustration, a sector and the roles they recruit for, three across." },
    { src: "/projects-trim/talenttent/05-case-study.png", title: "A case study with a quote", caption: "A client quote beside an illustration, with a link through to the full story." },
    { src: "/projects-trim/talenttent/06-footer.png", title: "The footer", caption: "Links, contact details and the REC membership badge." },
  ],
  syncurio: [
    { src: "/projects-trim/syncurio/01-hero.png", title: "The hero", caption: "One promise, one supporting line and one button." },
    { src: "/projects-trim/syncurio/02-problem.png", title: "The problem, in their words", caption: "Short lines about where the time goes, beside a photo in the brand's hexagon shape." },
    { src: "/projects-trim/syncurio/03-features.png", title: "Six features", caption: "A card each for rostering, payroll, time and attendance, absence, compliance and support." },
    { src: "/projects-trim/syncurio/04-impact.png", title: "The results table", caption: "What changed on the left, the result on the right." },
    { src: "/projects-trim/syncurio/05-demo.png", title: "Book a demo", caption: "A dark panel with three ways to get in touch and three reasons to bother." },
    { src: "/projects-trim/syncurio/06-faqs.png", title: "FAQs", caption: "The questions a care home manager actually asks, answered plainly." },
  ],
};

/**
 * Projects whose screenshots are phone-shaped (portrait). In the "Inside the
 * app" layout these sit centred on their panel at a phone width, rather than
 * filling it like a web screenshot.
 */
export const PHONE_ONLY = new Set(["activity-tracking"]);
