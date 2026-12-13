# Update 1: final copy + new pieces

Unzip at the repo root (it adds `copy/`, `design/pages/` files and `public/` images). Then work through this list **one item at a time**, and show Glory each one before moving on. Also add a short note to CLAUDE.md pointing to this file and to `copy/site-copy-final.md`.

## 1. Final copy (all pages)
- `copy/site-copy-final.md` is the approved text for every page. Replace all placeholders with it, word for word.
- **Read its "DESIGN CHANGES" list at the top first.** Some of these change layout, not just words:
  - Nav and footer order: Work · About · Blog · Off-screen.
  - Off-screen chapter order: Dance, Languages, K-dramas, Bookshelf.
  - Dance chapter: remove the moving word rows.
  - Languages: name + the word "Learning" only (no bars, levels, percentages or favourite words). Japanese = "Someday soon".
  - 404: "Houston, we have a problem." is the big text. A smaller italic "404" floats above it, like "full-stack" on the home hero.
  - Toolkit: add PostgreSQL. Never write "co-founder" for JustGains.
- Testimonials must stay exactly as written (they're real client quotes).
- `copy/dance-videos.md` has the 5 choreography video links for the Dance chapter cards. Use YouTube embeds behind a lightweight "click to load" thumbnail (youtube-nocookie). Rodeo is a vertical Short (9:16 card).

## 2. Home: "Off the keyboard" cards (Glory picked version B, "Type-led")
Match `design/pages/home-offkeyboard-cards-laptop.html` and `-phone.html`. The layout is: heading block + bookshelf with the "Currently reading" note on top, then 3 cards in a row (stacked on phone). The bookshelf stays as the shelf, not a card.
- The "On tap: …" lines and the "Tap ✦" chips in the design are notes for Glory. **Don't ship the "On tap" lines.** Keep a small "Tap ✦" hint on laptop only if it looks right.
- **Dance card:** "5 6 7 8" in Cormorant, with "AND A…" under it. On tap or hover, the counts bounce one by one on the beat (each one lifts and turns plum, 0.3s apart, looping while active).
- **Languages card:** a big hello that cycles 你好 (Chinese) → 안녕 (Korean) → Hola (Spanish) → Kumusta (Tagalog), with the language name in small caps under it. Each word fades up in, then out upwards, about 1.2s each.
- **K-dramas card:** a "Now watching" ticket stub (Miss Day and Night) with a dashed tear line and an episode box. On tap it straightens from -3° to 0° and scales slightly, the episode number ticks 07 → 08 → 09, and a pink "♥ binge mode" stamp pops onto the corner.
- Each card also gets a small **"See more →"** link to its chapter on the Off-screen page (/off-screen#dance, #languages, #k-dramas). The bookshelf links to #bookshelf.
- Build the animations with GSAP timelines (play on hover/focus on laptop, on tap on phone). Respect reduced motion: show the static state.
- The exact CSS keyframes are in the design HTML (`beat`, `cyc`, `roll`, `.stamp`), so use them as the reference for timing.

## 3. About: "Women who inspire me" row (Glory picked version A, simple row)
Match `design/pages/about-women-row-laptop.html` and `-phone.html`. It goes at the end of the My story section, after the closing line.
- 5 circles: Tiff in Tech (with "Tiffany Janzen" under the name), Rachel How, Mili Pernia Gonzalez, Ania Kubów and Lindie Botes.
- Photos: `public/photos/women/` (replace the initials). The white ring and thin lilac ring are already baked into each image (transparent corners), so do NOT add CSS rings or a background; just add the soft drop shadow (`filter: drop-shadow(0 12px 24px rgba(46,31,71,.1))`). On hover it lifts 4px and scales 1.06.
- Scroll: the circles rise in one by one.

## 4. Project mockups
`public/projects/` holds Glory's prepared mockups (see the list below). Use them on the Home selected work rows, the Work page cards and the case study screens, in place of the "Screenshot" placeholders.

All screens are in `public/projects/<project>/` exactly as Glory exported them (transparent PNGs). These are the master files: do NOT recompress, resize or convert them by hand. Serve them through `next/image` with `quality={90}` and proper `sizes`, so Next makes the web sizes itself.

Folders (project → folder):
- AI Program Importer → `ai-program-importer/` (+ `ai-program-importer-discover-mobile/`: 7 phone screens and a scroll video `discover-phone-scroll-transparent.webm`, with `discover-phone-scroll.mp4` as the Safari fallback)
- Workout Importer → `workout-importer/`
- Dance & activities tracking → `dance-and-activities/` (phone screens only: dance, history, lap; each as front, left, right and tilt)
- AI exercise matching → `ai-exercise-matching/`
- Real Estate Simulator → `real-estate-simulator/`
- SaaS Pricing Calculator → `saas-pricing-calculator/`
- Backlight lead-gen quiz → `lead-gen-quiz/`
- OrygoAI auth → `orygoai-auth/`

Which file goes where:
- Home "Selected work" cards: `cover-home-16x10-transparent.png`
- Work page grid cards: `cover-work-4x3-transparent.png`
- Case study hero: `cover-hero-2x1-transparent.png`
- Case study "Screens" section: the numbered files (`01-…`, `02-…`) in order. The file name after the number is the caption topic (e.g. `03-review-matches` → "Review matches"). Show a phone version next to a screen only where one exists (Discover for the importer; all Dance screens).
- `lead-gen-quiz/03-biggest-wins` is a tall full-page screen (1920×2226): show it in a scrolling frame, not squashed.
- Dance & activities has no cover files: use its three `-front` phones side by side on a pastel card for its cards and hero, and the `-tilt` ones for motion (they can drift in on scroll).
- The Discover scroll video: autoplay, muted, loop, playsInline, inside a phone-shaped frame; show `discover-phone-01` as the poster and only that still image with reduced motion.
- No screens yet for: codeselah site, TalentTent, Syncurio. Keep their placeholders.

### Women photo files (public/photos/women/)
tiffany-janzen.webp (Tiffany Janzen, Tiff in Tech) · lindie-botes.webp (Lindie Botes) · ania-kubow.webp (Ania Kubów) · mili-pernia-gonzalez.webp (Mili Pernia Gonzalez) · rachel-how.webp (Rachel How). Display order as in the design. Alt text = full name.
