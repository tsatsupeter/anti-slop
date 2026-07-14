---
description: Deploy a Vite/React or TanStack Start site to Cloudflare Pages with native GitHub integration and auto-deploy on push. Covers SPA (client-side) and SSR (TanStack Start) variants.
---

# Deploy to Cloudflare Pages with Native GitHub Integration

This workflow deploys a Vite/React (or any static site) to Cloudflare Pages using the **native GitHub integration** — NOT GitHub Actions. Cloudflare handles the build and deploy automatically on every push.

## Prerequisites

- Wrangler CLI installed and authenticated (`wrangler login`)
- GitHub CLI (`gh`) installed and authenticated
- GitHub repo already connected to Cloudflare (install the "Cloudflare Workers & Pages" GitHub App at https://github.com/settings/installations)

## Steps

### 1. Verify wrangler is logged in and get the Account ID

// turbo
```bash
npx wrangler whoami
```

Save the **Account ID** from the output — you'll need it later.

### 2. Verify git remote exists and working tree is clean

// turbo
```bash
git remote -v
git status --short
```

If there are uncommitted changes, commit and push them first.

### 3. Get the GitHub repo ID and owner ID

Use the GitHub CLI to get the numeric IDs needed by the Cloudflare API:

```bash
gh api repos/OWNER/REPO --jq '.id, .owner.id, .owner.login'
```

Replace `OWNER/REPO` with your actual GitHub owner/repo (e.g., `myuser/my-project`).

### 4. Add SPA routing support

For single-page apps (React Router, TanStack Router, etc.), create `public/_redirects`:

```
/* /index.html 200
```

This ensures all routes serve `index.html` so client-side routing works.

**Note:** For TanStack Start with SSR, this step may not be needed — Cloudflare Functions handle routing instead. Only add `_redirects` for pure SPA (client-side only) builds.

### 5. Create the Cloudflare Pages project with GitHub source via API

Write the following JSON payload to `/tmp/cf_pages_payload.json`, replacing the placeholder values:

```json
{
  "name": "PROJECT_NAME",
  "production_branch": "main",
  "build_config": {
    "build_command": "npm run build",
    "destination_dir": "dist",
    "root_dir": "",
    "build_caching": true
  },
  "source": {
    "type": "github",
    "config": {
      "owner": "GITHUB_OWNER",
      "repo_name": "GITHUB_REPO_NAME",
      "repo_id": "GITHUB_REPO_ID",
      "owner_id": "GITHUB_OWNER_ID",
      "production_branch": "main",
      "deployments_enabled": true,
      "production_deployments_enabled": true,
      "pr_comments_enabled": true,
      "preview_deployment_setting": "all",
      "preview_branch_includes": ["*"],
      "preview_branch_excludes": []
    }
  },
  "deployment_configs": {
    "production": {
      "env_vars": {
        "NODE_VERSION": {"type": "plain_text", "value": "20"}
      }
    },
    "preview": {
      "env_vars": {
        "NODE_VERSION": {"type": "plain_text", "value": "20"}
      }
    }
  }
}
```

**Important notes:**
- `repo_id` and `owner_id` MUST be **strings** (quoted), not numbers
- Add any environment variables your app needs (e.g., `VITE_SUPABASE_URL`, API keys) under both `production.env_vars` and `preview.env_vars`
- For Vite apps, use `"destination_dir": "dist"`. For Next.js use `.next`, for CRA use `build`, etc.
- The `build_command` should match your `package.json` scripts (usually `npm run build`)

### 6. Get the wrangler OAuth token

The token is stored at:

// turbo
```bash
cat ~/Library/Preferences/.wrangler/config/default.toml
```

Copy the `oauth_token` value.

### 7. Send the API request to create the project

```bash
curl -s -X POST "https://api.cloudflare.com/client/v4/accounts/ACCOUNT_ID/pages/projects" \
  -H "Authorization: Bearer OAUTH_TOKEN" \
  -H "Content-Type: application/json" \
  -d @/tmp/cf_pages_payload.json \
  -o /tmp/cf_response.json

python3 -m json.tool /tmp/cf_response.json
```

Verify `"success": true` in the response.

### 8. Commit and push to trigger the first auto-deploy

```bash
git add -A
git commit -m "Add Cloudflare Pages deployment config"
git push origin main
```

### 9. Verify the deployment is running

// turbo
```bash
curl -s "https://api.cloudflare.com/client/v4/accounts/ACCOUNT_ID/pages/projects/PROJECT_NAME/deployments" \
  -H "Authorization: Bearer OAUTH_TOKEN" | \
  python3 -c "
import sys,json
d = json.load(sys.stdin)
for x in d.get('result', [])[:3]:
    stages = x.get('stages', [])
    for s in stages:
        print(f'{s[\"name\"]}: {s[\"status\"]}')
    print(f'URL: {x.get(\"url\", \"pending\")}')
    print('---')
"
```

All 5 stages should show `success`: queued → initialize → clone_repo → build → deploy.

### 10. Clean up temp files

// turbo
```bash
rm /tmp/cf_pages_payload.json /tmp/cf_response.json 2>/dev/null
```

## Result

- **Production URL**: `https://PROJECT_NAME.pages.dev/`
- Every push to `main` → automatic production deploy
- Every push to other branches / PRs → automatic preview deploy with unique URL
- Environment variables managed in Cloudflare (not GitHub Secrets)
- No GitHub Actions workflow needed

## Troubleshooting

- **"Request body is incorrect" error**: Make sure `repo_id` and `owner_id` are strings, not numbers
- **Build fails**: Check build logs at `https://dash.cloudflare.com` → Workers & Pages → your project → Deployments
- **GitHub not triggering builds**: Verify the Cloudflare GitHub App is installed at https://github.com/settings/installations and has access to the repo
- **SPA routes return 404**: Make sure `public/_redirects` contains `/* /index.html 200` and is copied to the build output
- **Wrong Node version**: Set `NODE_VERSION` env var in the deployment config (Cloudflare defaults may be outdated)

## Deleting a project (if you need to start over)

```bash
npx wrangler pages project delete PROJECT_NAME --yes
```

Do NOT use `wrangler pages project create` — that creates a "direct upload" project without GitHub integration. Always use the API method above for native GitHub integration.

## TanStack Start / SSR Variant

For TanStack Start projects with server-side rendering:

- **Build command:** `npm run build` (outputs to `.output/`)
- **Destination dir:** `.output/public` (or use Cloudflare's "Functions" directory at `.output/server`)
- **Compatibility flags:** Add `nodejs_compat` in `wrangler.toml` for Node.js API access
- **Skip `_redirects`:** SSR handles routing via Cloudflare Functions, not client-side redirects
- **wrangler.toml:** Required for SSR projects:

```toml
name = "PROJECT_NAME"
compatibility_date = "2024-09-23"
compatibility_flags = ["nodejs_compat"]
pages_build_output_dir = ".output/public"
```

Refer to TanStack Start's Cloudflare deployment docs for the latest adapter configuration.
