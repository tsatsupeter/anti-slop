# Part Two — Auditing a Site You Didn't Build

Sections 1–10 are for catching yourself before you ship. The three sections below are for the other direction: you're handed a URL and asked whether it looks AI-generated, or asked to clean up a site someone else — possibly another AI — already produced. Same underlying patterns, different vantage point: you're reading instead of writing.

---

## Section 11 — Source Code / "View Source" Tells

Right-click → View Page Source (Ctrl+U on Windows, Cmd+Option+U on Mac) to see the raw HTML. Look for:

- **AI-authored comments left in.** Some developers leave comments in the code explicitly marking sections as AI-generated — rare, but an instant confirmation when present.
- **Over-engineered structure for trivial functionality.** A vibe-coded script that does something simple may still include a full repository pattern, abstract base classes, dependency injection, and factory methods — all for ten lines of actual logic. Human developers calibrate complexity to the size of the problem.
- **Inconsistent patterns across the same site.** Authentication might use one pattern in one module and a completely different pattern in another, with no coherent reason — a sign of separate prompts/sessions making independent decisions with no unifying architecture.
- **Bloated dependency list.** A vibe-coded project may pull in 80+ dependencies for a simple web app — each one a library the model reached for reflexively rather than using a stdlib equivalent.
- **Builder/tool fingerprints in the JS bundle.** Even when a site is on a custom domain with builder branding removed, scanning the JavaScript bundle can reveal Lovable artifact strings, v0 component patterns, or Bolt runtime identifiers that survive de-branding.
- **The "default AI stack."** Next.js + Tailwind CSS + Shadcn UI + Lucide Icons + Radix UI is the component stack AI coding tools reach for by default — not proof on its own (plenty of humans choose this stack deliberately), but raises the prior when combined with other signals.
- **Meta tag oddities.** Strange spellings or generic phrasing in meta tags can indicate an AI tool generated them, even if the visible page content was human-written.

---

## Section 12 — Technical / Performance Tells

- **Slower-than-expected load times.** AI-generated code is often heavier than necessary, which drags down Core Web Vitals scores — check via Chrome DevTools → Lighthouse, or PageSpeed Insights.
- **Accessibility gaps.** Missing alt text, unlabeled buttons, and poor keyboard navigation support are common when no human reviewed the output.
- **Missing SEO/AEO basics.** No meta descriptions, no Open Graph images, duplicate page titles, no structured data, and a thin or skipped heading hierarchy all suggest a site that shipped without an SEO pass.
- **No real backend signal.** A site with form fields that don't actually submit anywhere, or a "Sign up" flow that goes nowhere — common when a UI was generated without a working backend behind it yet.

---

## Section 13 — Strategic / Business-Context Tells (The Deepest Signal, Hardest to Fake)

This is the layer pure code-scanning tools can't see, and arguably the most reliable:

- **No clear job the site is doing.** The site looks like a website but isn't built to do anything specific — book calls, generate leads, qualify prospects — it's just present.
- **No conversion thinking.** Page structure, user journey, and calls to action feel like an afterthought rather than a designed path.
- **Positioning vacuum.** The site never clearly states who it's for or why someone should pick it over alternatives — because the model was never given that strategic context to begin with, only a feature list to describe.

---

## Section 14 — Repository & Deploy Permissions

Don't run `git init`, `git add`, or `git commit` on the user's behalf, and don't push or deploy anything without being explicitly asked to. Do the work, leave the repository actions to the user.

---

## Section 15 — Illustrative Failure Cases

### Failure Case 1: Generic Copy & Storytelling (Fails Section 3)

**Problem-Agitation-Solution Slop:**
"Are you tired of losing hours managing team tasks? It is frustrating to chase deadlines manually. Elevate your operations today! Unlock your potential and supercharge productivity with TaskSync. Fast. Secure. Reliable. Designed with teams in mind."

**Why it fails:** Follows the repetitive pain-agitation formula. Uses cliche verbs ("unlock", "elevate", "supercharge") and the exact "Rule of three" adjective stack.

### Failure Case 2: Code Boilerplate & Obvious Comments (Fails Section 8 & 5c)

```javascript
import React, { useState, useEffect } from 'react';
import axios from 'axios'; // UNUSED IMPORT
import _ from 'lodash';    // UNUSED IMPORT

export default function UserList() {
  // state for users
  const [dataList, setDataList] = useState([]); // generic name dataList

  useEffect(() => {
    // fetch user data
    fetch('/api/users')
      .then(res => res.json())
      .then(data => setDataList(data));
  }, []);

  return (
    <ul>
      {/* loop through users */}
      {dataList.map(item => <li key={item.id}>{item.name}</li>)}
    </ul>
  );
}
```

**Why it fails:** Unused imports (axios, lodash), generic naming (dataList), and obvious line-by-line comments (// state for users, // fetch user data, /* loop through users */).

### Failure Case 3: Visual Design Defaults (Fails Section 1)

**The Default SaaS Hero:**
```
- Full-viewport hero with purple-to-blue gradient blob background
- "Supercharge Your Workflow" headline in Inter 700
- Two pill-shaped CTA buttons: "Get Started" / "Learn More"
- 3-column bento grid of glassmorphism feature cards below
- Each card: Lucide icon + 3 lines of generic benefit copy
- Testimonial carousel with circular stock-photo avatars
- 3-tier pricing with "Most Popular" badge on the middle tier
```

**Why it fails:** Matches 7+ items from Section 1 simultaneously: gradient blob (1b), bento grid (1c), glassmorphism cards (1c), pill buttons (1c), 3-tier pricing (1c), icon-for-everything (1a), Inter-only typography (2b). No design decision was made; every element is the statistical average.
