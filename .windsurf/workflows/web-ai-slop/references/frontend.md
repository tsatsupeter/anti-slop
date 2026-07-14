# Section 5 — Front-End Web Development (Web Developer perspective)

These are the patterns that a 40-year front-end engineer would call out in a code review.

## 5a. HTML defaults

- Entire layouts built from `<div>` and `<span>` with no semantic HTML — no `<main>`, `<nav>`, `<header>`, `<footer>`, `<article>`, `<section>`, `<aside>`, `<figure>`. Semantic HTML is not a nicety; it is the document model.
- `<br><br>` used as a paragraph separator instead of `<p>` elements with appropriate margin.
- Inline style attributes scattered through markup instead of class-based styling.
- Images without `width` and `height` attributes causing layout shift (CLS) as they load.
- Missing `<meta name="description">`, `<meta property="og:title">`, `<link rel="canonical">` — the minimum viable SEO and social-sharing metadata, absent.
- `<title>` tags left as the framework default — "React App," "Vite App," "My Next.js Project" — shipped to production.
- No `lang` attribute on `<html>` — preventing screen readers from using the correct language profile.
- Non-descriptive link text — "click here," "read more," "learn more" — instead of text that describes the destination.

## 5b. CSS defaults

- `transition: all 0.3s ease` on every interactive element — a single easing function and a single duration applied to every motion in the interface. Real motion design varies easing and duration based on the element's size, travel distance, and semantic weight.
- `!important` used to override specificity conflicts instead of fixing the underlying specificity problem.
- Magic numbers in CSS — `margin-top: 37px`, `padding: 13px 22px` — values with no relationship to a spacing scale.
- No CSS custom properties (variables) for color, spacing, or typography — values repeated literally across hundreds of lines.
- `px` units for all font sizes and line heights instead of `rem`/`em` — preventing the user's browser font-size preference from taking effect.
- `z-index: 9999` (or 999, or 99999) used as a blunt instrument without a defined stacking context strategy.
- Media queries defined at arbitrary breakpoints (768px, 1024px because those "feel like" tablet and desktop) rather than at the natural breakpoints of the content.
- No `max-width` on body text — lines of prose that stretch to 1400px on wide monitors, making the text unreadable.
- CSS Grid or Flexbox used for everything including cases where one or the other is wrong — Flexbox for two-dimensional grid layouts; Grid for single-axis flow.

## 5c. JavaScript defaults

- `console.log` statements left in production code.
- Event listeners attached directly to DOM nodes inside loops without delegation, creating memory leaks.
- Fetching data without error handling — `fetch(url).then(r => r.json()).then(setData)` with no `.catch()` and no loading/error state.
- `useEffect` with an empty dependency array `[]` used as a `componentDidMount` substitute in React, when the actual effect has dependencies that are not declared.
- State stored in component local state that should be lifted, causing prop-drilling ten components deep.
- Entire feature flags implemented as `if (process.env.NODE_ENV === 'development')` — not real feature flagging; just environment gating.
- `any` type used everywhere in TypeScript because adding types "takes too long" — defeating the purpose of using TypeScript at all.
- No input sanitization on user-supplied content before it is rendered into the DOM — XSS vulnerability introduced by default.
- `setTimeout` used as a substitute for a proper loading state or event listener — `setTimeout(() => setLoaded(true), 500)` as a hack that fails on slow connections.

## 5d. Performance defaults

- Unoptimized images — full-resolution PNGs or JPEGs served at display size, no WebP, no `srcset`, no `loading="lazy"` on below-fold images.
- Loading all JavaScript in a single bundle — no code splitting, no dynamic imports, no route-based chunking.
- Third-party scripts loaded synchronously in `<head>` — Google Analytics, chat widgets, A/B testing scripts blocking the main thread before the page renders.
- No `font-display: swap` on web fonts — invisible text during font load (FOIT) instead of a flash of system text (FOUT).
- Render-blocking CSS loaded via `<link rel="stylesheet">` for styles that are not used above the fold.
- Web fonts loaded for weights and styles never used — loading all 18 weights of a variable font "just in case."

**Instead:** Before writing a component or page, name the semantic elements that belong in it, the data flow, the error states, and the loading state. If you cannot name those, the component is not ready to be built.
