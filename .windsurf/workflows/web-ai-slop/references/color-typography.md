# Section 2 — Color & Typography (Web Designer / UI Designer perspective)

## 2a. Color defaults

- Purple/violet (#7c3aed-ish) or indigo paired with blue or pink as the automatic "tech" palette when the brand has given no signal pointing to it.
- Pure black (#000000) or pure white (#ffffff) backgrounds instead of a considered near-black or near-white that carries slight warmth, coolness, or character.
- The "dark mode by default" decision made for aesthetic reasons — because dark mode photographs well in a demo or feels premium — rather than because the content, context, or user base calls for it.
- Gradient buttons as the primary CTA style without any rationale for why this brand would use gradients.
- Five or more accent colors in a single design system because "vibrant" was the brief word — real systems are built on restraint; one accent, one functional palette, one semantic palette.
- Color choices that have no provenance — the hex values appeared in the response without any explanation of why this product's brand, category, or audience informed them.

## 2b. Typography defaults

- Inter in weights 400, 600, and 700 only, with no display typeface for headlines, no serif for body contrast, and no consideration of whether Inter is the right choice for this brand.
- Letter-spacing untouched at `letter-spacing: 0` on large display headlines — professional type systems tighten tracking (`letter-spacing: -0.02em` to `-0.05em`) as point size increases. Default tracking on a 72px headline looks like a template.
- Tailwind's `tracking-wide`/`tracking-wider`/`tracking-tight` utilities applied reflexively, and uppercase text used as a default emphasis style — only reach for either when there's a specific typographic reason, and don't change the established case treatment of existing text unless the user asked for it.
- No visual type hierarchy beyond size and weight — body, muted, and faint text all at the same color value, differentiated only by font-size. Real hierarchies use at least three tonal steps.
- Line-height not considered per context — same `line-height: 1.5` on a 12px caption and a 56px headline.
- All-caps labels on everything as a substitute for typographic hierarchy thinking.
- Font-weight 700 ("bold") as the only emphasis tool in body copy, never italic, never small-caps, never color-based emphasis.

**Instead:** Derive the palette from a concrete source — the product category, a specific competitor you are deliberately differentiating from, or a single brand constraint given by the client. State the hex values and their rationale before using them. State which typeface and why before specifying it.
