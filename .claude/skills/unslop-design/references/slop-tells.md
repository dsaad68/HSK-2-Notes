# AI slop tells

Each tell: what it looks like → what to do instead. Every one has legitimate uses; the tell is when it appears *by default*, on every section, without a reason in the content. Keep it when it is a decision and say why.

## Typography

- **One italic (often serif) word in the headline.** "Build *faster* with AI". Usually Instrument Serif italic inside a bold sans. → Set the headline in one face and style. If a word truly needs stress, rewrite so the sentence carries it.
- **Instrument Serif** (also Fraunces, Playfair Display, DM Serif, Cormorant as default display faces). → Pick type for the product's character, not "premium by default". Keep a serif only if the brand is editorial and it was chosen.
- **Excessive italics.** Italic words sprinkled through paragraphs. → Unitalicize. Emphasis comes from rewriting, or from weight/color used once.
- **Negative kerning/tracking pushed too far.** Huge headlines with letters touching; negative tracking on small text. → About −0.01 to −0.02em on large display text only; 0 or slightly positive on text under ~20px.
- **Excessive mono fonts.** Mono for nav, buttons, dates, body. → Mono only where needed: code, IDs, keys, tabular data, keyboard shortcuts.
- **ALL CAPS subtitles / eyebrows** with wide letter-spacing. → Sentence case. Uppercase only for very short labels, if at all.
- **Eyebrows above every heading** ("FEATURES", "HOW IT WORKS"). They repeat what the heading says. → Delete. If the label carries real information (a date, a category), put it in the heading or its metadata.
- **Section numbering** 01 / 02 / 03 on sections that have no order. → Remove. Keep numbers only for real sequences (steps, a process).
- **Periods in titles.** "Fast. Secure. Built for teams." → No periods on headings, labels and buttons; no slogan fragments.
- **Gradient text** (bg-clip-text). → Solid ink. Emphasis through size, weight or the words.
- **Headlines that don't wrap properly** (one orphaned word on the last line). → `text-wrap: balance` on headings, `text-wrap: pretty` on short paragraphs.

## Color and surfaces

- **Gradient backgrounds / blurry glows behind the hero.** Purple-blue-pink blobs, radial halos, ambient spotlight. → Remove. One neutral surface. Put real content in the hero (the product).
- **Default purple/indigo** (#6366f1, #7c3aed, #8b5cf6, Tailwind indigo-500/violet-500) as brand color. → A chosen accent from the brand or the product's world.
- **Cream backgrounds** (#faf8f5, #f5f1e8, stone-50, amber-50), especially with a serif and sage/terracotta. This is the "second-wave" default. → Unless the brand is warm editorial, use a neutral, tinted toward the brand or cool.
- **Color shades & opacities.** Text at 90/70/55/40/30%, five lavenders, a new gray per element. → One neutral ramp with three text roles (primary, secondary, muted). One hue per color.
- **Glowing colored shadows** (violet blur under the button, neon borders). → Neutral layered shadows; depth from surface steps.
- **Glassmorphism** with nothing meaningful behind the glass. → A solid surface.
- **Dark mode with mid-gray text on mid-gray backgrounds.** → Fix contrast; mute (desaturate) accents in dark mode, don't dim text.
- **Dithering, ASCII images, grain** as decoration. → Remove unless it is the brand.
- **Faint background grid lines on dark pages.** → Remove (grids belong on canvases and maps).

## Decoration and components

- **Tags & pills everywhere; pills above the headline** ("✨ Introducing v2.0"). Filler badges ("New", "Pro", "Beta"). → Delete. Pills are for real status. Real news can be a quiet text link.
- **Sparkle icons** ✨ for anything AI. Users don't read them as "AI". → Remove, or a plain icon only where it explains something.
- **Emoji used as icons.** → One icon set, one size and stroke, or no icons.
- **Arrows on every button** (Get started →). → An arrow only where it means "go somewhere"; at most on the primary CTA.
- **Little dots between words** (Fast · Secure · Open source). Metadata chains. → One phrase, or a real list.
- **Pulsing green dots** ("Live", "All systems operational") with nothing live. → Remove; a status dot only for actual live status, and static.
- **Everything in a card; containers with borders; cards inside cards.** → Group with spacing and headings. Borders only where a block must stand apart (selected item, input, table).
- **Colored left borders** on cards and quotes. → Keep for real status (warning, error) only.
- **Overusing dividers.** A line under every heading and between every row that already has space. → Remove; spacing does the separating.
- **Squircles**: app-icon-style gradient tiles with a glyph, one per feature. → Remove, or a plain icon inline with the text.
- **Code breadcrumbs**: fake window chrome (traffic-light dots), file paths and breadcrumb trails on code blocks that aren't in a window. → Plain code block; a filename only if it helps.
- **Over-the-top detailed UI / overly detailed diagrams**: fake dashboards full of tiny charts, sparkline on every stat, diagrams with 30 nodes. → Show the actual product, simplified to what supports the point. One main chart.
- **Every element fully rounded.** → Radius by size; concentric when nested.

## Layout

- **Three icon cards in a row** (icon, bold title, two gray lines, ×3). → Vary by content: a list, a table, one large feature with a real screenshot plus smaller ones. Enlarge the main feature.
- **Bento grids** of mismatched boxes each with a mini chart. → Only if the content really has that shape.
- **Stat strips**: 10x · 99.9% · 24/7 · 50k+. → Remove unless the numbers are real and sourced.
- **"Trusted by" logo rows** with placeholder or unknown logos. → Only real, recognized logos.
- **Centered everything.** → Left-align long text and most content; center only short hero lines.
- **Stock page order**: centered hero, pill, two buttons, logos, three cards, pricing, CTA. → Lead with what is most characteristic of this product.

## Copy

- **Verbose, redundant text.** Labels repeating what the screen shows, subtitles restating the heading. → Cut. Drop redundant labels.
- **Generic headlines** ("The future of work", "Everything you need"). → Make headlines specific: what it is, for whom, the concrete outcome.
- **Two-word sentences.** "No fluff. Just results." → Full, plain sentences.
- **The word "real"** ("real results", "built for real teams"), **the word "quiet"** ("quiet confidence", "quietly powerful"), and hype words: seamless, supercharge, unlock, effortless, revolutionize, elevate, magic. → Say what the thing does.
- **Made-up stats** ("10x faster", "+47%"). → Real numbers with a reference ("vs last month"), or no number.
- **Fake testimonials** (John Smith, stock avatar). → Real ones or none.
- **Wordy placeholders and greetings** ("Search anything…", "Welcome back! 👋"). → "Search"; the page title.

## Motion

- **Sections fading/sliding in on scroll.** → Remove. Content should just be there.
- **Pulses, glows, floating 3D shapes, marquee everywhere.** → Remove. Motion is for feedback and state change (see `motion.md`).
- **Bounce on everyday UI.** → Ease-out, no overshoot.
