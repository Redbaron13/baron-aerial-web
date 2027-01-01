# Staging on Vercel

Production stays on Hetzner. Vercel serves only `stagging.baronaerial.com` (that spelling is intentional) and private pull-request previews. This file is the operator checklist. It does not deploy anything.

## Branch flow

- A pull request builds a Vercel Preview deployment. `scripts/vercel-ignore.mjs` continues the build when `VERCEL_GIT_PULL_REQUEST_ID` is set.
- The `staging` branch builds the deployment assigned to `stagging.baronaerial.com`. Assign that hostname to the `staging` Git branch in the Vercel project. Do not attach `baronaerial.com` to this project.
- `main` deploys to Hetzner through the production workflow added in PR #22, after Website CI, and only once that workflow is on `main` and the production environment is configured. `vercel.json` sets `git.deploymentEnabled.main` to false, so a push to `main` does not create a Vercel deployment.

`git.deploymentEnabled` cannot express "pull requests yes, every other branch no" by itself. Vercel treats a preview as a deployment of the pull request's head branch, leaves unspecified branches enabled, and deploys a branch when any matching rule is true. Setting `**` to false would turn previews off. The file therefore disables `main`, leaves `staging` enabled, and the ignore command skips branch pushes that are neither `staging` nor a pull request. Do not add a Production deploy hook, and do not run a production CLI deploy for this project.

The `vercel.json` on a branch is what Vercel reads for that branch. It suppresses `main` only after a commit that contains the file is on `main`. Until then, leave the Vercel Production Branch as `main` and do not connect a production domain.

## Build

The project framework is `null`. Nitro writes the Vercel Build Output. The build command is `DEPLOY_TARGET=vercel npm run build`, which selects Nitro's `vercel` preset. An empty `DEPLOY_TARGET` also selects that preset, which is the existing local `npm run build`. `DEPLOY_TARGET=docker` (`npm run build:docker`) selects `node-server` for the Hetzner image.

Use Node 22. The install command matches Website CI: `npm ci --legacy-peer-deps`.

On a Vercel build, Nitro route rules and `vercel.json` send `X-Robots-Tag: noindex, nofollow` on responses, and the built `robots.txt` is `Disallow: /`. The Hetzner build does not bake those headers. Its `public/robots.txt` is unchanged (`Allow: /` and the production sitemap). At runtime the same header and disallow file apply when `VERCEL_ENV` is set to any value, including `production`, or when `DEPLOY_TARGET=vercel`, `VERCEL=1`, or `STAGING_DISABLE_OUTBOUND=1`. The Hetzner process sets none of those, so its responses stay as they are.

## Environment variables

Set these on Vercel Preview, and on a custom Staging environment if the `staging` branch uses one. Do not set them on the Vercel Production environment.

| Name                       | What to set                                                                                                            |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `DEPLOY_TARGET`            | `vercel`                                                                                                               |
| `STAGING_DISABLE_OUTBOUND` | `1`                                                                                                                    |
| `DATABASE_URL`             | A schema-only Neon branch with its own role. Run migrations against that branch on purpose. Never from a Vercel build. |
| `BETTER_AUTH_SECRET`       | A new secret generated for staging, if auth is turned on.                                                              |
| `BETTER_AUTH_URL`          | The staging origin, if auth is turned on.                                                                              |
| `VITE_AUTH_ENABLED`        | Leave `false` until staging auth is a separate, reviewed change.                                                       |

Vercel sets `VERCEL` and `VERCEL_ENV` itself. The app treats any non-empty `VERCEL_ENV` as non-production.

`env.example` lists `DEPLOY_TARGET` and `STAGING_DISABLE_OUTBOUND` with empty values. The tracked template is `env.example`. `.env.*` is gitignored, so a dotfile named `.env.example` would not be committed without a gitignore exception.

## Never put these on Vercel

- Production `DATABASE_URL`
- `RESEND_API_KEY`
- A HubSpot token (`HUBSPOT_ACCESS_TOKEN` or any private app token)
- R2 write keys (`R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, or an equivalent write credential)
- The production `BETTER_AUTH_SECRET`
- Production `GROK_AUTH_CLIENT_SECRET`

This repository does not call HubSpot and does not read R2 credentials. Do not add those secrets to the Vercel project. The only live mail call is `scripts/mission-brief-outbox.mjs`, which posts to Resend from the submit path and from `scripts/deliver-mission-briefs.mjs`. `attachments/contact.js` is an old Cloudflare snippet and is not the TanStack server.

`scripts/staging-policy.mjs` is the gate. The contact handler calls it after a brief is stored and still returns success to the form. On Hetzner the same request then attempts delivery of that brief. The retry sweep calls the gate before opening a database pool or calling Resend. When the gate is closed it logs `[mission-brief] outbound disabled` or `[brief-outbox] outbound disabled` and does not include the brief, the address, or a credential. Do not schedule `npm run briefs:deliver` on Vercel. A Hetzner outbox run is unchanged because that process does not set the staging variables.

The form still stores the brief in whatever `DATABASE_URL` the process has. That is why the staging URL must be the Neon branch, not production. A database failure still returns an error and keeps the draft. Success means the staging row was stored, not that a flight was booked.

## Vercel Authentication

In the Vercel project, enable Deployment Protection with Vercel Authentication for Preview deployments and for `stagging.baronaerial.com`. Assigning the hostname does not enable that wall. Standard Protection covers preview deployments, including a non-production branch domain. Confirm the custom domain is covered before sending anyone the URL. Do not share a protection-bypass token in the repository.

## Acceptance

1. Logged out, open a pull-request preview URL and `https://stagging.baronaerial.com`. Both must show the Vercel authentication wall before any page content.
2. Sign in, submit the contact form with synthetic details, and confirm the existing success message: "You'll get a scope and quote back once the site is reviewed."
3. In the function logs, confirm an `outbound disabled` line. The line must not contain the address, the notes, or a credential. Confirm Resend and HubSpot received nothing, and that any saved row is in the staging Neon branch only.
