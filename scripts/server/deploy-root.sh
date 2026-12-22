#!/usr/bin/env bash
# Reference copy. Rex installs this at /opt/bam/deploy-root.sh.
# Root-owned. The deploy user may run only this path, with one 40-hex argument.
set -euo pipefail

is_sha() {
  local candidate="${1-}"
  [[ "$candidate" =~ ^[0-9a-f]{40}$ ]]
}

project_name_ok() {
  local project="${1-}"
  [[ "$project" =~ ^[a-z0-9][a-z0-9_-]{0,62}$ ]]
}

conf_mode_ok() {
  local mode="${1-}"
  [[ "$mode" == "600" || "$mode" == "640" || "$mode" == "0600" || "$mode" == "0640" ]]
}

secret_file_ok() {
  local mode="${1-}"
  local owner="${2-}"
  [[ ( "$mode" == "600" || "$mode" == "0600" ) && "$owner" == "0" ]]
}

count_key_lines() {
  local conf="$1"
  local key="$2"
  grep -c -E "^${key}=" "$conf" || true
}

read_conf_value() {
  local conf="$1"
  local key="$2"
  local count value
  count="$(count_key_lines "$conf" "$key")"
  if [[ "$count" != "1" ]]; then
    echo "rejected: ${key} must appear exactly once" >&2
    return 1
  fi
  value="$(sed -n "s/^${key}=\\(.*\\)\$/\\1/p" "$conf")"
  value="${value//$'\r'/}"
  value="${value#"${value%%[![:space:]]*}"}"
  value="${value%"${value##*[![:space:]]}"}"
  value="${value#\"}"
  value="${value%\"}"
  printf '%s\n' "$value"
}

assert_deploy_conf() {
  local conf="$1"
  local mode owner
  if [[ -L "$conf" || ! -f "$conf" ]]; then
    echo "rejected: ${conf} must be a regular file, not a symlink" >&2
    return 1
  fi
  mode="$(stat -c '%a' "$conf")"
  owner="$(stat -c '%u' "$conf")"
  if ! conf_mode_ok "$mode"; then
    echo "rejected: ${conf} mode must be 0600 or 0640" >&2
    return 1
  fi
  if [[ "$owner" != "0" ]]; then
    echo "rejected: ${conf} must be owned by root" >&2
    return 1
  fi
}

labels_include_portainer() {
  local labels="$1"
  [[ "$labels" == *'"io.portainer'* ]]
}

wait_for_version() {
  local expected="$1"
  local deadline delay
  if ! is_sha "$expected"; then
    echo "rejected: health check requires a 40-character SHA" >&2
    return 1
  fi
  deadline=$((SECONDS + 120))
  delay=2
  while [[ "$SECONDS" -lt "$deadline" ]]; do
    if "${compose[@]}" exec -T site node -e 'fetch("http://127.0.0.1:3000/version.json").then(async (response) => { if (!response.ok) process.exit(1); const body = await response.json(); if (body.sha !== process.argv[1]) process.exit(1); }).catch(() => process.exit(1))' "$expected"; then
      return 0
    fi
    sleep "$delay"
    if [[ "$delay" -lt 20 ]]; then
      delay=$((delay * 2))
    fi
  done
  return 1
}

wait_for_version_http() {
  local deadline delay
  deadline=$((SECONDS + 120))
  delay=2
  while [[ "$SECONDS" -lt "$deadline" ]]; do
    if "${compose[@]}" exec -T site node -e 'fetch("http://127.0.0.1:3000/version.json").then((response) => process.exit(response.ok ? 0 : 1)).catch(() => process.exit(1))'; then
      return 0
    fi
    sleep "$delay"
    if [[ "$delay" -lt 20 ]]; then
      delay=$((delay * 2))
    fi
  done
  return 1
}

image_ids_match() {
  local record_dir="$1"
  local id service image_id
  local site_recorded outbox_recorded site_live="absent" outbox_live="absent"
  site_recorded="$(tr -d '[:space:]' <"${record_dir}/site.image-id")"
  outbox_recorded="$(tr -d '[:space:]' <"${record_dir}/outbox.image-id")"
  if [[ "$site_recorded" == "absent" && "$outbox_recorded" == "absent" ]]; then
    return 1
  fi
  while IFS= read -r id; do
    [[ -z "$id" ]] && continue
    service="$(docker inspect --format '{{index .Config.Labels "com.docker.compose.service"}}' "$id")"
    image_id="$(docker inspect --format '{{.Image}}' "$id")"
    case "$service" in
      site) site_live="$image_id" ;;
      brief-outbox) outbox_live="$image_id" ;;
    esac
  done < <("${compose[@]}" ps -a -q)
  if [[ "$site_recorded" != "absent" && "$site_live" != "$site_recorded" ]]; then
    return 1
  fi
  if [[ "$outbox_recorded" != "absent" && "$outbox_live" != "$outbox_recorded" ]]; then
    return 1
  fi
}

if [[ "${BASH_SOURCE[0]}" != "$0" ]]; then
  return 0
fi

sha="${1-}"
if ! is_sha "$sha"; then
  echo "rejected: argument is not a 40-character lowercase hex SHA" >&2
  exit 1
fi

mirror="/opt/bam/mirror.git"
env_file="/opt/bam/secrets/app.env"
conf="/opt/bam/deploy.conf"
releases="/opt/bam/releases"
lock_dir="/opt/bam/lock"
remote="git@github.com:Redbaron13/baron-aerial-web.git"
site_image="baronaerial-site:latest"
outbox_image="baronaerial-outbox:latest"
current_src="${releases}/current/src"
current_compose="${current_src}/compose.production.yml"

if [[ ! -f "$env_file" || ! -r "$env_file" ]]; then
  echo "rejected: ${env_file} is missing" >&2
  exit 1
fi
assert_deploy_conf "$conf"
project="$(read_conf_value "$conf" BAM_COMPOSE_PROJECT)"
if ! project_name_ok "$project"; then
  echo "rejected: BAM_COMPOSE_PROJECT is unset or invalid" >&2
  exit 1
fi
stack_manager="$(read_conf_value "$conf" BAM_STACK_MANAGER)"
if [[ "$stack_manager" != "compose" ]]; then
  echo "rejected: BAM_STACK_MANAGER must be compose" >&2
  exit 1
fi
if [[ ! -f "${releases}/current/migrated-from-portainer" ]]; then
  echo "rejected: Portainer migration marker is missing. Run /opt/bam/migrate-from-portainer.sh once, by hand, before automatic deploy." >&2
  exit 1
fi

install -d -m 0700 -o root -g root "$lock_dir"
exec 9>"${lock_dir}/deploy.lock"
flock -w 600 9

export GIT_SSH_COMMAND="ssh -i /opt/bam/github_deploy_key -o IdentitiesOnly=yes -o StrictHostKeyChecking=yes -o UserKnownHostsFile=/opt/bam/github_known_hosts"
git -c safe.directory="$mirror" -C "$mirror" remote set-url origin "$remote"
git -c safe.directory="$mirror" -C "$mirror" fetch --prune origin "+refs/heads/main:refs/heads/main"
tip="$(git -c safe.directory="$mirror" -C "$mirror" rev-parse refs/heads/main)"
if [[ "$sha" != "$tip" ]]; then
  echo "rejected: SHA is not the tip of origin/main" >&2
  exit 1
fi
git -c safe.directory="$mirror" -C "$mirror" merge-base --is-ancestor "$sha" refs/heads/main

abort_if_portainer() {
  local id labels found
  local -a ids=()
  for found in \
    "$(docker ps -aq --filter "label=com.docker.compose.project=${project}")" \
    "$(docker ps -aq --filter ancestor=baronaerial-site:latest)" \
    "$(docker ps -aq --filter ancestor=baronaerial-outbox:latest)"
  do
    if [[ -n "$found" ]]; then
      # shellcheck disable=SC2206
      ids+=($found)
    fi
  done
  for id in "${ids[@]+"${ids[@]}"}"; do
    labels="$(docker inspect --format '{{json .Config.Labels}}' "$id")"
    if labels_include_portainer "$labels"; then
      echo "aborted: compose project ${project} is managed by Portainer. Use a Portainer stack webhook, or move the stack to plain compose before deploying." >&2
      exit 1
    fi
  done
}

running_ids_match() {
  image_ids_match "$run_dir"
}

abort_if_portainer

if [[ -L "$current_src" || -L "$current_compose" || ! -f "$current_compose" ]]; then
  echo "rejected: ${current_compose} is missing. Seed releases/current/src from the live layout before the first deploy." >&2
  exit 1
fi

inspect_compose=(docker compose -p "$project" --project-directory "$current_src" --env-file "$env_file" -f "$current_compose")

install -d -m 0700 -o root -g root "$releases"
stamp="$(date -u +%Y%m%dT%H%M%SZ)"
run_dir="${releases}/${stamp}"
mkdir -m 0700 "$run_dir"
cp -a "$current_src" "${run_dir}/prev-src"
printf 'absent\n' >"${run_dir}/site.image-id"
printf 'absent\n' >"${run_dir}/outbox.image-id"
while IFS= read -r id; do
  [[ -z "$id" ]] && continue
  service="$(docker inspect --format '{{index .Config.Labels "com.docker.compose.service"}}' "$id")"
  image_id="$(docker inspect --format '{{.Image}}' "$id")"
  case "$service" in
    site)
      printf '%s\n' "$image_id" >"${run_dir}/site.image-id"
      docker tag "$image_id" "baronaerial-site:rel-${stamp}"
      ;;
    brief-outbox)
      printf '%s\n' "$image_id" >"${run_dir}/outbox.image-id"
      docker tag "$image_id" "baronaerial-outbox:rel-${stamp}"
      ;;
  esac
done < <("${inspect_compose[@]}" ps -a -q)

previous_sha="absent"
if live_sha="$("${inspect_compose[@]}" exec -T site node -e 'fetch("http://127.0.0.1:3000/version.json").then(async (response) => { if (!response.ok) process.exit(1); const body = await response.json(); process.stdout.write(body.sha || ""); }).catch(() => process.exit(1))')"; then
  if is_sha "$live_sha"; then
    previous_sha="$live_sha"
  fi
fi
if [[ "$previous_sha" == "absent" && -f "${releases}/current/deployed.sha" ]]; then
  candidate="$(tr -d '[:space:]' <"${releases}/current/deployed.sha")"
  if is_sha "$candidate"; then
    previous_sha="$candidate"
  fi
fi
printf '%s\n' "$previous_sha" >"${run_dir}/previous.sha"

source_dir="${run_dir}/src"
mkdir -m 0700 "$source_dir"
git -c safe.directory="$mirror" -C "$mirror" archive "$sha" | tar -x -C "$source_dir"
new_compose="${source_dir}/compose.production.yml"
compose=(docker compose -p "$project" --project-directory "$source_dir" --env-file "$env_file" -f "$new_compose")

prune_releases() {
  local live="" run old
  local -a runs=()
  local -a prunable=()
  if [[ -f "${releases}/current/release-dir" ]]; then
    live="$(tr -d '[:space:]' <"${releases}/current/release-dir")"
  fi
  while IFS= read -r run; do
    [[ -z "$run" ]] && continue
    runs+=("$run")
  done < <(find "$releases" -mindepth 1 -maxdepth 1 -type d ! -name current | sort)
  for run in "${runs[@]+"${runs[@]}"}"; do
    old="$(basename "$run")"
    if [[ "$run" == "$run_dir" || "$old" == "$live" ]]; then
      continue
    fi
    prunable+=("$run")
  done
  while [[ "${#runs[@]}" -gt 5 && "${#prunable[@]}" -gt 0 ]]; do
    old="$(basename "${prunable[0]}")"
    docker rmi "baronaerial-site:rel-${old}" "baronaerial-outbox:rel-${old}" >/dev/null 2>&1 || true
    rm -rf "${prunable[0]}"
    if [[ "${#prunable[@]}" -gt 1 ]]; then
      prunable=("${prunable[@]:1}")
    else
      prunable=()
    fi
    runs=()
    while IFS= read -r run; do
      [[ -z "$run" ]] && continue
      runs+=("$run")
    done < <(find "$releases" -mindepth 1 -maxdepth 1 -type d ! -name current | sort)
  done
}

rollback() {
  local saved="${run_dir}/prev-src/compose.production.yml"
  local saved_dir="${run_dir}/prev-src"
  restore_one() {
    local id_file="$1"
    local name="$2"
    local id
    id="$(tr -d '[:space:]' <"$id_file")"
    if [[ -z "$id" || "$id" == "absent" ]]; then
      echo "rollback: no recorded image for ${name}" >&2
      return 1
    fi
    docker tag "$id" "$name"
  }
  restore_one "${run_dir}/site.image-id" "$site_image" || true
  restore_one "${run_dir}/outbox.image-id" "$outbox_image" || true
  if [[ ! -f "$saved" ]]; then
    echo "rollback health: failed" >&2
    return 1
  fi
  compose=(docker compose -p "$project" --project-directory "$saved_dir" --env-file "$env_file" -f "$saved")
  if ! "${compose[@]}" up -d --no-build; then
    echo "rollback health: failed" >&2
    return 1
  fi
  if is_sha "$previous_sha"; then
    if wait_for_version "$previous_sha"; then
      echo "rollback health: ok" >&2
      return 0
    fi
    echo "rollback health: failed" >&2
    return 1
  fi
  if running_ids_match; then
    echo "rollback health: ok" >&2
    return 0
  fi
  echo "rollback health: failed" >&2
  return 1
}

fail_deploy() {
  if ! rollback; then
    echo "rollback verification failed" >&2
  fi
  exit 1
}

if ! "${compose[@]}" build --build-arg "BUILD_SHA=${sha}"; then
  fail_deploy
fi

if ! "${compose[@]}" up -d; then
  fail_deploy
fi

if ! wait_for_version "$sha"; then
  echo "health check failed for ${sha}" >&2
  fail_deploy
fi

rm -rf "${releases}/current/src.new"
cp -a "$source_dir" "${releases}/current/src.new"
if [[ -d "${releases}/current/src" || -L "${releases}/current/src" ]]; then
  rm -rf "${releases}/current/src.old"
  mv "${releases}/current/src" "${releases}/current/src.old"
fi
if ! mv "${releases}/current/src.new" "${releases}/current/src"; then
  if [[ -d "${releases}/current/src.old" ]]; then
    mv "${releases}/current/src.old" "${releases}/current/src"
  fi
  echo "rejected: could not replace releases/current/src" >&2
  exit 1
fi
rm -rf "${releases}/current/src.old"
printf '%s\n' "$stamp" >"${releases}/current/release-dir"
chmod 0640 "${releases}/current/release-dir"
printf '%s\n' "$sha" >"${releases}/current/deployed.sha"
chmod 0640 "${releases}/current/deployed.sha"
prune_releases
