# Release and operate Baron Aerial Media

This repository is a TanStack Start / React application with a Node server. Build from source; `.vercel/output` and `.output` are generated release files and are deliberately excluded from Git.

## Review before launch

Use the PR preview first. Publishing the branch is not approval to switch the public domain. The current work adds three explanatory Three.js studies, reviewed image assignments, responsive media, and durable mission-brief storage.

Required before accepting real inquiries:

1. Provision a **persistent PostgreSQL database** and store its connection string as `DATABASE_URL` in the server's secret settings. Use a role restricted to this application. The brief table contains personal and project information; do not expose it through an anonymous API.
2. Set the same `DATABASE_URL` in a trusted administrative shell and run `npm run db:migrate`. Migrations are explicit; preview builds never migrate the production database. Back up an existing database before applying changes. Missing configuration fails visibly.
3. Run a synthetic inquiry against staging and verify the saved record through authorized database access. The public UI reports success only after the record is saved. A database failure keeps the draft and displays an error.
4. Configure a verified Resend sender in `MISSION_BRIEF_FROM`, a monitored inbox in `MISSION_BRIEF_TO`, and the server-only `RESEND_API_KEY`. After a brief is stored, the site process attempts delivery of that brief in the same request. A delivery failure does not fail the form submission; the brief stays queued.
5. Keep the `brief-outbox` retry sweep on a trusted server with those four environment variables. Production Compose runs `scripts/deliver-mission-briefs.mjs` every `BRIEF_OUTBOX_INTERVAL_SECONDS` seconds (default `900`, fifteen minutes). Each run processes up to 25 records. A database lease and `delivered_at` prevent the submit path and the sweep from sending the same record twice; failed notifications remain queued with backoff. Monitor nonzero exits and undelivered rows. Notifications contain a reference ID, not the client's location or site notes. Staff need authorized database access to read the brief; an administrative inbox UI is not included.
6. Confirm the public contact phone/email and retention period with the owner. These values have not been invented. The privacy page describes browser draft storage and database submission storage.

Do not test delivery by sending to real clients. A receipt means “stored,” not “flight booked” or “FAA approved.” Back up the database and define an inquiry-deletion procedure before production use.

### Rate limiting

The database enforces five saved briefs per trusted client within fifteen minutes. Set `MISSION_BRIEF_RATE_SECRET` to a server-only random secret. Set `MISSION_BRIEF_TRUST_PROXY=cloudflare` only when the origin accepts traffic exclusively from Cloudflare and its `CF-Connecting-IP` header is trusted. Set it to `forwarded` only when your ingress **replaces** incoming `X-Forwarded-For` with a verified client address. Do not trust user-supplied forwarding headers or an append-only chain.

Without a trusted identity, submissions are not placed in a shared anonymous bucket. Configure ingress rate limits and request-size limits for production. Do not enable the proxy setting until the ingress behavior is verified.

### Outbox operations

These read-only queries can be used in an authorized database console:

```sql
SELECT count(*) AS pending, min(created_at) AS oldest_pending
FROM mission_briefs WHERE delivered_at IS NULL;

SELECT id, attempts, next_attempt_at, last_error
FROM mission_briefs WHERE delivered_at IS NULL ORDER BY created_at;
```

The outbox uses a stable provider idempotency key. As with any external mail provider, retries beyond the provider's idempotency-retention window can duplicate a notification; the stored brief remains unique. Never print payloads in infrastructure logs.

Set `BRIEF_OUTBOX_INTERVAL_SECONDS` only when the retry sweep should run on a different interval. Leave it unset to keep the 900-second default. The sweep is a retry path for briefs that were not delivered on submit. It is not the primary delivery path.

## Build and verify

Use Node 22. Run:

```sh
npm ci
npm run typecheck
npm test
npm run build
```

The build verifies reviewed service-image tags and regenerates the sitemap from current content. To run browser checks against a locally running production preview:

```sh
npm run preview -- --host 127.0.0.1 --port 8081
BAM_CHROME_CHANNEL=chrome npm run verify:site
```

The browser check uses installed Google Chrome, tests published routes and CSS, three viewport widths, menu keyboard behavior and draft restoration. It does not submit a real inquiry.

## Hosting

The default Nitro preset is Vercel. Import the repository, select Node 22 and `npm run build`, and configure server secrets. Database migration and outbox scheduling are separate operational steps.

For an existing Node host, `npm run build:docker` selects the Node server preset. `Dockerfile` and `compose.production.yml` build a site container on internal port 3000. Set `DATABASE_URL` and `PROXY_NETWORK` in Portainer. An operations image target is included for explicit migrations and scheduled outbox runs; it contains only the required scripts and `pg` dependency.

```sh
docker build --target operations -t baronaerial-operations .
# Supply credentials through a server-side env file excluded from Git.
docker run --rm --env-file /secure/bam-server.env baronaerial-operations node scripts/migrate.mjs
docker run --rm --env-file /secure/bam-server.env baronaerial-operations node scripts/deliver-mission-briefs.mjs
```

If PostgreSQL is on a private Docker network, attach the operations container to that network as well. Keep the public server port behind your reverse proxy. Configure staging first; record the existing domain upstream and TLS settings before any owner-approved domain change. This repository does not change DNS.

## Production auto-deploy

A push to `main` runs Website CI. After that workflow succeeds, `.github/workflows/deploy.yml` may deploy that commit. The deploy job runs only for a successful `push` to `refs/heads/main`. It uses the GitHub Environment `production`, with concurrency group `production-deploy` and `cancel-in-progress: false`. Pull requests do not deploy. The workflow does not use `pull_request_target`.

Application settings (`DATABASE_URL`, `RESEND_API_KEY`, `MISSION_BRIEF_FROM`, `MISSION_BRIEF_TO`, `MISSION_BRIEF_RATE_SECRET`, `MISSION_BRIEF_TRUST_PROXY`, and `PROXY_NETWORK`) stay in the server env file. They are never GitHub secrets.

If any required production environment secret is missing, the deploy workflow fails. It does not skip. Website CI has already finished on its own.

### Production environment secrets

Create a GitHub Environment named `production`. Restrict its deployment branches to `main` only. Store these as environment secrets, not repository secrets:

| Secret | Use |
| --- | --- |
| `HETZNER_SSH_HOST` | Server tailnet name. Not a public address. |
| `HETZNER_SSH_USER` | Deploy user. Not root, and not a member of `sudo` or `docker`. |
| `HETZNER_SSH_KEY` | Private key that matches the forced-command `authorized_keys` line. |
| `HETZNER_SSH_KNOWN_HOSTS` | SHA256 fingerprint of the server host key, passed to the SSH action as `fingerprint`. |
| `TS_OAUTH_CLIENT_ID` | Tailscale OAuth client id for ephemeral `tag:ci` nodes. |
| `TS_OAUTH_SECRET` | Tailscale OAuth client secret. |

The runner joins the tailnet with `tailscale/github-action` as an ephemeral node tagged `tag:ci`, then opens SSH to `HETZNER_SSH_HOST`. The remote command is only the 40-character commit SHA. `authorized_keys` forces `/opt/bam/deploy.sh`, which reads that SHA from `$SSH_ORIGINAL_COMMAND`.

Example, with the public key replaced before use:

```
restrict,from="100.64.0.0/10",command="/opt/bam/deploy.sh" ssh-ed25519 REPLACE_WITH_PUBLIC_KEY github-actions-deploy
```

### Server layout

Rex installs the reference scripts from `scripts/server/` and keeps them root-owned.

| Path | Owner | Mode | Role |
| --- | --- | --- | --- |
| `/opt/bam` | `root:root` | `0755` | Deploy root. |
| `/opt/bam/deploy.sh` | `root:root` | `0755` | Forced command. Checks that `$SSH_ORIGINAL_COMMAND` is a 40-character lowercase hex SHA, then runs `sudo /opt/bam/deploy-root.sh`. It does not run git. |
| `/opt/bam/deploy-root.sh` | `root:root` | `0750` | The only privileged step. Takes the lock, fetches `origin/main` in the root-owned mirror, archives that commit, builds from the archive, and rolls back with the previous source tree. |
| `/opt/bam/mirror.git` | `root:root` | `0750` | Bare mirror (`git clone --mirror`). The deploy user cannot write its refs. |
| `/opt/bam/deploy.conf` | `root:root` | `0640` or `0600` | Regular file, not a symlink. Sets `BAM_COMPOSE_PROJECT` and `BAM_STACK_MANAGER=compose`. Parsed with `sed`. Deploy fails if it is missing, wrongly owned, or has a repeated key. |
| `/opt/bam/lock` | `root:root` | `0700` | Lock directory. `deploy.lock` is created here by root. |
| `/opt/bam/releases` | `root:root` | `0700` | Timestamped release directories. Each keeps the archived source, image ids, and the compose file that was live before that run. The last five are kept. |
| `/opt/bam/releases/current/src` | `root:root` | `0750` | Full source of the running release, including `compose.production.yml`. Rex seeds this directory from the live layout before the first deploy. Deploy aborts if `compose.production.yml` is missing. |
| `/opt/bam/github_deploy_key` | `root:root` | `0600` | Read-only GitHub deploy key. Only root uses it. |
| `/opt/bam/github_known_hosts` | `root:root` | `0600` | GitHub's verified SSH host keys. Root uses this file with `StrictHostKeyChecking=yes`. |
| `/opt/bam/secrets` | `root:bam-app` | `0750` | App secrets. The deploy user is not in `bam-app`. |
| `/opt/bam/secrets/app.env` | `root:root` | `0600` | Variables Portainer used to inject from `stack.env`. Compose receives them with `--env-file`. The file is not printed. The migration refuses unless it is root-owned, mode `0600`, and readable. |
| `/etc/sudoers.d/bam-deploy` | `root:root` | `0440` | One sudoers rule. |

The deploy user is not in `sudo` or `docker`. Membership in `docker` is root-equivalent. The site container runs as `bam-app`, a different account from `deploy`.

Sudo resets the environment for this command and does not accept caller environment variables. The command itself still allows only a 40-character lowercase hex argument:

```
Defaults!/opt/bam/deploy-root.sh env_reset
Defaults!/opt/bam/deploy-root.sh !setenv
deploy ALL=(root) NOPASSWD: /opt/bam/deploy-root.sh [0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f]
```

`deploy.sh` does not fetch or check out a repository. `deploy-root.sh` holds `/opt/bam/lock/deploy.lock` and fetches `main` into `/opt/bam/mirror.git`. The tip and ancestor checks use that mirror, not a checkout the deploy user can write. Root then archives the commit into `/opt/bam/releases/<timestamp>/src` and runs compose with `--project-directory` pointed at that directory. The compose project name and stack manager come from `/opt/bam/deploy.conf`. `BAM_STACK_MANAGER` must be `compose`. The project name must match `^[a-z0-9][a-z0-9_-]{0,62}$`. Deploy fails if `/opt/bam/secrets/app.env` is missing or unreadable, so compose does not fall back to the embedded database.

The compose command is `docker compose -p "$BAM_COMPOSE_PROJECT"`. Before it changes containers, the script aborts unless `BAM_STACK_MANAGER=compose`. It also aborts if that project, or the `baronaerial-site` / `baronaerial-outbox` containers, carry Portainer labels (`io.portainer.*`). Leave compose as the default. If Portainer manages the stack, set the manager only after moving the stack to plain compose, or use a Portainer stack webhook instead. This repository does not call a Portainer webhook.

Before the first deploy, copy the live layout, including `compose.production.yml`, to `/opt/bam/releases/current/src/`. The deploy aborts if `releases/current/src/compose.production.yml` is missing. Create the mirror with `git clone --mirror git@github.com:Redbaron13/baron-aerial-web.git /opt/bam/mirror.git`, owned by root.

Automatic deploy also refuses to run until `/opt/bam/releases/current/migrated-from-portainer` exists. The live `bamstack` containers do not carry `io.portainer.*` labels. The label guard in `deploy-root.sh` stays as it is.

### One-time migration from Portainer

The move off Portainer is not approved yet. `scripts/server/migrate-from-portainer.sh` is ready for when it is. Do not run it before that approval.

The live stack is Portainer-managed. Its project name is `bamstack`, and its compose file is `/data/compose/8/compose.production.yml`. Portainer injects variables from `/data/compose/8/stack.env`. In the new layout those variables live in `/opt/bam/secrets/app.env`, which must be root-owned and mode `0600`. Volumes are tied to the project name, so `BAM_COMPOSE_PROJECT` stays `bamstack`.

Rex installs the script at `/opt/bam/migrate-from-portainer.sh` and runs it once, as root, by hand. The deploy workflow never calls it. It uses the same deploy lock, the same `deploy.conf` checks, and the same health check as `deploy-root.sh`. It passes `--env-file` the same way `deploy-root.sh` does. It does not call the Portainer API, and it never prints `app.env` or `stack.env`.

Relative paths in the seeded compose file have to resolve from `/opt/bam/releases/current/src`. That includes a build `context`, a bind-mount source, and an `env_file` path. The script refuses when one of those paths is missing, or when it resolves outside that directory. A named volume is not a bind mount and is left alone. Copy the files those relative paths name into the seeded tree before running the script. `context: .` is the seeded directory itself.

Order:

1. Seed `/opt/bam/releases/current/src` from the live layout, including `compose.production.yml` and every relative path it uses.
2. Write `/opt/bam/deploy.conf` with `BAM_COMPOSE_PROJECT=bamstack` and `BAM_STACK_MANAGER=compose`.
3. Put the Portainer stack variables in `/opt/bam/secrets/app.env` as root, mode `0600`.
4. Run `sudo /opt/bam/migrate-from-portainer.sh` and read both diffs. The first is the compose file. The second is `docker compose config` for the Portainer file, using `stack.env`, against `docker compose config` for the seeded tree, using `app.env`. Environment values are redacted in the printed config diff. Re-run with `--yes` only after those diffs are acceptable. Add `--portainer-stopped` only after the stack is stopped in the Portainer UI. The default live path is `/data/compose/8/compose.production.yml`, and its env file is the sibling `stack.env`.
5. Check `/version.json` on the site. The migration starts the existing images with `--no-build`. If the live file had a 40-hex `sha`, it should still report that SHA. If the live file returned HTTP 200 with no 40-hex `sha`, the script records `absent` and the health check requires HTTP 200 plus the recorded container image ids.
6. Only then let the first automatic deploy run.

There is a short period when the site is down: after the stack is stopped in Portainer and before `docker compose up -d --no-build` finishes.

Never press **Delete stack** in Portainer. That runs `compose down` and takes the site offline.

If `up` or the health check fails, the script runs `docker compose -p bamstack --project-directory /opt/bam/releases/current/src --env-file /opt/bam/secrets/app.env -f /opt/bam/releases/current/src/compose.production.yml down` without `-v`. It does not use `remove-volumes`. Volumes stay. Then start the `bamstack` stack again in Portainer. Do not delete it, and do not retry the down command with `-v`, `--volumes`, or `remove-volumes`.

Portainer stays installed as a viewer, reachable only over the tailnet. It no longer manages this stack after a completed migration.

### Rollback

Before building, the privileged script asks `docker compose ps -a -q` for the containers, including a stopped outbox, and records `docker inspect` `.Image` for the site and outbox services. It also tags those images `baronaerial-site:rel-<stamp>` and `baronaerial-outbox:rel-<stamp>` so a later prune of old release directories does not delete the rollback targets. It stores the live `/version.json` SHA when that file has one, otherwise the SHA in `/opt/bam/releases/current/deployed.sha`. The last five release directories are kept. There is no `:previous` tag.

Each run copies `releases/current/src` to `releases/<timestamp>/prev-src` before it builds. If build, startup, or the new `/version.json` check fails, it tags the recorded image ids back onto both image names and starts the previous tree with `--project-directory releases/<timestamp>/prev-src -f releases/<timestamp>/prev-src/compose.production.yml --no-build`. The health check always receives a SHA. After rollback it must report the previous SHA. If no previous SHA was recorded, the running container image ids must equal the recorded ids. Either mismatch prints `rollback health: failed` and the script exits nonzero. A successful rollback prints `rollback health: ok`.

On success, `releases/current/src` is replaced with the new source, and `releases/current/release-dir` records that stamp. Pruning runs only after that write. It never deletes `releases/current`, the stamp named in `release-dir`, or the run that just succeeded. Failed runs therefore cannot push the last good release out of the five kept directories.

The health check waits up to 120 seconds, with the delay doubling until it reaches 20 seconds. That is longer than the container start period of 20 seconds. Success requires `/version.json` to report the deployed SHA.

To roll back by hand, use the newest directory under `/opt/bam/releases` that contains image ids and `compose.production.yml`:

```sh
sudo docker tag "$(cat /opt/bam/releases/RUN/site.image-id)" baronaerial-site:latest
sudo docker tag "$(cat /opt/bam/releases/RUN/outbox.image-id)" baronaerial-outbox:latest
sudo docker compose -p "$(sed -n 's/^BAM_COMPOSE_PROJECT=\(.*\)$/\1/p' /opt/bam/deploy.conf)" --project-directory /opt/bam/releases/RUN/prev-src --env-file /opt/bam/secrets/app.env -f /opt/bam/releases/RUN/prev-src/compose.production.yml up -d --no-build
```

### Keys and branch protection

Protect `main`: require the Website CI status check, and block force pushes.

Use a new single-purpose SSH key for GitHub Actions. Put the private key only in the `HETZNER_SSH_KEY` production environment secret, put the public key in the forced-command `authorized_keys` line, and delete the local private-key copy after Kevin has stored it in GitHub.

Use a second new key as a read-only GitHub deploy key for `/opt/bam/github_deploy_key`. Add the public key to the repository as a read-only deploy key. Delete the copy on the machine where the key was generated after the server and GitHub each have their half. Put GitHub's verified host keys in root-owned `/opt/bam/github_known_hosts` (mode `0600`) after checking the fingerprint on GitHub's published fingerprint page. The fetch uses that file with `StrictHostKeyChecking=yes`. Do not put those keys in the deploy user's `known_hosts`, and do not copy a host key out of this document.

### Tailscale policy

**Needs review before use.** Do not apply this snippet until an admin has compared it with the live policy and removed any wider rule.

Remove the default allow-all rule. No `*` rule and no `autogroup:member` rule may reach `tag:ci` or come from it. There is exactly one grant: `tag:ci` to `tag:hetzner` on `tcp:22`. `tag:hetzner` has no outbound grant to the NAS or to the owner's devices. `tagOwners` for `tag:ci` is `autogroup:admin` only.

The OAuth client may mint auth keys only for `tag:ci`, and only for ephemeral nodes. Store its secret as the production environment secret `TS_OAUTH_SECRET`, not as a repository secret. Tailscale SSH is off for `tag:ci`. The forced-command key on regular `sshd` is the only way in. After this path is verified, close public port 22.

```json
{
  "tagOwners": {
    "tag:ci": ["autogroup:admin"]
  },
  "grants": [
    {
      "src": ["tag:ci"],
      "dst": ["tag:hetzner"],
      "ip": ["tcp:22"]
    }
  ]
}
```

Checklist before the first production deploy:

- [ ] The default allow-all rule is gone.
- [ ] No grant uses `*` or `autogroup:member` as a source or destination that includes `tag:ci`.
- [ ] The only grant is `src: tag:ci`, `dst: tag:hetzner`, `ip: tcp:22`.
- [ ] `tag:hetzner` has no outbound grant to the NAS or the owner's devices.
- [ ] `tagOwners` for `tag:ci` is `autogroup:admin` only.
- [ ] The OAuth client is limited to ephemeral `tag:ci` auth keys, and its secret is only `TS_OAUTH_SECRET` on the production environment.
- [ ] Tailscale SSH is off for `tag:ci`.
- [ ] The server host is tagged `tag:hetzner`, and public port 22 is closed after the tailnet path works.
- [ ] The GitHub Environment `production` allows deployments from `main` only.
- [ ] `main` requires Website CI and rejects force pushes.

## Media and FAA source updates

`npm run media:build` generates responsive WebP derivatives from the reviewed catalog. Originals are preserved. Asset IDs are content hashes; service assignments must use an asset reviewed for that service. Unverified damage/event proof images are intentionally absent.

The LAANC study includes a dated FAA UAS Facility Map snapshot for the Newark Liberty area. The source URL, effective date, geographic footprints, and ceilings are recorded in `src/data/laanc-ewr.json`. The vertical scale is exaggerated. A positive ceiling is not permission, and a zero-foot grid is not a permanent blanket flight prohibition. Check the current FAA data, restrictions and authorization before operational use.

The photogrammetry study separates real orthomosaic, color elevation and coverage images. It does not interpret RGB colors as calibrated terrain heights. The capture path and exploded aircraft are explanatory illustrations, not recorded telemetry or an aircraft manufacturer's engineering model.

## Deferred audit recommendations

- Do not publish unverified registration numbers, insurance limits, engineering credentials, or contact details.
- Do not turn an unmatched collection into a dated before/after progress comparison.
- Do not label a routine commercial or sporting-event flight as eligible for the FAA emergency SGI process.
- Do not automatically send client confirmations containing sensitive project details.
- The local media-pipeline connection must publish only explicitly approved exports; it must not expose the raw local archive or infer publication rights from AI scores.
