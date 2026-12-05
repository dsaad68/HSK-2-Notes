# Motion

Motion is for feedback, state change and spatial orientation. "It looks nice" is not a reason, especially on things people see many times a day.

## Should it animate at all?

| How often the user sees it | Decision |
|---|---|
| 100+ times a day (keyboard shortcuts, command palette, typing) | No animation |
| Tens of times a day (hover, list navigation, tabs) | None, or very subtle and fast |
| Occasionally (modals, drawers, popovers, toasts) | Standard animation |
| Rarely (onboarding, success, first run) | Room for delight |

- **Don't animate key presses** or keyboard-initiated actions. They must feel instant.
- **Don't animate frequent UI.**
- **No hover effects on touch screens**: wrap hover styles in `@media (hover: hover) and (pointer: fine)`.
- **Respect `prefers-reduced-motion`**: replace movement with an opacity change or nothing.

## Easing

- **Enter and exit → ease-out.** Starts fast, feels responsive. Never ease-in for UI; it feels sluggish.
- **Moving or morphing something already on screen → ease-in-out.**
- **Hover/color changes → ease.** Constant motion (progress, spinners) → linear.
- **Experiment with custom easing**; the CSS keywords are weak. Good starting points:
  - `--ease-out: cubic-bezier(0.23, 1, 0.32, 1);`
  - `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);`
  - `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);`

## Duration

| Element | Duration |
|---|---|
| Button press | 100–160ms |
| Tooltip, small popover | 125–200ms |
| Dropdown, select | 150–250ms |
| Modal, drawer, sheet | 200–400ms (500 max) |
| Marketing/explanatory | can be longer |

- **Keep animations fast**: UI under ~300ms. A 180ms dropdown feels more responsive than a 400ms one.
- **Make exits shorter** than entrances (e.g. 200ms in, 150ms out). The user has already decided.

## Recipes

- **Scale buttons to ~0.97 on press**: `.btn:active { transform: scale(0.97); } .btn { transition: transform 160ms var(--ease-out); }` (0.95–0.98 range).
- **Don't animate from scale(0).** Start popovers, menus and dialogs at `scale(0.95)` + `opacity: 0`. Nothing appears from nothing.
- **Origin-aware popovers**: set `transform-origin` to the trigger side (Radix `--radix-popover-content-transform-origin`, Base UI `--transform-origin`). Modals stay centered.
- **Don't animate the next tooltip**: the first tooltip waits (~300–500ms delay); while one is open, adjacent ones open instantly with no animation (`[data-instant] { transition-duration: 0ms }`).
- **Hover the parent, move the child**: put `:hover` on the stable container and animate the child, so the hover target doesn't move out from under the cursor and flicker.
- **Chain with a stagger / stagger list rows**: when a short list first appears, offset items by ~30–50ms, cap total at ~300ms, and only on first load, never on scroll or every re-render.
- **Swap elements in place**: when an icon or label changes (copy → check, play → pause), crossfade in the same spot with a little scale and **blur between icons** (`filter: blur(2px)` mid-transition) instead of sliding.
- **Roll numbers, don't swap**: animate digits vertically (or count) to the new value, with tabular-nums so the width doesn't jump.
- **Scale and shadow mid-air**: a dragged or lifted item grows slightly (1.02–1.05) and its shadow deepens while it is in the air.
- **Move along arcs**: things travelling a long distance across the screen look more natural on a slight curve (animate x and y with different easings) than in a straight line.
- **Use transitions, not keyframes, for interactive UI** so they can be interrupted and retargeted.
- **Only animate transform and opacity** (and clip-path). Never `transition: all`; never width/height/top/left except accordion height.
- **Fix shaky animations**: jitter usually comes from subpixel transforms or layout changes. Use `transform` only, `will-change: transform` on the moving element during the animation, avoid animating text with fractional scales, and use tabular-nums for changing numbers.

## Character (use sparingly)

Classic animation principles fit rare, expressive moments (onboarding, celebration, drag and drop, a mascot), not everyday controls:
- **Anticipation**: a tiny wind-up before a big move (a card dips before it flies off).
- **Follow-through**: parts settle slightly after the main motion stops.
- **Squash & stretch**: a small deformation on impact or press.
- **No bounce on everyday UI.** Menus, modals, buttons, toasts: ease-out, no overshoot. Springs with bounce 0.1–0.3 only for drag-to-dismiss and playful moments.

## Remove

- Sections fading or sliding in on scroll.
- Pulsing dots and glows, floating blobs, infinite decorative loops.
- Animations on keyboard actions and things seen many times a day.
- `scale(0)` entrances, `ease-in` entrances, anything over ~400ms in app UI.
