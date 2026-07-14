# Section 6 — DevOps & Platform Engineering perspective

These are the patterns that a 40-year systems engineer or SRE would flag in an infrastructure review.

## 6a. CI/CD pipeline defaults

- Three-stage pipelines (build → test → deploy) applied to every project regardless of whether the project has tests, multiple deployment targets, or any deployment strategy beyond "push to main."
- Hardcoded secrets in pipeline YAML files — `API_KEY: "abc123"` directly in the workflow definition, not referenced from a secrets store.
- `on: push` triggering pipelines on every branch including branches that are not intended for deployment — no branch filtering, no path filtering.
- No pipeline caching for `node_modules`, dependency layers, or build artifacts — re-downloading the entire dependency graph on every run.
- `npm install` instead of `npm ci` in CI environments — non-deterministic installs that may differ from local development.
- Deploying immediately on merge to main with no staging environment, no smoke test, no deployment gate.
- Health checks that only check HTTP 200 — not verifying that the application is actually serving correct content or that downstream dependencies are reachable.

## 6b. Docker and containerization defaults

- `FROM node:latest` (or any `latest` tag) — non-deterministic builds that break silently when the upstream image is updated.
- Running containers as root — no `USER` instruction in the Dockerfile, not `USER node` or a named non-root user.
- Copying the entire project directory into the container with `COPY . .` before installing dependencies — busting the Docker layer cache on every source change, including changes that do not affect dependencies.
- No `.dockerignore` file — copying `node_modules`, `.git`, test files, and local environment files into the image.
- Multi-gigabyte images because a full development environment (compilers, dev tools, test runners) was included in the production image instead of using a multi-stage build.
- No `HEALTHCHECK` instruction — the container reports healthy immediately on start regardless of whether the application inside it is actually ready.

## 6c. Infrastructure-as-code defaults

- Hardcoded environment names, resource sizes, and region names in Terraform or CloudFormation without variables or parameterization — impossible to reuse across environments.
- No remote state backend — Terraform state stored locally, making collaborative infrastructure management impossible.
- `terraform apply` without `terraform plan` review in an automated pipeline — applying infrastructure changes without a human-readable diff.
- All infrastructure in a single monolithic file — `main.tf` with 2,000 lines covering networking, compute, databases, and IAM in one place.
- No tagging strategy for cloud resources — impossible to attribute costs, identify owners, or implement resource lifecycle policies.
- Wide-open security groups — `0.0.0.0/0` on ingress rules for ports that should only be accessible from a VPC or a specific IP range.
- No log retention policy — logs accumulating indefinitely in a storage bucket or log group with no expiration.

## 6d. Monitoring and observability defaults

- No structured logging — `console.log("something happened")` strings with no timestamp, no request ID, no severity level, no machine-parseable format.
- Alerts only on downtime — no alerting on latency percentiles (p95, p99), error rate thresholds, or saturation signals.
- Dashboards with 30 panels covering every metric without a clear answer to: what does "healthy" look like on this dashboard, and what does "failing" look like?
- No runbook linked from alerts — an on-call engineer receives a page with no documented procedure for investigating or remediating the issue.
- Single-environment monitoring — production is monitored but staging is not, meaning regressions are only caught in production.

**Instead:** For every piece of infrastructure or pipeline code generated, state what the production environment, team size, and deployment frequency are. If those are unknown, say so rather than generating a generic three-stage YAML and calling it production-ready.
