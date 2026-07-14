# Section 1 — Visual Design (Web Designer / UI Designer perspective)

These are the patterns a designer with 40 years of craft knowledge would immediately identify as machine output.

## 1a. Layout and composition defaults

- Centered hero, headline + subhead + two pill CTA buttons + browser-mockup screenshot below the fold — treated as the only possible layout, applied to every product regardless of what that product actually is. This is a starting skeleton, not a decision.
- Symmetrical 3-column or 6-column feature grids — every section resolves to three items or six items arranged identically, because three and six feel "balanced" to a model without knowledge of the actual feature set.
- Full-viewport hero sections with nothing but text, a subheadline, and a button — 100vh of empty air treated as sophistication.
- Section → divider → section → divider rhythm with no variation — every page breathes the same. Real page rhythm varies: compressed detail sections, open breathing sections, dense data sections.
- Sticky navigation that appears on every page regardless of whether the page is a one-scroll landing page, a long-form article, or an app view where navigation competes with content.
- Footer with 4–5 column link columns containing links that nobody using this specific product would realistically navigate to.
- Icons for features that don't require icons — AI models love to put a Lucide or Heroicon next to every feature, even when it doesn't add clarity.
- Emoji used as icons, or used anywhere in the copy — no emoji standing in for an icon, and no emoji in headlines, buttons, or body text. Use a real icon.
- The default Shadcn icon set, unquestioned — pick an icon library deliberately, or ask the user which style they prefer and choose based on the answer. Don't ship whatever came bundled with the component library.
- Decorative gradients added by default — gradients are fine if the user explicitly asks for one. If you use one, keep it subtle and make sure it actually fits the palette, never apply it to the last section of a page (end on a solid color), and don't reach for Shadcn's default button/link gradient presets.

## 1b. Decorative motifs

- Glowing gradient blob / aurora background — purple-to-blue or purple-to-pink radial blur behind a hero. The single most common AI default for "modern tech company." Any senior designer who sees this in a brief sighs audibly.
- Particle network / floating dots with connecting lines — the visual shorthand for "AI" or "data." If the brief mentions AI, the particle globe or neural-net mesh is the first output — therefore it is the wrong output.
- Wavy or blob SVG section dividers — organic curves between sections applied indiscriminately to signal "approachable tech" without any brand reason.
- Glowing brand-color halos / outer-glow shadows on cards, buttons, or images — the neon-border trick applied to everything at once.
- Tiling small dashboard widgets and charts as decorative background wallpaper — a busy placeholder that stands in for a real product decision. The "particle network" of 2025/26.
- Isometric 3D illustrations of laptops, rockets, or people-at-desks as stock hero art when the brief gave no instruction.
- Abstract geometric low-poly backgrounds with faint triangular meshes or hexagons used as texture.
- Floating UI element screenshots positioned at an angle ("device mockup" shot) as the only form of product visualization considered.

## 1c. Component-level tells

- Glassmorphism cards — frosted-glass translucent panels with a soft white border and `backdrop-filter: blur()` applied as default "premium" card style regardless of what the card contains or the brand it represents.
- Bento grid of icon-in-rounded-square feature cards, each containing a Lucide or Heroicon and exactly three lines of generic benefit copy ("Fast. Secure. Scalable.").
- Excessive border-radius on everything — cards, buttons, inputs, images, all at 16px or higher as a catch-all stand-in for "friendly."
- Every button a pill shape (`border-radius: 9999px`) regardless of whether the brand calls for it.
- Testimonial carousel with stock-photo circular avatar, first name + last initial, and a generic one-line quote that contains no specific number, outcome, or named feature.
- Pricing section always 3 tiers, always with the middle one highlighted by a colored border and the label "Most Popular," regardless of whether that framing serves this product.
- High-contrast glow/accent shadow buttons — applying a high-contrast gradient, heavy drop-shadow, or glowing brand-color halo to the primary CTA button by default as a visual hack, without specific visual hierarchy or brand alignment reason.

## 1d. Quick-scan signal table

Open the site and look at it for 10 seconds before doing anything technical.

| Signal | What to look for |
|---|---|
| The purple/blue gradient | Many AI tools default to the same blue-to-purple gradient. Usually a radial blur behind the hero. |
| Glassmorphism everywhere | Frosted-glass cards with white borders, used as default "premium" treatment regardless of brand. |
| Particle networks / neural-net visuals | Floating dots with connecting lines as generic shorthand for "AI" or "data." |
| Bento grid of icon cards | 3 or 6 rounded-square cards, each with a Lucide/Heroicon and 2–3 lines of generic benefit copy. |
| Inconsistent spacing | Margins and padding vary between sections — consistent spacing is one of the clearest signs of considered design. |
| Weak typographic hierarchy | Default fonts, awkward line lengths, inconsistent heading sizes, cramped line spacing. |
| Poor contrast | Light grey text on white — WCAG sets a 4.5:1 minimum contrast ratio for normal text. |
| Identical card hover effects everywhere | Every card lifts or glows the same way on hover, applied uniformly. |
| Excessive sparkle/AI emoji | Sparkle emoji used liberally in headlines and buttons. |

**Quick test:** Resize the browser narrower, or open on a phone. AI-generated layouts often break, overlap, or overflow at screen sizes the model was never specifically prompted to handle.

**Instead:** Pick ONE real visual device — a specific illustration, a diagram of the actual product's data flow, a screenshot of the real interface — render it with restraint, and give it room. One precise idea per screen, not a collage of AI-default textures.
