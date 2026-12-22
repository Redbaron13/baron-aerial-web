#!/usr/bin/env bash
# Reference copy. Rex installs this at /opt/bam/migrate-from-portainer.sh.
# Root-only. Run once by hand. The deploy workflow never calls this script.
# The live bamstack containers do not carry io.portainer.* labels.
# This script does not change the label guard in deploy-root.sh.
set -euo pipefail

lib="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/deploy-root.sh"
# shellcheck source=deploy-root.sh
source "$lib"

require_bamstack_project() {
  local project="${1-}"
  project_name_ok "$project" && [[ "$project" == "bamstack" ]]
}

require_migration_flags() {
  local yes="${1-}"
  if [[ "$yes" != "1" ]]; then
    echo "rejected: re-run with --yes after reviewing the compose diff and the rendered config diff" >&2
    return 1
  fi
}

assert_app_env() {
  local file="$1"
  local mode owner
  if [[ -L "$file" || ! -f "$file" || ! -r "$file" ]]; then
    echo "rejected: ${file} is missing or unreadable" >&2
    return 1
  fi
  mode="$(stat -c '%a' "$file")"
  owner="$(stat -c '%u' "$file")"
  if ! secret_file_ok "$mode" "$owner"; then
    echo "rejected: ${file} must be owned by root and mode 0600" >&2
    return 1
  fi
}

compose_relative_paths() {
  awk '
    function indent_of(s) { match(s, /^[ ]*/); return RLENGTH }
    function unquote(v) {
      gsub(/^[ \t]+|[ \t]+$/, "", v)
      if (v ~ /^".*"$/ || v ~ /^'\''.*'\''$/) v = substr(v, 2, length(v) - 2)
      return v
    }
    function emit_if_relative(v) {
      v = unquote(v)
      if (v == "" || v ~ /^\//) return
      print v
    }
    function is_bind_host(host) { return (host ~ /^\./ || host ~ /\// || host ~ /^~/) }
    BEGIN { section = ""; sec_ind = -1; bind = 0 }
    {
      line = $0
      sub(/\r$/, "", line)
      if (match(line, /[ \t]#/)) line = substr(line, 1, RSTART - 1)
      if (line ~ /^[ \t]*$/) next
      ind = indent_of(line)
      content = line
      sub(/^[ ]*/, "", content)
      if (section != "" && ind <= sec_ind && content !~ /^-/) { section = ""; bind = 0 }
      if (content ~ /^build:[ \t]*$/) { section = "build"; sec_ind = ind; bind = 0; next }
      if (content ~ /^build:[ \t]*[^ \t]/) {
        sub(/^build:[ \t]*/, "", content)
        emit_if_relative(content)
        next
      }
      if (content ~ /^volumes:[ \t]*$/) { section = "volumes"; sec_ind = ind; bind = 0; next }
      if (content ~ /^env_file:[ \t]*$/) { section = "env_file"; sec_ind = ind; bind = 0; next }
      if (content ~ /^env_file:[ \t]*[^ \t]/) {
        sub(/^env_file:[ \t]*/, "", content)
        emit_if_relative(content)
        next
      }
      if (section == "build" && content ~ /^context:[ \t]*/) {
        sub(/^context:[ \t]*/, "", content)
        emit_if_relative(content)
        next
      }
      if (section == "env_file") {
        item = content
        sub(/^- [ \t]*/, "", item)
        if (item ~ /^path:[ \t]*/) {
          sub(/^path:[ \t]*/, "", item)
          emit_if_relative(item)
        } else if (item !~ /:/) {
          emit_if_relative(item)
        }
        next
      }
      if (section == "volumes") {
        item = content
        is_item = 0
        if (item ~ /^- /) { is_item = 1; sub(/^- [ \t]*/, "", item); bind = 0 }
        if (item ~ /^type:[ \t]*bind[ \t]*$/) { bind = 1; next }
        if (item ~ /^type:[ \t]*/) { bind = 0; next }
        if (item ~ /^source:[ \t]*/) {
          if (bind) { sub(/^source:[ \t]*/, "", item); emit_if_relative(item) }
          next
        }
        if (is_item && item ~ /:/) {
          host = item
          sub(/:.*/, "", host)
          host = unquote(host)
          if (is_bind_host(host)) emit_if_relative(host)
        }
      }
    }
  ' "$1"
}

refuse_missing_relative_paths() {
  local project_dir="$1"
  local compose_file="$2"
  local rel resolved root
  local failed=0
  root="$(realpath -m "$project_dir")"
  while IFS= read -r rel; do
    [[ -z "$rel" ]] && continue
    resolved="$(realpath -m "${project_dir}/${rel}")"
    if [[ "$resolved" != "$root" && "$resolved" != "$root"/* ]]; then
      echo "rejected: relative path ${rel} does not stay under ${project_dir}" >&2
      failed=1
      continue
    fi
    if [[ ! -e "$resolved" ]]; then
      echo "rejected: relative path ${rel} does not exist under ${project_dir}" >&2
      failed=1
    fi
  done < <(compose_relative_paths "$compose_file")
  [[ "$failed" -eq 0 ]]
}

redact_rendered_config() {
  awk '
    function indent_of(s) { match(s, /^[ ]*/); return RLENGTH }
    BEGIN { env_ind = -1 }
    {
      line = $0
      ind = indent_of(line)
      content = line
      sub(/^[ ]*/, "", content)
      if (content ~ /^environment:[ \t]*$/) { env_ind = ind; print line; next }
      if (env_ind >= 0 && content !~ /^-/ && ind <= env_ind) env_ind = -1
      if (env_ind >= 0 && ind > env_ind) {
        if (content ~ /^-/) {
          item = content
          sub(/^- [ \t]*/, "", item)
          key = item
          sub(/[=:].*/, "", key)
          printf "%*s- %s=<redacted>\n", ind, "", key
          next
        }
        if (content ~ /:/) {
          key = content
          sub(/:.*/, "", key)
          printf "%*s%s: <redacted>\n", ind, "", key
          next
        }
      }
      print line
    }
  ' "$1"
}

rendered_env_fingerprint() {
  awk '
    function indent_of(s) { match(s, /^[ ]*/); return RLENGTH }
    BEGIN { env_ind = -1 }
    {
      line = $0
      ind = indent_of(line)
      content = line
      sub(/^[ ]*/, "", content)
      if (content ~ /^environment:[ \t]*$/) { env_ind = ind; next }
      if (env_ind >= 0 && content !~ /^-/ && ind <= env_ind) env_ind = -1
      if (env_ind >= 0 && ind > env_ind) print line
    }
  ' "$1" | sha256sum | awk '{ print $1 }'
}

if [[ "${BASH_SOURCE[0]}" != "$0" ]]; then
  return 0
fi

if [[ "${EUID}" -ne 0 ]]; then
  echo "rejected: migrate-from-portainer.sh must be run as root" >&2
  exit 1
fi

yes=0
stopped=0
live_compose="/data/compose/8/compose.production.yml"
while [[ "$#" -gt 0 ]]; do
  case "$1" in
    --yes) yes=1 ;;
    --portainer-stopped) stopped=1 ;;
    --)
      shift
      break
      ;;
    -*)
      echo "rejected: unknown option ${1}" >&2
      exit 1
      ;;
    *)
      live_compose="$1"
      ;;
  esac
  shift
done

env_file="/opt/bam/secrets/app.env"
conf="/opt/bam/deploy.conf"
releases="/opt/bam/releases"
lock_dir="/opt/bam/lock"
current_src="${releases}/current/src"
current_compose="${current_src}/compose.production.yml"
marker="${releases}/current/migrated-from-portainer"
portainer_env="$(dirname "$live_compose")/stack.env"

assert_app_env "$env_file"
assert_deploy_conf "$conf"
project="$(read_conf_value "$conf" BAM_COMPOSE_PROJECT)"
if ! require_bamstack_project "$project"; then
  echo "rejected: BAM_COMPOSE_PROJECT must be bamstack so existing volumes carry over" >&2
  exit 1
fi
stack_manager="$(read_conf_value "$conf" BAM_STACK_MANAGER)"
if [[ "$stack_manager" != "compose" ]]; then
  echo "rejected: BAM_STACK_MANAGER must be compose" >&2
  exit 1
fi
if [[ -L "$current_src" || -L "$current_compose" || ! -f "$current_compose" ]]; then
  echo "rejected: ${current_compose} is missing. Seed releases/current/src from the live layout before migrating." >&2
  exit 1
fi
if [[ -L "$live_compose" || ! -f "$live_compose" ]]; then
  echo "rejected: live Portainer compose file ${live_compose} is missing" >&2
  exit 1
fi
if [[ -L "$portainer_env" || ! -f "$portainer_env" || ! -r "$portainer_env" ]]; then
  echo "rejected: Portainer stack env ${portainer_env} is missing or unreadable" >&2
  exit 1
fi
if ! refuse_missing_relative_paths "$current_src" "$current_compose"; then
  exit 1
fi

echo "Diff of the live Portainer compose file against the seeded source:"
diff -u "$live_compose" "$current_compose" || true

umask 077
live_cfg="$(mktemp)"
new_cfg="$(mktemp)"
live_redacted="$(mktemp)"
new_redacted="$(mktemp)"
trap 'rm -f "$live_cfg" "$new_cfg" "$live_redacted" "$new_redacted"' EXIT
live_dir="$(dirname "$live_compose")"
if ! docker compose -p "$project" --project-directory "$live_dir" --env-file "$portainer_env" -f "$live_compose" config >"$live_cfg"; then
  echo "rejected: could not render the Portainer compose file" >&2
  exit 1
fi
if ! docker compose -p "$project" --project-directory "$current_src" --env-file "$env_file" -f "$current_compose" config >"$new_cfg"; then
  echo "rejected: could not render the seeded compose file" >&2
  exit 1
fi
redact_rendered_config "$live_cfg" >"$live_redacted"
redact_rendered_config "$new_cfg" >"$new_redacted"
echo "Diff of docker compose config. Environment values are redacted. The env files are not printed."
diff -u "$live_redacted" "$new_redacted" || true
if [[ "$(rendered_env_fingerprint "$live_cfg")" != "$(rendered_env_fingerprint "$new_cfg")" ]]; then
  echo "Rendered environment values differ. Their values are not printed."
fi
if ! require_migration_flags "$yes"; then
  exit 1
fi

install -d -m 0700 -o root -g root "$lock_dir"
exec 9>"${lock_dir}/deploy.lock"
flock -w 600 9

record_dir="${releases}/current/portainer-migration"
install -d -m 0700 -o root -g root "$record_dir"
live_compose_cmd=(docker compose -p "$project" --project-directory "$live_dir" --env-file "$portainer_env" -f "$live_compose")
printf 'absent\n' >"${record_dir}/site.image-id"
printf 'absent\n' >"${record_dir}/outbox.image-id"
while IFS= read -r id; do
  [[ -z "$id" ]] && continue
  service="$(docker inspect --format '{{index .Config.Labels "com.docker.compose.service"}}' "$id")"
  image_id="$(docker inspect --format '{{.Image}}' "$id")"
  case "$service" in
    site) printf '%s\n' "$image_id" >"${record_dir}/site.image-id" ;;
    brief-outbox) printf '%s\n' "$image_id" >"${record_dir}/outbox.image-id" ;;
  esac
done < <("${live_compose_cmd[@]}" ps -a -q)

previous_sha="absent"
if ! live_sha="$("${live_compose_cmd[@]}" exec -T site node -e 'fetch("http://127.0.0.1:3000/version.json").then(async (response) => { if (!response.ok) process.exit(1); const body = await response.json(); process.stdout.write(typeof body.sha === "string" ? body.sha : ""); }).catch(() => process.exit(1))')"; then
  echo "rejected: live /version.json did not return HTTP 200. Stop before taking the stack down." >&2
  exit 1
fi
if is_sha "$live_sha"; then
  previous_sha="$live_sha"
fi
printf '%s\n' "$previous_sha" >"${record_dir}/version.sha"
echo "Recorded image ids in ${record_dir} and live SHA ${previous_sha}."

if [[ "$stopped" -ne 1 ]]; then
  echo "Stop the bamstack stack in the Portainer UI. Do not press Delete stack. That would run compose down and take the site offline."
  echo "This script does not call the Portainer API."
  if [[ ! -t 0 ]]; then
    echo "rejected: pass --portainer-stopped after stopping the stack in Portainer" >&2
    exit 1
  fi
  echo "Press enter when the stack is stopped."
  read -r _
fi

compose=(docker compose -p "$project" --project-directory "$current_src" --env-file "$env_file" -f "$current_compose")
migration_failed() {
  echo "$1" >&2
  echo "Running: docker compose -p ${project} --project-directory ${current_src} --env-file ${env_file} -f ${current_compose} down" >&2
  echo "This down does not pass -v. Never use remove-volumes." >&2
  if ! "${compose[@]}" down; then
    echo "compose down failed. Do not retry with -v, --volumes, or remove-volumes." >&2
  fi
  echo "Start the bamstack stack again in Portainer. Do not press Delete stack." >&2
  echo "Recorded image ids: ${record_dir}/site.image-id and ${record_dir}/outbox.image-id" >&2
  echo "Previous SHA: ${previous_sha}" >&2
  exit 1
}
if ! "${compose[@]}" up -d --no-build; then
  migration_failed "Migration failed during up."
fi
if is_sha "$previous_sha"; then
  if ! wait_for_version "$previous_sha"; then
    migration_failed "Health check failed."
  fi
elif ! wait_for_version_http || ! image_ids_match "$record_dir"; then
  migration_failed "Health check failed."
fi

date -u +%Y-%m-%dT%H:%M:%SZ >"$marker"
chmod 0640 "$marker"
echo "Migration marker written to ${marker}."
