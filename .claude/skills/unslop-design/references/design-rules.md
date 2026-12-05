# Design rules

Practical rules for making a UI better, not just less generic. Each has a concrete check.

## Hierarchy and content

- **Enlarge the main feature.** Each screen has one most important thing; it should be visibly the biggest or strongest. If three things are the same size, nothing leads.
- **Emphasize the CTA.** One primary action per view: filled, accent color, the strongest contrast. Secondary actions are outlined or text. On landing pages, make CTAs bigger (≈44–56px tall, generous horizontal padding).
- **Show the actual product.** Real screenshots, real UI, real data beat illustrations, mockups and abstract graphics.
- **Make headlines specific.** Who it is for and what it does, in concrete words.
- **Drop redundant labels and filler badges.** If removing it loses no information, remove it.
- **Add a CTA to empty states.** An empty list says what goes there and offers the action that fills it. No dead ends.
- **Progressive disclosure.** Show the 20% of options people use; put the rest behind "More", advanced settings, or a second step.

## Layout and spacing

- **Use a spacing scale** (4/8px base). No 13px, 18px, 22px one-offs.
- **Group with spacing.** Gap inside a group < gap between groups. Prefer this to borders, cards and dividers.
- **More space above headings than below.** A heading belongs to the content after it.
- **More padding on the sides** than on top/bottom for buttons, inputs, chips (e.g. 10px × 16px).
- **Gap ≈ small text's height.** Between an icon and its label, or a label and its value, use about the height of the small text (≈12–16px), not a random value.
- **Left-align long text.** Center only short lines (a hero headline, a short empty state).
- **Align by eye, not pixels.** Icons next to text, play triangles, arrows in buttons often need a 1–2px optical nudge; icon side of a button gets ~2px less padding.
- **Align on the baseline** when mixing text sizes in a row (`align-items: baseline`, not center).
- **Right-align numbers** in tables and lists so digits line up.
- **Keep Delete far from Save.** Destructive actions separated in space and style, never in the primary spot.
- **Enlarge small tap areas** to ≥44×44px (pseudo-element or padding), even if the visible icon is 16px.

## Typography

- **Use a type scale**: a few sizes, not 13/14/15/16/17 on one screen.
- **Keep body text regular** (400). Use 500–600 for emphasis and headings; avoid 800–900 except one display line.
- **Tight headline line height** (≈1.1–1.25); body ≈1.5–1.6.
- **Sentence case** for headings, buttons, labels.
- **Wrap headlines properly**: `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs; limit line length to ~60–75 characters.
- **Use tabular numbers** (`font-variant-numeric: tabular-nums`, Tailwind `tabular-nums`) for tables, prices, timers, counters, anything that updates.
- **Mono only where needed**: code, IDs, keys, data.
- **Unitalicize random words.** Italics for titles of works and true emphasis, rarely.

## Color

- **Use a design system / tokens.** Every color, size, radius and shadow from a named variable.
- **One hue per color.** Each color role (neutral, accent, danger, success) is one hue with lighter/darker steps, not a mix.
- **Tint your grays** slightly (toward blue, or toward the brand hue), so they don't look dead.
- **Add an accent color** and use it sparingly: primary action, selection, the one key data point. If everything is accent, nothing is (Von Restorff).
- **Improve text contrast.** Body ≥ 4.5:1, large text and UI ≥ 3:1. Muted text is usually too faint; lift it.
- **Tint text on color.** On a colored background, text, borders and shadows use a shade of that hue, not gray or pure black.
- **Mute colors in dark mode.** Desaturate and slightly lighten accents; avoid pure white text on pure black (use ~#EDEDED on ~#0B0B0B-ish).
- **Don't rely on color alone** for status; add text or an icon.

## Surfaces

- **Inner radius = outer radius − padding** (concentric). A 16px card with 8px padding holds 8px-radius children. Past ~24px of padding, treat them as separate surfaces.
- **Layer your shadows**: two or three layers (a 1px ring + small contact shadow + soft ambient), low opacity, neutral color. Not one big blur.
- **Remove embellishments**: decorative borders, dividers, glows, grain, noise, tiny ornaments.
- **Keep icons consistent**: one set, one stroke width, one size per context, same color role as the text next to it.
- **Interactive states raise contrast**: hover/active/focus are stronger than rest; focus is always visible.

## Components and forms

- **Labels, not placeholders.** Every input has a visible label above it; placeholders only show example format.
- **Say what buttons do.** "Save changes", "Delete project", not "OK", "Submit", "Continue".
- **Text fills about half the button**: label height ≈ half the button height, with generous side padding, so buttons don't look cramped or bloated.
- **Add loading states**: skeletons matching the final layout for content, a spinner or progress inside the button for actions (disable it to prevent double submits).
- **Design all states**: empty, loading, error, success, very long content, one item, many items.
- **Sensible defaults** (Default effect): pre-select the most common option; the safe choice is the default.

## Feedback

- **Animate useful feedback**: press scale, a check on copy/save, a number that rolls to its new value, a toast confirming an action. See `motion.md`.
- **Make the end good** (Peak-end rule): a clear success state after the key task, not a silent redirect.
