#!/usr/bin/env bash
# Deploy www.arritechltd.com. Lives on the server as /home/arritechltd.com/deploy/deploy.sh
# (outside the checkout, so a git reset never changes the script while it runs).
#
#   deploy.sh           deploy origin/main (safe to run again at any time)
#   deploy.sh <commit>  deploy another commit, for example to go back
#
# The new build is tested on a spare port before the live site changes. If the
# live check then fails, the previous release is put back.
# app/.env and backups/ are never touched.
set -Eeuo pipefail

BASE=/home/arritechltd.com
APP=$BASE/app
RUN_USER=arrit1346
NODE_BIN=/opt/node24/bin
PM2_APP=arritechltd-web
PORT=3010
TEST_PORT=3011
KEEP=5
REF=${1:-origin/main}

log() { printf '[deploy %s] %s\n' "$(date -u +%H:%M:%S)" "$*"; }
die() { log "FAILED: $*"; exit 1; }
as_user() {
  runuser -u "$RUN_USER" -- env HOME="$BASE" PATH="$NODE_BIN:/usr/bin:/bin" ASTRO_TELEMETRY_DISABLED=1 \
    GIT_SSH_COMMAND="ssh -i $BASE/.ssh/arrit1346 -o IdentitiesOnly=yes -o BatchMode=yes" "$@"
}
healthy() { # port
  local i
  for i in $(seq 1 15); do
    [ "$(curl -s -o /dev/null -m 5 -w '%{http_code}' "http://127.0.0.1:$1/" || true)" = 200 ] && return 0
    sleep 1
  done
  return 1
}
switch_to() { ln -sfn "$1" "$BASE/current.new" && mv -T "$BASE/current.new" "$BASE/current"; }
reload() { pm2 startOrReload "$APP/ecosystem.config.cjs" --only "$PM2_APP" --update-env >/dev/null; }

[ "$(id -u)" = 0 ] || die "run this as root"
exec 9>/run/arritechltd-web-deploy.lock
flock -n 9 || die "another deploy is running"
trap 'log "stopped at line $LINENO; the live site was not switched by this step"' ERR

cd "$APP"
as_user git fetch --prune --quiet origin
SHA=$(as_user git rev-parse --verify --quiet "$REF^{commit}") || die "no such commit: $REF"
log "deploying $SHA"
as_user git reset --hard --quiet "$SHA"
as_user git clean -fdq   # ignored files such as .env stay

log "npm ci"
as_user npm ci --no-audit --no-fund --loglevel=error
log "build"
as_user npm run build --silent >/tmp/arritechltd-web-build.log 2>&1 || { tail -30 /tmp/arritechltd-web-build.log; die "build"; }
[ -f dist/server/entry.mjs ] || die "the build made no server"

REL=$BASE/releases/$(date -u +%Y%m%d%H%M%S)-${SHA:0:8}
as_user mkdir -p "$BASE/releases"
as_user cp -a dist "$REL"

log "testing the new build on port $TEST_PORT"
runuser -u "$RUN_USER" -- env HOME="$BASE" NODE_ENV=production HOST=127.0.0.1 PORT=$TEST_PORT \
  "$NODE_BIN/node" "$REL/server/entry.mjs" >/tmp/arritechltd-web-test.log 2>&1 9>&- &
TEST_PID=$!
if healthy "$TEST_PORT"; then ok=yes; else ok=no; fi
pkill -TERM -P "$TEST_PID" 2>/dev/null || true
kill -TERM "$TEST_PID" 2>/dev/null || true
wait "$TEST_PID" 2>/dev/null || true
if [ "$ok" = no ]; then tail -20 /tmp/arritechltd-web-test.log; rm -rf "$REL"; die "the new build did not answer; the live site is unchanged"; fi

PREV=$(readlink "$BASE/current" || true)
switch_to "$REL"
reload || true
if ! healthy "$PORT"; then
  log "live check failed"
  [ -n "$PREV" ] || die "there is no earlier release to go back to"
  switch_to "$PREV"
  reload
  healthy "$PORT" && die "put back $PREV"
  die "put back $PREV, but it is not answering either"
fi
pm2 save >/dev/null
echo "$SHA" > "$BASE/deploy/DEPLOYED"

# Keep the newest releases.
ls -1dt "$BASE"/releases/*/ | tail -n +$((KEEP + 1)) | sed 's#/$##' | { grep -vxF "$REL" || true; } | xargs -r rm -rf
cmp -s "$APP/deploy/deploy.sh" "$0" || log "note: deploy/deploy.sh in the repo differs from this copy"
log "live: $SHA on port $PORT"
