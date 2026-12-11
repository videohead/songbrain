#!/bin/sh
# Stop songbrain.
set -eu
DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
PROJECT=songbrain
COMPOSE="$DIR/docker-compose.yml"
PROFILE=prod
. "$DIR/../_lib.sh"
dc_down "$@"
