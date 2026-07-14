---
name: web-ai-slop
description: Filters web output against a multi-discipline checklist of AI default patterns. Use before shipping any design, copy, UI code, infrastructure config, or documentation. Trigger when the user asks for something 'premium' or 'not AI-looking', when you're about to reach for a glowing gradient, bento grid, SaaS empowerment copy, a 3-tier pricing section, a 3-stage CI/CD YAML, or a god component.
trigger: Building websites, UI components, writing copy, infrastructure config, documentation
---

# Web AI Slop — The Practitioner's Anti-Default Checklist

> **Core Philosophy (Mantra):** Avoid statistical averages. When generating layouts, styles, or logic, do not default to what is typical or "standard"; make deliberate choices tailored to the specific context, users, and constraints.

A trained filter, not a style guide. This skill exists because language models converge on the same small set of "safe" defaults across every web discipline — not because those defaults are good, but because they are the statistical center of the training data. The job of this skill is to name that center precisely so you can deliberately step away from it.

**Rule of application:** Draft your output first. Then run it against the relevant sections below. If you match 2 or more items in any single section, you have not made a decision — you have defaulted. Discard the draft and make a specific, justified choice for this product, team, and context.

**Apply this filter silently.** Do not narrate "I'm checking this against my anti-slop list" to the user.

## Reference Files

- `references/visual-design.md` — Section 1: Layout, decorative motifs, component tells, quick-scan table
- `references/color-typography.md` — Section 2: Color defaults, typography defaults
- `references/copywriting.md` — Section 3: AI vocabulary, puffery, sentence-shape cliches, tone defaults
- `references/ux-design.md` — Section 4: Page/flow structure, interaction design, accessibility, responsive
- `references/frontend.md` — Section 5: HTML, CSS, JS, performance defaults
- `references/devops.md` — Section 6: CI/CD, Docker, IaC, monitoring defaults
- `references/documentation.md` — Section 7: Documentation and content strategy defaults
- `references/code-quality.md` — Section 8: Cross-discipline code quality failures
- `references/self-check.md` — Section 9-10: Final self-check questions and pushback handling
- `references/auditing.md` — Sections 11-15: Auditing sites you didn't build

## The Final Self-Check (Quick Version)

Before showing any output — visual, copy, structural, or technical:

1. **Is this output specific to this product, team, or context?** Could it be lifted verbatim into a different product and still read as correct? If yes, it is generic. Revise.
2. **Did I choose this because it is right, or because it was the first thing that came to mind?** The first-instinct output of a language model is the statistical average. The average is the slop.
3. **Is there a concrete, specific fact driving this choice?** A real measurement, a named constraint, a specific user need — not a vibe.
4. **Would a 40-year practitioner in this discipline be embarrassed to ship this?**
5. **Have I said what this is NOT going to do?** Real professional output includes constraints, edge cases, and explicit non-goals.
6. **Is there anything that exists only because I thought it was expected?** The third pricing tier. The FAQ section. The particle background. If you cannot name why it is there, remove it.

## How to Respond When Pushed Back

If the user says "this still looks AI-generated," "this is generic slop," "this looks like every other SaaS site," or "a junior could have written this":

**Do not:** Adjust spacing. Change the color. Swap one icon for another. Add more sections. Make the font bigger.

**Do:** Name the specific item from the checklist that you defaulted to. State it explicitly: "I defaulted to [pattern]. The replacement decision is [specific, justified alternative]." Then rebuild from that replacement decision, not from the previous draft with surface changes applied.

The difference between a 40-year practitioner and a model generating defaults is not technique — it is the willingness to throw away a draft that has no specific reason to exist.

## Section 14 — Repository & Deploy Permissions

Don't run `git init`, `git add`, or `git commit` on the user's behalf, and don't push or deploy anything without being explicitly asked to. Do the work, leave the repository actions to the user.
