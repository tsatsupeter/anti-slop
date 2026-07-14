# Section 4 — UX Design & Information Architecture (UX Designer perspective)

These are the patterns that a 40-year UX researcher or information architect would flag in a heuristic review.

## 4a. Page and flow structure defaults

- Every landing page follows the identical section sequence — Hero → Logo strip → Features (3 or 6 cards) → How It Works (3 steps) → Testimonial carousel → Pricing (3 tiers) → FAQ accordion → Final CTA banner → Footer — applied to every product without asking whether this sequence serves this specific conversion goal.
- "How It Works" sections with exactly 3 steps, each numbered regardless of how many steps the actual process takes.
- Onboarding flows with a progress bar at the top and no skip option — the default "wizard" pattern applied to every registration flow without considering whether the user actually needs to complete all steps before getting value.
- Empty states that just say "No items found" without explaining what items are, how to create one, or what the user should do next.
- Error messages that say "Something went wrong" or "An error occurred" with no actionable next step and no indication of what caused the problem.
- Forms with no inline validation, all errors appearing only after submit, all at once, at the top of the form.
- Modal dialogs for every confirmation action — including for actions that are trivially reversible, where a toast or inline toggle would be less disruptive.
- Navigation items that mirror the company's internal department structure rather than the user's mental model of the tasks they are trying to complete.
- Breadcrumbs generated for every page regardless of whether the site is shallow enough that breadcrumbs add no navigational value.

## 4b. Interaction design defaults

- Every hover state is an opacity reduction or color lightening — `opacity: 0.7` or a tint of the base color — without considering whether the element needs a different affordance signal.
- Focus styles removed or suppressed because they "look ugly" — accessibility failure disguised as aesthetic preference.
- Scroll-triggered animations on every section — elements sliding up, fading in, or scaling on scroll applied uniformly because it "feels dynamic," regardless of whether motion serves the content.
- Infinite scroll with no option to return to position — applied to every list because pagination feels "old."
- Hamburger menus on tablet breakpoints where there is sufficient horizontal space for visible navigation.
- Click targets smaller than 44x44px on mobile — the single most common mobile usability failure, and the most avoidable.
- No loading states or skeleton screens — content appears or a spinner shows, with nothing in between.
- Tooltips as the only way to access critical information — information hidden behind hover states is inaccessible on touch devices.

## 4c. Accessibility defaults (the ignored discipline)

- Color contrast ratios not checked — text color and background color chosen for aesthetics without verifying WCAG 2.1 AA (4.5:1 for normal text, 3:1 for large text).
- Images with no alt text, or alt text that just repeats the filename or says "image."
- Icon-only buttons with no accessible label (`aria-label` missing) — a button that is visually a trash-can icon has no meaning to a screen reader user.
- Form inputs without associated `<label>` elements — placeholder text used as a substitute for a label, which disappears when the user starts typing.
- `<div>` and `<span>` used as interactive elements with click handlers but no `role`, no `tabindex`, and no keyboard event handler.
- Heading levels skipped — jumping from `<h1>` to `<h3>` because the `<h3>` style looked right, breaking document structure for screen readers.
- No "skip to main content" link for keyboard users who would otherwise have to tab through an entire navigation on every page.
- Animations with no `prefers-reduced-motion` media query — users with vestibular disorders, epilepsy, or motion sensitivity cannot opt out.

## 4d. Mobile & Responsive Layout Slop

- Uniform Desktop Padding on Mobile — applying identical vertical padding (e.g. `padding: 80px 0` or `120px 0`) to small viewports, causing content to feel overly sparse and requiring excessive scrolling.
- Linear Scaling of Typography — using standard text resizing or viewport-width units without min/max bounds, making headings microscopic or illegible on small phones.
- Linear Scaling of Images — letting images scale down linearly without cropping or changing layout, rendering fine details invisible on 320px screens.
- Overlapping/Clipped Elements — failing to adjust grid structures (e.g. sticking to 3-column features on mobile), resulting in text overflow, wrapping, or layout clipping.

**Instead:** Ask what the one thing this specific page needs the visitor to do or believe, and structure every element around that. Remove anything that does not contribute. Real IA is subtraction.
