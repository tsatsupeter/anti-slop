# Section 8 — Cross-Discipline Code Quality (All Engineering roles)

These are failures that cut across every technical discipline.

- God components / god functions — a single React component or function that handles data fetching, business logic, formatting, error handling, and rendering. Every discipline's equivalent of the "one big file."
- No error boundaries in React trees — a single component failure brings down the entire UI subtree with a white screen.
- No environment variable validation on startup — the application starts, runs fine until it tries to use a missing API key 10 minutes later, and fails with a cryptic error that has nothing to do with the root cause.
- `git commit -m "fix"` or `git commit -m "update"` as commit messages — no context, no scope, no ability to understand what changed from the history.
- Dependencies pinned to `^major.minor.patch` in `package.json` — allowing minor and patch updates automatically, meaning the same `npm install` produces different results six months later.
- No `.nvmrc` or `engines` field in `package.json` — the required Node version is documented nowhere, and the project silently fails on older or newer runtimes.
- Tests that only test the happy path and are designed to pass, not to catch regressions.
- Copy-pasted code across three files with slight variations instead of an abstracted, parameterized function — three bugs introduced simultaneously when the logic needs to change.
- Over-engineered abstractions for a project that is not yet large enough to need them — microservices for a solo-developer project, a design system for a four-page site, event sourcing for a to-do list.
- Scratch files left in the repo — temporary test scripts, throwaway `.js`/`.ts`/`.py` files used to check something while building, never cleaned up. If you created a file to verify something mid-task, delete it before calling the task done.
- Overly Descriptive Comments — commenting on the obvious code functionality (e.g. `// starts loop` or `// check if id exists`). Code comments must explain the why, not the what.
- Standardized/Generic Variable Names — variable names that are too theoretically "perfect" or generic across modules (e.g., `const dataList = ...`, `const isLoaded = ...`, `const resultObj = ...` when domain-specific names like `reconSummary` or `hasFetchedProfile` add clarity).
- Unused Import & Property Bloat — importing libraries (e.g. lodash, axios) or properties that are never used in the file, simply because they were part of the AI's boilerplate template.

## Scaffolding & Tooling Defaults

When scaffolding a new project (e.g., `npm create vite@latest`), CLI tools present choices the user may not understand. Don't leave them stranded at a prompt. Pick the right default and state why in one line.

| Decision | Pick | Reason |
|---|---|---|
| Linter | **Oxlint** over ESLint | Faster (written in Rust), zero-config, catches the same issues for most projects. ESLint only if you need plugin ecosystems (e.g., eslint-plugin-react-hooks custom rules). |
| Framework template | **React + TypeScript** (`react-ts`) | Type safety from day one costs nothing at scaffold time; removing types later is easy, adding them later is painful. |
| Package manager | **pnpm** if available, else npm | Faster installs, strict dependency resolution, disk-efficient. Falls back to npm for broadest compatibility. |
| CSS approach | **Tailwind CSS** | Utility-first avoids naming problems and dead CSS. Add it immediately after scaffold; don't defer. |
| Test runner | **Vitest** | Native Vite integration, same config, fast. No reason to reach for Jest in a Vite project. |
| Formatter | **Prettier** (or Biome) | Formatting arguments waste time. Pick one, add `.prettierrc`, never discuss tabs vs. spaces again. Biome if you want linting + formatting in one Rust binary. |
| Node version file | **`.nvmrc`** | Pin the Node version from the start. One line: `20` or `22`. Prevents "works on my machine" drift. |

**Rule:** When a CLI prompt appears, select the recommended option and move on. State your pick in one sentence. Don't ask the user to choose between options they lack context to evaluate.

## Illustrative Failure Case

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

Why it fails: Unused imports (axios, lodash), generic naming (dataList), and obvious line-by-line comments (// state for users, // fetch user data, /* loop through users */).
