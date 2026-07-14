# Anti-Slop

A collection of reusable AI coding assistant skills that enforce professional standards and eliminate AI-default patterns from web output. Compatible with Windsurf/Cascade workflows.

## Skills

| Skill | Description |
|---|---|
| [`web-ai-slop/`](./web-ai-slop/) | Multi-discipline checklist filtering AI default patterns from design, copy, code, infra, and docs. |
| [`stop-slop/`](./stop-slop/) | Remove predictable AI writing patterns from prose — vocabulary, structure, rhythm. |
| [`deploy-cloudflare.md`](./deploy-cloudflare.md) | Deploy Vite/React sites to Cloudflare Pages with native GitHub integration. |

## Installation

Copy the skills you want into your project's `.windsurf/workflows/` directory:

```bash
# Clone the repo
git clone https://github.com/tsatsupeter/anti-slop.git

# Copy all skills into your project
cp -R anti-slop/web-ai-slop /path/to/your-project/.windsurf/workflows/
cp -R anti-slop/stop-slop /path/to/your-project/.windsurf/workflows/
cp anti-slop/deploy-cloudflare.md /path/to/your-project/.windsurf/workflows/
```

Or copy them to your global CascadeProjects directory so they're available across all projects:

```bash
cp -R anti-slop/* ~/CascadeProjects/.windsurf/workflows/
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
