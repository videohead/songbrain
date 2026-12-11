#!/bin/sh
# Start songbrain (prod profile) and wait for it to serve.
set -eu
DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
PROJECT=songbrain
COMPOSE="$DIR/docker-compose.yml"
PROFILE=prod
HEALTH="http://127.0.0.1:${SONGBRAIN_PORT:-8938}/"
export SONGBRAIN_PORT="${SONGBRAIN_PORT:-8938}"
. "$DIR/../_lib.sh"
dc_up "$@"
