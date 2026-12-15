# Case study pages: final copy (approved by Glory, 2026-12-13)

Every project detail page uses the same layout as the AI Program Importer page:
Hero (label, title, line, facts card) → 01 The problem → 02 What I did → 03 How it works → 04 At a glance → 05 Inside the app (one row per screen) → 06 The result (numbers, line, quote, next project).
Use the text word for word. Quotes are real client reviews: never change them.

Page order and "Next project" chain:
AI Program Importer → Workout Importer → Activity tracking → AI exercise matching → Real Estate Simulator → SaaS Pricing Calculator → Lead-gen quiz (Backlight) → Authentication (OrygoAI) → codeselah.com

---

## 1. AI Program Importer
Hero, 01–04 and 06: exactly as in `copy/site-copy-final.md` ("Case study: AI Program Importer").
Change: section 05 is now rows (drop the line "Scroll sideways to see each screen on desktop and phone") and uses these 6 captions, one per screen in `public/projects-trim/ai-program-importer/`:

1. **Upload anything.** Coaches drag in the file they already have: PDF, spreadsheet, doc or pasted text. (`01-upload.png`)
2. **AI reads it.** Each page is read, even scanned ones, and turned into weeks, days and exercises. (`02-reading.png`)
3. **Review the matches.** Every exercise is matched to the library. Anything unsure is flagged for a quick look. (`03-review-matches.png`)
4. **Fine-tune and publish.** The finished program opens in the builder, ready to tweak before it goes live. (`04-program-builder.png`)
5. **The written parts too.** Guides and notes from the plan come in as pages, so nothing from the original is lost. (`05-content-pages.png`)
6. **Live in the app.** The program shows up on Discover in the JustGains app, ready for clients to start. (`06-discover.png` + phone `ai-program-importer-discover-mobile/discover-phone-01.png` beside it; the scroll video can replace the still phone)

---

## 2. Workout Importer
**Hero**
- Label: CASE STUDY · DATA + AI
- Title: Workout Importer
- Line: People bring their whole workout history over from other fitness apps, so switching to JustGains costs them nothing.
- Facts card: Client: JustGains · Role: Build + ongoing upkeep · Stack: C#, React · Result: Thousands of workouts imported

**01 The problem:** People don't switch fitness apps lightly. Years of workouts, sets and personal bests live in their old app, and starting from zero feels like losing all that progress.

**02 What I did:** I built most of the importer and I look after it today, fixing and expanding it as more apps are added. It reads each app's export, matches every exercise to the JustGains library and brings the whole history over intact.

**03 How it works**
1. **Pick the app:** Strong, Hevy, FitBod, StrengthLog or Caliber.
2. **Upload:** Drop in the app's export file.
3. **Match:** Exercises match to the JustGains library on their own. The few that don't are shown to pick by hand.
4. **Import:** Every workout, set and weight lands in JustGains.

**04 At a glance:** **5** apps supported · **3** simple steps · **Thousands** of workouts imported

**05 Inside the app** (`public/projects-trim/workout-importer/`)
1. **Pick your old app.** Bring your history over from Strong, Hevy, FitBod, StrengthLog or Caliber. Drop in the export file and go. (`01-upload.png`)
2. **Match the leftovers.** Most exercises match on their own. The few that don't are listed, so you pick the right one in a tap. (`02-map-exercises.png`)
3. **Check before you import.** See exactly what's coming in (here, 186 exercises and 2,710 sets) before you press Import. (`03-submit.png`)
4. **All moved over.** Every workout, set and weight lands in JustGains, with a clear summary at the end. (`04-import-complete.png`)

**06 The result**
- Numbers: **5** apps · **Full history** kept · **Thousands** of workouts imported
- Line: Switching to JustGains no longer means starting over. People keep every workout they ever logged.
- Quote: "Out of 10+ devs I've had work on this project, she was the only one who got up and running without help." James Greene, JustGains
- Next project: Activity tracking →

---

## 3. Activity tracking
(Renamed from "Dance & activity tracking" everywhere: Work card, filters, URLs, next-project links. Suggested slug: `/work/activity-tracking`.)

Work page card line (replaces the old one): Lets people track the activities that aren't sets and reps, from dance and swimming to gymnastics and basketball. Tags: C# · React · Mobile. Type: Feature · 2026.

**Hero**
- Label: CASE STUDY · FEATURE
- Title: Activity tracking
- Line: Lets people track the activities that aren't sets and reps, from dance and swimming to gymnastics and basketball, and share them with their squad.
- Facts card: Client: JustGains · Role: Design + build · Stack: C#, React, Mobile · Result: 20+ activities to track

**01 The problem:** JustGains was built around the gym: sets, reps and weights. A dance class, a swim or a basketball game didn't fit anywhere, so a lot of real training went untracked.

**02 What I did:** I designed and built activity tracking. You pick what you're doing, record the session as it happens, add where it was and what kind of session it was, and save it. If you choose, it shows up on your feed for your squad to see.

**03 How it works**
1. **Pick an activity:** Browse or search 20+ activities, from dance and gymnastics to swimming and yoga.
2. **Record it live:** A timer runs while you move, keeps going in the background, and lets you tag moments.
3. **Log the details:** Add the place, the session type, how hard it felt, photos and notes.
4. **Look back and share:** Every session is saved to your history, and can show on your feed.

**04 At a glance:** **20+** activities · **Hundreds** of sessions logged · **Feed** sharing built in

**05 Inside the app** (`public/projects-trim/activity-tracking/`, phone screens only: show them as phones in one panel, 4 per row on laptop (2 rows); 2 per row or a swipeable row on phone; caption under each)
1. **Every activity in one place.** Search or browse dance, gymnastics, water sports, yoga and more, with your recent ones at the top. (`01-all-activities.png`)
2. **Pick your style.** For dance, choose one style or a few, from Hip Hop to K-Pop. (`02-pick-dance-style.png`)
3. **Record it live.** The timer keeps running in the background. Tag a moment, pause, or finish. (`03-record-live.png`)
4. **Hands-free laps.** Say "lap", "time" or "set" and it logs one, so you never stop to tap the screen. (`04-hands-free-laps.png`)
5. **Wrap it up.** Add where it was, what kind of session it was, and how hard it felt. (`05-wrap-up.png`)
6. **Make it yours.** Add photos, a short video and notes, then choose what to share. (`06-photos-and-notes.png`)
7. **Every session saved.** Your history keeps each session, with totals for the week and all time. (`07-history.png`)
8. **Share with your squad.** If you choose, the session shows on your feed with its time and effort. (`08-feed.png`)

**06 The result**
- Numbers: **20+** sports and activities can be tracked · **Hundreds** of sessions logged
- Line: Dancers and athletes can finally count the work that doesn't happen under a barbell.
- Quote: none (leave the quote block out).
- Next project: AI exercise matching →

---

## 4. AI exercise matching
**Hero**
- Label: CASE STUDY · AI
- Title: AI exercise matching
- Line: Matches exercises from other fitness apps to the JustGains library, even when every app names them differently.
- Facts card: Client: JustGains · Role: Design + build · Stack: LLMs, matching, C# · Result: Thousands of exercises matched

**01 The problem:** Every fitness app names its exercises its own way. "45° incline dumbbell press" in one app is something slightly different in the next. For the Workout Importer to work, each of those names has to point to the right exercise in JustGains. With hundreds to thousands of exercises per app, matching them by hand is slow and tedious, so AI matching makes adding a new app to the importer much easier.

**02 What I did:** I built a matching tool that pulls every exercise from five competitor apps into one list, suggests a JustGains match for each with a confidence score, and lets the team accept matches a row at a time, a page at a time, or for an entire competitor library at once.

**03 How it works**
1. **Gather:** Exercises from Strong, Hevy, FitBod, StrengthLog and Caliber in one table.
2. **Spot gaps:** Missing and unmatched exercises are flagged.
3. **Suggest:** AI suggests the best JustGains match, with a confidence score.
4. **Accept:** The team accepts, changes or auto-matches a whole page or an entire competitor library.

**04 At a glance:** **Thousands** of exercises matched · **5** competitor apps · **Confidence** score on every match

**05 Inside the app** (`public/projects-trim/ai-exercise-matching/`)
1. **One list from every app.** Exercises from Strong, Hevy, FitBod, StrengthLog and Caliber in one table, with the gaps flagged. (`01-consolidated-mappings.png`)
2. **AI suggests the match.** Each exercise gets a suggested JustGains match with a confidence score, ready to accept or change. (`02-caliber-mappings.png`)
3. **A page or a whole library in one click.** Auto-match a page or an entire library at once, then check only the ones that need a second look. (`03-ai-suggestions.png`)

**06 The result**
- Numbers: **Thousands** of exercises matched · **5** competitor apps · **Whole libraries** in one click
- Line: Imports land on the right exercises, so people's history makes sense the moment it arrives.
- Quote: none (leave the quote block out).
- Next project: Real Estate Simulator →

---

## 5. Real Estate Simulator
**Hero**
- Label: CASE STUDY · WEB APP
- Title: Real Estate Simulator
- Line: Property investors enter a property's numbers and see cash flow, returns and refinancing play out year by year.
- Facts card: Client: Philippe Tinawi · Role: Design + full build · Stack: Next.js, Supabase, TypeScript · Result: 47 formulas, 46 test files

**01 The problem:** Deciding whether a property is worth buying means running a lot of numbers: mortgage, taxes, vacancy, rent growth, repairs. Doing it in a spreadsheet is slow, easy to break, and hard to compare across prices and interest rates.

**02 What I did:** I designed and built the whole web app, from the financial engine to the final screens. The maths lives in small, tested modules, so every result can be trusted, and investors can save, reopen and export their simulations.

**03 How it works**
1. **Choose a scenario:** One property, a comparison, or a refinance.
2. **Enter the numbers:** Several buy prices, rents and interest rates if you like. Each combination runs as its own scenario.
3. **See the results:** Cash flow, cash-on-cash return, break-even and total return, year by year.
4. **Save and share:** Keep simulations to reopen later, or export them to PDF or CSV.

**04 At a glance:** **47** formulas · **46** test files · **PDF + CSV** exports

**05 Inside the app** (`public/projects-trim/real-estate-simulator/`)
1. **Start with one click.** A clear landing page that gets investors straight into their first simulation. (`01-landing.png`)
2. **Your dashboard.** Recent simulations, quick actions and a how-to guide, all on one screen. (`02-dashboard.png`)
3. **Choose your scenario.** One property, a side-by-side comparison, or a refinance. Each one runs different maths. (`03-simulation-type.png`)
4. **Fill in the numbers.** Mortgage, taxes, rent growth, vacancy and more, each with a short tip explaining it. (`04-financial-details.png`)
5. **See the results.** Cash flow, break-even and returns year by year, worked out from 47 formulas. (`05-simulation-results.png`)
6. **Keep every simulation.** Save, search, sort and export your simulations to come back to later. (`06-saved-simulations.png`)

**06 The result**
- Numbers: **47** formulas · **46** test files · **3** scenario types
- Line: Investors get answers in minutes instead of an afternoon in a spreadsheet, and every number is backed by a tested formula.
- Quote: "The quality of the web app delivered exceeded expectations." Philippe Tinawi
- Next project: SaaS Pricing Calculator →

---

## 6. SaaS Pricing Calculator
**Hero**
- Label: CASE STUDY · CALCULATOR
- Title: SaaS Pricing Calculator
- Line: Helps SaaS founders find the right price, using the Van Westendorp method and live charts.
- Facts card: Client: Oh Blimey · Role: Full build · Stack: JavaScript, Chart.js, Squarespace · Result: A clear price range in 4 questions

**01 The problem:** Most SaaS founders guess their price. The Van Westendorp method gives a real answer, but working it out by hand means a spreadsheet full of curves most founders won't build.

**02 What I did:** I built an interactive calculator inside the agency's Squarespace site. Founders answer four questions, and it works out the price range their users are happy to pay, with a chart that shows why.

**03 How it works**
1. **Start:** Add your website and pick a currency.
2. **Answer:** Four price questions, from "too cheap" to "too expensive", plus how many users you asked.
3. **Get your range:** The calculator finds the acceptable price range.
4. **See the chart:** A live price sensitivity chart shows where the answers cross.

**04 At a glance:** **4** questions · **1** clear price range · **Live** chart

**05 Inside the app** (`public/projects-trim/saas-pricing-calculator/`)
1. **Start in seconds.** Add your website and pick a currency. That's all it needs to begin. (`01-start.png`)
2. **Four simple questions.** At what price does your product feel too cheap, a bargain, expensive, or too expensive? Add the answers you collected from users. (`02-price-questions.png`)
3. **Your price range.** The calculator gives you the range your users are happy to pay (here, £36.67 to £55.71). (`03-pricing-results.png`)
4. **The chart behind it.** A price sensitivity chart shows where the four answers cross, so the range is easy to trust. (`04-price-sensitivity-chart.png`)
5. **Get the full guide.** Visitors can sign up for a pricing guide, which turns the tool into a source of leads. (`05-email-signup.png`)

**06 The result** (no numbers row on this page)
- Line: A free tool that gives founders a real answer and brings the agency new leads at the same time.
- Quote: "She took initiative, she was hugely communicative, and a pleasure to work with." Lucy Heskins, Oh Blimey
- Next project: Lead-gen quiz →

---

## 7. Lead-gen quiz (Backlight)
**Hero**
- Label: CASE STUDY · INTERACTIVE TOOL
- Title: Lead-gen quiz
- Line: A quiz that guides visitors to the right product and sends every answer straight to the sales team.
- Facts card: Client: Backlight · Role: Build + result page design · Stack: JavaScript, Google Sheets, HubSpot · Result: 1,500+ leads collected

**01 The problem:** Backlight's visitors didn't always know whether they needed a media asset management tool, and the sales team had no easy way to see who was a good fit.

**02 What I did:** I built a 14-question quiz from their stock assets and designed a new results page with them in Figma. Each visitor gets a tailored diagnosis, and every answer goes to a Google Sheet for the sales team.

**03 How it works**
1. **Answer:** Visitors go through 14 quick questions, with a progress bar.
2. **Get a diagnosis:** The answers decide which result they see.
3. **See the wins:** The results page lists what the product would improve for them.
4. **Follow up:** Answers land in a Google Sheet, ready for sales.

**04 At a glance:** **14** questions · **Tailored** results · **1,500+** leads collected

**05 Inside the app** (`public/projects-trim/lead-gen-quiz/`)
1. **One question at a time.** A 14-question quiz about how a team handles its media, with a progress bar so it never feels long. (`01-quiz-question.png`)
2. **A personal diagnosis.** The answers turn into a short, tailored result about the team's media setup. (`02-diagnostic-results.png`)
3. **The wins, spelled out.** Based on the answers, the page lists what the product would improve for them, then invites them to a free trial. (`03-biggest-wins.png`, tall: scroll inside the panel)

**06 The result**
- Numbers: **14** questions · **Tailored** results · **1,500+** leads collected
- Line: Visitors learn something useful about their own setup, and sales knows who to talk to next.
- Quote: "Glory is very responsive, quick to resolve feedback, and ready to answer all the little unexpected questions that pop up along the way." Steve Ferris, Backlight
- Next project: Authentication →

---

## 8. Authentication (OrygoAI)
**Hero**
- Label: CASE STUDY · WEB APP
- Title: Authentication
- Line: Secure sign-up and login for an AI platform, plugged into an existing Next.js and Python app.
- Facts card: Client: OrygoAI · Role: Authentication build · Stack: Logto, Next.js, FastAPI · Result: Sign-in with email, Google or GitHub

**01 The problem:** OrygoAI's AI platform was already running, but it needed proper accounts: a safe way for people to sign up, sign in and get back in when they forget a password.

**02 What I did:** I set up Logto and connected it to the existing Next.js front end and Python (FastAPI) back end, working alongside the team's lead developer. People can sign in with email and password, or with Google or GitHub.

**03 How it works**
1. **Sign up or sign in:** Email and password, or one click with Google or GitHub.
2. **Stay safe:** Password reset and account creation are built in.
3. **Protected app:** Only signed-in people reach the app.
4. **Straight in:** After signing in, people land where they can start searching.

**04 At a glance:** **3** ways to sign in · **Next.js + FastAPI** connected · Built inside a **live** product

**05 Inside the app** (`public/projects-trim/orygoai-auth/`)
1. **Sign in your way.** Email and password, or one click with Google or GitHub. (`01-sign-in.png`)
2. **Clear, simple forms.** Labels that stay visible, plus password reset and account creation in the same place. (`02-sign-in-filled.png`; the personal email was swapped for you@example.com)
3. **Straight into the app.** Once signed in, people land right where they can start searching. (`03-home.png`)

**06 The result**
- Numbers: **3** sign-in options · **2** codebases connected · **Live** product
- Line: OrygoAI got secure accounts without pausing the product, and people can sign in the way they prefer.
- Quote: "Glory is a great developer and an amazing professional. I 100% recommend her." Davide Petruzzi, OrygoAI
- Next project: codeselah.com →

---

## 9, 10 and 11. codeselah.com, Talent Tent and Syncurio
These three live in their own file: `copy/website-pages.md`. codeselah uses the same full page as the case studies here; Talent Tent and Syncurio use a lighter one. Keep them out of this file.

The chain ends: Authentication (OrygoAI) → codeselah.com → Talent Tent → Syncurio → back to all work.

### Still needed
- Nothing. All eleven projects have final copy.
