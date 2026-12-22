import assert from "node:assert/strict";
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, symlinkSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const script = join(root, "scripts/server/deploy.sh");
const rootScript = join(root, "scripts/server/deploy-root.sh");
const workflow = join(root, ".github/workflows/deploy.yml");

function runSha(command) {
  return spawnSync("bash", [script], {
    env: { ...process.env, SSH_ORIGINAL_COMMAND: command },
    encoding: "utf8",
  });
}

test("is_sha accepts a 40-character lowercase hex SHA", () => {
  const sha = "abc123def456abc123def456abc123def456abcd";
  const result = spawnSync(
    "bash",
    ["-c", 'source "$1"; is_sha "$2"', "bash", script, sha],
    { encoding: "utf8" },
  );
  assert.equal(result.status, 0, result.stderr);
});

test("deploy.sh rejects a bad SHA before git or sudo", () => {
  const result = runSha("not-a-sha");
  assert.equal(result.status, 1);
  assert.match(result.stderr, /rejected/);
  assert.equal(result.stdout.includes("sudo"), false);
});

test("deploy.sh rejects a command smuggled after a SHA", () => {
  const result = runSha(`${"a".repeat(40)};touch /tmp/bam-deploy-rejected`);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /rejected/);
});

test("the deploy workflow is push-to-main only and pins actions", () => {
  const text = readFileSync(workflow, "utf8");
  assert.equal(text.includes("pull_request_target"), false);
  assert.equal(text.includes("Skipping deploy"), false);
  assert.match(text, /::error title=Deploy secrets missing::/);
  assert.match(text, /permissions:\n {2}contents: read/);
  assert.match(text, /environment: production/);
  assert.equal(text.includes("actions/checkout"), false);
  assert.match(text, /tailscale\/github-action@064b10558093f38325e838ddea35486bdc6b1d5c/);
  assert.match(text, /appleboy\/ssh-action@0ff4204d59e8e51228ff73bce53f80d53301dee2/);
  assert.match(text, /tags: tag:ci/);
});

test("migration stays on bamstack and is not part of the workflow", () => {
  const migration = join(root, "scripts/server/migrate-from-portainer.sh");
  const ok = spawnSync(
    "bash",
    ["-c", 'source "$1"; require_bamstack_project bamstack', "bash", migration],
    { encoding: "utf8" },
  );
  assert.equal(ok.status, 0, ok.stderr);
  const other = spawnSync(
    "bash",
    ["-c", 'source "$1"; if require_bamstack_project other; then exit 0; else exit 3; fi', "bash", migration],
    { encoding: "utf8" },
  );
  assert.equal(other.status, 3);
  const flags = spawnSync(
    "bash",
    ["-c", 'source "$1"; require_migration_flags 0', "bash", migration],
    { encoding: "utf8" },
  );
  assert.equal(flags.status, 1);
  assert.match(flags.stderr, /--yes/);
  const mode = spawnSync(
    "bash",
    ["-c", 'source "$1"; secret_file_ok 600 0 && ! secret_file_ok 640 0 && ! secret_file_ok 600 1000', "bash", rootScript],
    { encoding: "utf8" },
  );
  assert.equal(mode.status, 0, mode.stderr);
});

test("migration checks relative paths and redacts rendered env values", () => {
  const migration = join(root, "scripts/server/migrate-from-portainer.sh");
  const dir = mkdtempSync(join(tmpdir(), "bam-migrate-"));
  writeFileSync(join(dir, "Dockerfile"), "FROM scratch\n");
  writeFileSync(join(dir, "local.env"), "TOKEN=present\n");
  mkdirSync(join(dir, "data"));
  const compose = join(dir, "compose.yml");
  writeFileSync(
    compose,
    [
      "services:",
      "  site:",
      "    build:",
      "      context: .",
      "    env_file:",
      "      - path: ./local.env",
      "    volumes:",
      "      - ./data:/data",
      "      - named:/data",
      "      - /var/abs:/abs",
      "      - type: bind",
      "        source: ./data",
      "        target: /srv",
      "",
    ].join("\n"),
  );
  const present = spawnSync(
    "bash",
    ["-c", 'source "$1"; refuse_missing_relative_paths "$2" "$3"', "bash", migration, dir, compose],
    { encoding: "utf8" },
  );
  assert.equal(present.status, 0, present.stderr);
  writeFileSync(
    compose,
    ["services:", "  site:", "    build:", "      context: ./missing", "    volumes:", "      - named:/data", ""].join("\n"),
  );
  const missing = spawnSync(
    "bash",
    ["-c", 'source "$1"; refuse_missing_relative_paths "$2" "$3"', "bash", migration, dir, compose],
    { encoding: "utf8" },
  );
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /does not exist/);
  writeFileSync(join(dirname(dir), "outside.env"), "TOKEN=outside\n");
  writeFileSync(
    compose,
    ["services:", "  site:", "    env_file:", "      - ../outside.env", ""].join("\n"),
  );
  const outside = spawnSync(
    "bash",
    ["-c", 'source "$1"; refuse_missing_relative_paths "$2" "$3"', "bash", migration, dir, compose],
    { encoding: "utf8" },
  );
  assert.equal(outside.status, 1);
  assert.match(outside.stderr, /does not stay under/);
  const rendered = join(dir, "rendered.yml");
  writeFileSync(
    rendered,
    ["services:", "  site:", "    environment:", "      DATABASE_URL: postgres://secret", "      NODE_ENV: production", "    image: baronaerial-site:latest", ""].join("\n"),
  );
  const redacted = spawnSync(
    "bash",
    ["-c", 'source "$1"; redact_rendered_config "$2"', "bash", migration, rendered],
    { encoding: "utf8" },
  );
  assert.equal(redacted.status, 0, redacted.stderr);
  assert.equal(redacted.stdout.includes("postgres://secret"), false);
  assert.match(redacted.stdout, /DATABASE_URL: <redacted>/);
  assert.match(redacted.stdout, /baronaerial-site:latest/);
  const otherRendered = join(dir, "rendered-other.yml");
  writeFileSync(
    otherRendered,
    ["services:", "  site:", "    environment:", "      DATABASE_URL: postgres://other", "      NODE_ENV: production", "    image: baronaerial-site:latest", ""].join("\n"),
  );
  const same = spawnSync(
    "bash",
    ["-c", 'source "$1"; test "$(rendered_env_fingerprint "$2")" != "$(rendered_env_fingerprint "$3")"', "bash", migration, rendered, otherRendered],
    { encoding: "utf8" },
  );
  assert.equal(same.status, 0, same.stderr);
  const text = readFileSync(migration, "utf8");
  assert.match(text, /docker compose config/);
  assert.match(text, /stack\.env/);
  assert.match(text, /--env-file/);
  assert.match(text, /"\$\{compose\[@\]\}" down/);
  assert.match(text, /does not pass -v/);
  assert.match(text, /Never use remove-volumes/);
  assert.equal(text.includes('"${compose[@]}" down -v'), false);
  assert.equal(text.includes('"${compose[@]}" down --volumes'), false);
  assert.equal(text.includes("api/stacks"), false);
  const docs = readFileSync(join(root, "DEPLOY.md"), "utf8");
  assert.match(docs, /not approved yet/);
  assert.match(docs, /remove-volumes/);
  assert.match(docs, /io\.portainer\.\*/);
});

test("deploy scripts and DEPLOY.md use the renamed repository", () => {
  const rootText = readFileSync(rootScript, "utf8");
  const docs = readFileSync(join(root, "DEPLOY.md"), "utf8");
  assert.match(rootText, /git@github\.com:Redbaron13\/baron-aerial-web\.git/);
  assert.match(docs, /git@github\.com:Redbaron13\/baron-aerial-web\.git/);
  assert.equal(rootText.includes("baronaerialsite1-2pub"), false);
  assert.equal(docs.includes("baronaerialsite1-2pub"), false);
});

test("the mirror fetch updates refs/heads/main and does not use require_exact_tip", () => {
  const text = readFileSync(rootScript, "utf8");
  assert.match(text, /fetch --prune origin "\+refs\/heads\/main:refs\/heads\/main"/);
  assert.match(text, /UserKnownHostsFile=\/opt\/bam\/github_known_hosts/);
  assert.match(text, /src\.new/);
  assert.equal(text.includes("require_exact_tip"), false);
  assert.equal(text.includes('rm -rf "${releases}/current/src"'), false);
});

test("compose project comes from deploy.conf and Portainer labels abort", () => {
  const dir = mkdtempSync(join(tmpdir(), "bam-deploy-"));
  const conf = join(dir, "deploy.conf");
  writeFileSync(conf, "BAM_COMPOSE_PROJECT=baronaerial\nBAM_STACK_MANAGER=compose\n");
  chmodSync(conf, 0o640);
  const project = spawnSync(
    "bash",
    ["-c", 'source "$1"; read_conf_value "$2" BAM_COMPOSE_PROJECT', "bash", rootScript, conf],
    { encoding: "utf8" },
  );
  assert.equal(project.status, 0, project.stderr);
  assert.equal(project.stdout.trim(), "baronaerial");
  const uppercase = spawnSync(
    "bash",
    ["-c", 'source "$1"; if project_name_ok "$2"; then exit 0; else exit 3; fi', "bash", rootScript, "Baronaerial"],
    { encoding: "utf8" },
  );
  assert.equal(uppercase.status, 3);
  const duplicate = join(dir, "duplicate.conf");
  writeFileSync(duplicate, "BAM_COMPOSE_PROJECT=one\nBAM_COMPOSE_PROJECT=two\n");
  const twice = spawnSync(
    "bash",
    ["-c", 'source "$1"; read_conf_value "$2" BAM_COMPOSE_PROJECT', "bash", rootScript, duplicate],
    { encoding: "utf8" },
  );
  assert.equal(twice.status, 1);
  assert.match(twice.stderr, /exactly once/);
  const link = join(dir, "link.conf");
  symlinkSync(conf, link);
  const linked = spawnSync(
    "bash",
    ["-c", 'source "$1"; assert_deploy_conf "$2"', "bash", rootScript, link],
    { encoding: "utf8" },
  );
  assert.equal(linked.status, 1);
  assert.match(linked.stderr, /symlink/);
  const loose = join(dir, "loose.conf");
  writeFileSync(loose, "BAM_COMPOSE_PROJECT=baronaerial\n");
  chmodSync(loose, 0o644);
  const looseMode = spawnSync(
    "bash",
    ["-c", 'source "$1"; assert_deploy_conf "$2"', "bash", rootScript, loose],
    { encoding: "utf8" },
  );
  assert.equal(looseMode.status, 1);
  assert.match(looseMode.stderr, /0600 or 0640/);
  const labels = spawnSync(
    "bash",
    ["-c", 'source "$1"; if labels_include_portainer "$2"; then exit 0; else exit 3; fi', "bash", rootScript, '{"io.portainer.stack.name":"site"}'],
    { encoding: "utf8" },
  );
  assert.equal(labels.status, 0);
  const plain = spawnSync(
    "bash",
    ["-c", 'source "$1"; if labels_include_portainer "$2"; then exit 0; else exit 3; fi', "bash", rootScript, '{"com.docker.compose.project":"baronaerial"}'],
    { encoding: "utf8" },
  );
  assert.equal(plain.status, 3);
  const rootText = readFileSync(rootScript, "utf8");
  assert.match(rootText, /git -c safe\.directory="\$mirror" -C "\$mirror" archive "\$sha"/);
  assert.match(rootText, /ps -a -q/);
  assert.match(rootText, /prev-src/);
  assert.match(rootText, /mirror\.git/);
  assert.match(rootText, /release-dir/);
  assert.match(rootText, /\.Image/);
  assert.match(rootText, /rel-\$\{stamp\}/);
  assert.match(rootText, /BAM_STACK_MANAGER/);
  assert.match(rootText, /migrated-from-portainer/);
  const migration = readFileSync(join(root, "scripts/server/migrate-from-portainer.sh"), "utf8");
  assert.match(migration, /--portainer-stopped/);
  assert.match(migration, /\/data\/compose\/8\/compose\.production\.yml/);
  assert.match(migration, /ps -a -q/);
  assert.match(migration, /bamstack/);
  assert.equal(migration.includes("api/stacks"), false);
  assert.equal(readFileSync(workflow, "utf8").includes("migrate-from-portainer"), false);
  assert.equal(rootText.includes('wait_for_version ""'), false);
  assert.equal(rootText.includes("baronaerial-site:previous"), false);
  assert.match(rootText, /SECONDS \+ 120/);
  assert.match(rootText, /\/opt\/bam\/lock/);
  const deployText = readFileSync(script, "utf8");
  assert.equal(deployText.includes("git "), false);
  assert.match(deployText, /exec sudo -- \/opt\/bam\/deploy-root\.sh "\$sha"/);
});
