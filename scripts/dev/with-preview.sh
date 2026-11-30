#!/usr/bin/env bash
# Run a command against a temporary `vite preview` of build/, and always stop the server
# afterwards, even if the command fails or is interrupted.
#
#   PREVIEW_PORT=4195 pnpm preview:with node my-check.mjs
#
# The server runs in its own process group (setsid), and the EXIT trap kills that whole group,
# so no vite/esbuild children are left behind.
set -euo pipefail
port="${PREVIEW_PORT:-4195}"
cd "$(dirname "$0")/../.."

if ss -ltn 2>/dev/null | grep -q ":$port "; then
	echo "Port $port is already in use; stop it with 'pnpm preview:stop' or pick PREVIEW_PORT." >&2
	exit 1
fi

setsid pnpm exec vite preview --port "$port" --strictPort >/dev/null 2>&1 &
pgid=$!
trap 'kill -TERM -- "-$pgid" 2>/dev/null || true; wait "$pgid" 2>/dev/null || true' EXIT INT TERM

for _ in $(seq 1 100); do
	curl -s -o /dev/null "http://localhost:$port/" && break
	sleep 0.1
done

PREVIEW_URL="http://localhost:$port" "$@"
