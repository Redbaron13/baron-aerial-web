#!/usr/bin/env bash
# Reference copy. Rex installs this at /opt/bam/deploy.sh.
# authorized_keys forces this command. The client command is only $SSH_ORIGINAL_COMMAND.
set -euo pipefail

is_sha() {
  local candidate="${1-}"
  [[ "$candidate" =~ ^[0-9a-f]{40}$ ]]
}

if [[ "${BASH_SOURCE[0]}" != "$0" ]]; then
  return 0
fi

sha="${SSH_ORIGINAL_COMMAND-}"
if ! is_sha "$sha"; then
  echo "rejected: SSH_ORIGINAL_COMMAND is not a 40-character lowercase hex SHA" >&2
  exit 1
fi

exec sudo -- /opt/bam/deploy-root.sh "$sha"
