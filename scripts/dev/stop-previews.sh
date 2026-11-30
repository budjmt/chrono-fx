#!/usr/bin/env bash
# Stop any `vite preview` servers started from this project (and only those).
set -euo pipefail
root="$(cd "$(dirname "$0")/../.." && pwd)"
pids=$(pgrep -f "$root/node_modules/.*vite.*preview" || true)
if [ -z "$pids" ]; then
	echo "No preview servers running for $root."
	exit 0
fi
echo "Stopping preview server(s): $pids"
kill $pids
