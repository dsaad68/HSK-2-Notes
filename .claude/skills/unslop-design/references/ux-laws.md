# UX laws as audit questions

Use these to judge structure and flow, after the visual pass. Each: the law → the question to ask → the usual fix.

1. **Aesthetic-usability effect**: attractive designs are perceived as easier to use. → Does polish hide a usability problem? → Test the flow, not just the look; fix both.
2. **Law of proximity**: things near each other are seen as a group. → Are related items closer to each other than to unrelated items? → Tighten gaps inside groups, widen between them.
3. **Von Restorff effect**: the item that differs is remembered. → Is exactly one thing (the CTA, the key number) visually different? → One accent, used once or twice per screen. Pair color with weight or size.
4. **Zeigarnik effect**: unfinished tasks stay in mind. → Do multi-step tasks show what's left? → "2 of 4 done", saved drafts, resume where you left off. Never manufacture fake open loops.
5. **Tesler's law**: complexity can't be removed, only moved. → Is the user doing work the system could do? → Smart defaults, autofill, parse formats, handle timezones in code.
6. **Law of Prägnanz**: people read the simplest form. → Are shapes and layouts more complex than needed? → Simple shapes, clear rectangles, fewer overlapping layers.
7. **Serial position effect**: first and last items are remembered best. → Are the most important nav items and actions at the start and end? → Put key items first/last; bury nothing important in the middle.
8. **Progressive disclosure**: show what's needed now, the rest on demand. → Does the first view show every option? → Hide advanced options behind a step or toggle.
9. **Law of common region**: things inside a shared boundary are grouped. → Is a container used where spacing would do, or missing where grouping is ambiguous? → Use a region only where proximity isn't enough.
10. **Goal-gradient effect**: people speed up near a goal. → Is progress visible? → Progress bars, step counts; start with visible progress if some is already done.
11. **Law of similarity**: things that look alike are seen as related and behave alike. → Do same-looking elements behave the same? Do links look like links and only links? → Consistent styles per behavior.
12. **Recognition over recall**: showing beats remembering. → Must users remember something from a previous screen? → Show recent items, visible options, inline hints.
13. **Pareto principle**: 80% of use comes from 20% of features. → Does the layout favor the common tasks? → Optimize and enlarge the head; the tail goes into menus.
14. **Occam's razor**: the simplest design that works is best. → Can an element be removed without losing function? → Remove it.
15. **Parkinson's law**: tasks expand to fill the time allowed. → Is the fast path the obvious path? → Autofill, saved details, one-tap defaults, short forms.
16. **Uniform connectedness**: visually connected things (lines, shared background) are seen as most related. → Do connecting lines or backgrounds match the real relationships? → Use rails/steppers for real sequences only.
17. **Paradox of the active user**: people don't read instructions, they start using it. → Is there an upfront tour or wall of help text? → Teach in context: empty states, inline tips at the moment of need.
18. **Cognitive load**: working memory is small. → How many things compete for attention on this screen? → Fewer choices, chunking, clear hierarchy, remove decoration.
19. **Default effect**: people stick with defaults. → Are defaults the safe and most common choice? → Choose defaults deliberately; never default to the destructive or paid option against the user.
20. **Peak-end rule**: experiences are judged by their peak and their end. → What is the best moment, and how does the flow end? → Make the key moment feel good and end with a clear success state; fix the worst pain point first.
