#!/usr/bin/env bash
#
# Copies the finished build from dist/ to the server. The CI runs this after the
# tests (.github/workflows/test.yml).
#
#   MAP_DEPLOY_TARGET=map-deploy@server.example ./deploy.sh
#
# The server decides where the files go: its SSH key can only write to the map's
# directory, so the path here is relative to that.

set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")"

: "${MAP_DEPLOY_TARGET:?set it to user@host}"

# --delete-after below removes what the build does not contain, so never copy an
# empty or half-finished one.
for file in index.html ngsw.json ngsw-worker.js; do
    if [ ! -s "dist/${file}" ]; then
        echo "ERROR: dist/${file} is missing, build first" >&2
        exit 1
    fi
done
if ! grep -q '<base href="/map/"' dist/index.html; then
    echo "ERROR: dist/ was not built with --base-href=/map/" >&2
    exit 1
fi

# --delay-updates puts all new files in place at the end, so that visitors do not
# get a new page whose scripts are still on their way. --checksum leaves files alone
# whose content is the same, so browsers do not load them again after a deployment.
rsync --recursive --checksum --perms --chmod=D755,F644 --compress \
    --delay-updates --delete-after --stats \
    dist/ "${MAP_DEPLOY_TARGET}:/"
