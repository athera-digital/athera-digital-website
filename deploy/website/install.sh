#!/usr/bin/env bash
# One-time (idempotent) VPS bootstrap of the website runtime. Run from a checkout as root:
#   sudo deploy/website/install.sh <image tag>
# Creates /srv/athera/internal/website, app.env from .env.example (first run only), the deploy
# allowlist entry, and starts the container. app.env and .env hold no secrets.
set -euo pipefail

tag=${1:?usage: install.sh <image tag>}
src=$(cd "$(dirname "$0")" && pwd)
dir=/srv/athera/internal/website

[[ $EUID -eq 0 ]] || { echo "run as root" >&2; exit 1; }
install -d -m 755 "$dir"
install -m 644 "$src/compose.yaml" "$dir/compose.yaml"
[[ -f $dir/app.env ]] || install -m 644 "$src/../../.env.example" "$dir/app.env"

grep -q '^website ' /srv/athera/deploy-allowlist || echo "website $dir" >>/srv/athera/deploy-allowlist

printf 'IMAGE_TAG=%s\n' "$tag" >"$dir/.env"
chmod 644 "$dir/.env"

cd "$dir"
docker compose up -d
echo "website up with tag $tag"
