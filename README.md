# Anti-Slop

A collection of reusable AI coding assistant skills that enforce professional standards and eliminate AI-default patterns from web output. Compatible with Windsurf/Cascade workflows.

## Skills

| Skill | Description |
|---|---|
| [`web-ai-slop/`](./web-ai-slop/) | Multi-discipline checklist filtering AI default patterns from design, copy, code, infra, and docs. |
| [`stop-slop/`](./stop-slop/) | Remove predictable AI writing patterns from prose — vocabulary, structure, rhythm. |
| [`deploy-cloudflare.md`](./deploy-cloudflare.md) | Deploy Vite/React or TanStack Start sites to Cloudflare Pages with native GitHub integration. |

## Installation (Per-Project)

Add the skills to any project's `.windsurf/workflows/` directory. Pick one method:

### Method A: Git Submodule (Stays linked to upstream)

```bash
cd your-project
git submodule add https://github.com/tsatsupeter/anti-slop.git .windsurf/workflows/anti-slop
```

Then create the entry-point files Windsurf reads:

```bash
cp .windsurf/workflows/anti-slop/stop-slop/SKILL.md .windsurf/workflows/stop-slop.md
cp .windsurf/workflows/anti-slop/web-ai-slop/SKILL.md .windsurf/workflows/web-ai-slop.md
cp .windsurf/workflows/anti-slop/deploy-cloudflare.md .windsurf/workflows/
```

Update to latest: `git submodule update --remote`

### Method B: degit (One-shot copy, no git link)

```bash
cd your-project
npx degit tsatsupeter/anti-slop .windsurf/workflows/anti-slop
cp .windsurf/workflows/anti-slop/stop-slop/SKILL.md .windsurf/workflows/stop-slop.md
cp .windsurf/workflows/anti-slop/web-ai-slop/SKILL.md .windsurf/workflows/web-ai-slop.md
cp .windsurf/workflows/anti-slop/deploy-cloudflare.md .windsurf/workflows/
```

### Method C: Clone and copy

```bash
git clone https://github.com/tsatsupeter/anti-slop.git /tmp/anti-slop
mkdir -p your-project/.windsurf/workflows
cp -R /tmp/anti-slop/stop-slop your-project/.windsurf/workflows/
cp -R /tmp/anti-slop/web-ai-slop your-project/.windsurf/workflows/
cp /tmp/anti-slop/deploy-cloudflare.md your-project/.windsurf/workflows/
rm -rf /tmp/anti-slop
```

### Global Install (All projects)

```bash
cp -R anti-slop/web-ai-slop ~/CascadeProjects/.windsurf/workflows/
cp -R anti-slop/stop-slop ~/CascadeProjects/.windsurf/workflows/
cp anti-slop/deploy-cloudflare.md ~/CascadeProjects/.windsurf/workflows/
```

**Structure after install:**
```
.windsurf/workflows/
├── stop-slop.md              ← entry point (slash command: /stop-slop)
├── web-ai-slop.md            ← entry point (slash command: /web-ai-slop)
├── deploy-cloudflare.md      ← entry point (slash command: /deploy-cloudflare)
├── stop-slop/
│   ├── SKILL.md              ← full ruleset
│   └── references/
│       ├── phrases.md
│       └── structures.md
└── web-ai-slop/
    ├── SKILL.md              ← full ruleset
    └── references/
        ├── visual-design.md
        ├── color-typography.md
        ├── copywriting.md
        ├── ux-design.md
        ├── frontend.md
        ├── devops.md
        ├── documentation.md
        ├── code-quality.md
        ├── self-check.md
        └── auditing.md
```

## Usage

Once installed, these skills are automatically triggered by Cascade when relevant context is detected:

- **web-ai-slop** — Activates when building websites, UI, or infrastructure. Silently filters output against the anti-default checklist.
- **stop-slop** — Activates when writing or editing prose. Eliminates AI vocabulary, formulaic structures, and rhythm tells.
- **deploy-cloudflare** — Use via `/deploy-cloudflare` slash command to deploy to Cloudflare Pages.

## Default Stack

These skills assume the following default stack (configurable per project):

- **Framework:** TanStack Start (SSR) or React + Vite
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Deployment:** Cloudflare Pages

## License

MIT
