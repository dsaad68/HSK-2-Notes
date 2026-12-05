---
name: unslop-design
description: Audit and fix a website, web app or UI so it stops looking AI-generated ("AI slop") and is better designed. Use when the user gives a URL, a running app, a screenshot, or frontend code (HTML/CSS/Tailwind/React/Vue/Svelte) and asks to unslop it, de-AI it, polish it, redesign it, review the UI/UX, fix the design, make it look less generic or less like a template, or improve animations. Also use when you have just generated a UI yourself and are about to hand it over.
---

# Unslop design

Two jobs, done in order:

1. **Remove AI slop.** Take out the template defaults that make a page look generated: things nobody chose (gradient blobs, an eyebrow above every heading, pills, sparkles, one italic serif word in the headline, made-up stats).
2. **Improve the design.** Add what a good designer would have decided on: hierarchy, spacing, contrast, a real accent, consistent radii and icons, proper states, and motion that gives feedback and nothing else.

Removing slop without fixing the design leaves a page that is bare but not good. Polishing without removing slop leaves a template that is only neater. Do both.

The core idea: **slop is defaults, not choices.** Each element was decided alone, with nothing in the page saying no. The fix is never "a different trendy look" (that is just the next default, such as cream, serif and terracotta, or near-black with acid green). The fix is to make decisions that come from *this* product: its content, its users, its brand.

## Reference files

Load the one you need. Each item lists how to spot it and what to do instead.

| File | Covers |
|---|---|
| `references/slop-tells.md` | The AI-slop catalogue: type, color, decoration, layout, copy, motion tells, and the fix for each |
| `references/design-rules.md` | Practical rules: hierarchy, spacing, type, color, surfaces, components, forms, states |
| `references/motion.md` | Animation: when to animate, easing, durations, popovers, press feedback, stagger, what never to animate |
| `references/ux-laws.md` | 20 UX laws turned into audit questions and fixes |

`scripts/scan.py` greps a codebase for code signatures of slop and motion mistakes. It finds candidates only: confirm each one by looking at the page.

## Workflow

### 1. Understand what this is

Before you change anything, find out:
- **What the product is and who it is for.** Read the copy, README and data. A law firm and a fitness app must not end up with the same page.
- **What the main job of each screen is.** Name the one action or piece of information that matters most. Everything else is ranked below it.
- **What already exists.** Look for a design system: tokens, a Tailwind config, CSS variables, a component library, brand colors, a logo. Fix *toward* it. Don't invent a second one.
- **Kind of surface.** A marketing/landing page, an app/dashboard, or a document. Landing pages can have more personality and bigger CTAs. Apps need density, speed and almost no decorative motion.

If the user gave a URL or the app can run, look at it: take screenshots at desktop (~1440px) and mobile (~390px) widths with whatever browser tool is available (Claude in Chrome, the built-in browser, Playwright). Look at it, don't only read code: half of these problems are only visible.

### 2. Audit with both lenses

Run the scanner on the code, if there is code:

```bash
python3 .claude/skills/unslop-design/scripts/scan.py <path-to-src>
```

Then go screen by screen and write down findings in two lists:

**A. Slop (remove or replace):** check every item in `references/slop-tells.md`. The fastest tells to spot are: gradient or glowing hero backgrounds, pills or a badge above the headline, an eyebrow on every section, 01/02/03 section numbers, one italic serif word in a headline, three icon cards in a row, everything in a bordered card, sparkle or emoji icons, arrows on every button, pulsing green dots, sections fading in on scroll, made-up stats, two-word sentences, and the words "real", "quiet", "seamless" and "unlock".

**B. Design (improve):** check `references/design-rules.md`, `references/motion.md` and `references/ux-laws.md`. Above all: is the main thing the biggest? Is the CTA clearly the primary action? Is grouping done by spacing? Is text contrast enough? Are numbers tabular, headlines balanced, radii concentric, icons from one set? Do loading, empty and error states exist?

Rank findings: **P0**, it hurts reading or use (contrast, broken hierarchy, missing states, placeholder-as-label, Delete beside Save). **P1**, it reads as AI-generated. **P2**, polish (radii, optical alignment, easing).

### 3. Decide the direction once

Before you edit, settle on these few decisions and write them down (in the code as tokens/CSS variables if there are none):
- **Neutral ramp:** one hue, slightly tinted (cool/blue-gray by default, or toward the brand hue). Three text roles: primary, secondary, muted. Not six opacities.
- **One accent:** from the brand or the product's world. Used for the primary action and the one thing that matters on each screen. Not a purple-to-blue gradient.
- **Type:** one family (two at most), a small scale (e.g. 12/14/16/20/24/32/48), weights 400 and 500/600. Mono only for code, IDs and data.
- **Spacing:** a 4px or 8px scale. Small gaps inside groups, larger gaps between groups.
- **Radius:** a small set by size (e.g. 6 / 10 / 16). Nested radii are concentric: inner = outer − padding.
- **Motion:** ease-out curve, durations under 300ms, and a list of what animates (feedback, state changes) and what doesn't (keyboard actions, frequent UI).

### 4. Fix, in this order

1. **Content and hierarchy first.** Delete what says nothing (filler badges, redundant labels, eyebrows, embellishments). Make headlines specific. Show the actual product (a real screenshot or real UI) in place of decorative graphics. Make the main feature and the CTA visually dominant.
2. **Layout and spacing.** Group with spacing instead of borders and dividers. Unwrap cards that only exist to be cards. Break the three-equal-cards pattern where the content isn't actually three equal things.
3. **Type and color.** Apply the scale and the ramp. Fix contrast. Remove random italics, all-caps subtitles, excess mono, negative tracking on small text, periods in titles.
4. **Components and states.** Consistent icons, concentric radii, layered shadows, labels on inputs, buttons that say what they do, loading/empty/error states.
5. **Motion last.** Remove decorative motion (scroll fades, pulses, bounce). Add the useful kind (press feedback, origin-aware popovers, loading state, number rolls).

Keep changes inside the existing stack and conventions. Prefer changing tokens/variables over touching every component. Don't add dependencies for things CSS can do.

### 5. Verify

- Screenshot again at the same widths and compare with the before shots. Check that nothing broke at mobile width.
- Run the scanner again; every remaining hit should be a deliberate choice.
- Check contrast (WCAG AA: 4.5:1 body, 3:1 large text/UI) on changed text.
- Check `prefers-reduced-motion` is respected for anything that moves.
- Run the project's build/lint/tests if it has them.

### 6. Report

Tell the user, briefly:
- What was slop and was removed (grouped, not 40 bullets).
- What design changes were made and why (one line each for the important ones).
- Decisions that need them (brand color, real screenshots or stats you couldn't invent, copy you rewrote).
- Anything you deliberately kept that a scanner would flag, and why.

## Judgment rules

- **Context beats the list.** Every tell has a legitimate use. Section numbers are right for ordered steps. Pills are right for real status. Mono is right for code. A serif is right for a real editorial brand. Cream is right if the brand is cream. Remove things when they are *defaults*, keep them when they are *decisions*, and say which in the report.
- **Never invent facts to replace slop.** If you remove "10x faster" or "Trusted by 10,000 teams" and don't have real numbers, leave the slot empty or use qualitative copy, and tell the user. The same goes for testimonials, logos and screenshots.
- **Don't swap one default for another.** Removing purple then reaching for cream + Instrument Serif + terracotta, or near-black + acid green, is the same mistake.
- **Restraint is the default.** When unsure whether to add something (a badge, an icon, an animation, a divider), don't.
- **Don't fight the user's design system.** If tokens exist, use them; flag problems with the tokens rather than overriding them locally.
