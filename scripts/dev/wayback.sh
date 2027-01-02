#!/usr/bin/env bash
# Fetches one archived page from the Internet Archive's Wayback Machine, for every session on this machine.
#
#   scripts/dev/wayback.sh <url> [timestamp]     prints the path of the saved page (the original bytes)
#   scripts/dev/wayback.sh --list <url-prefix>   prints the path of a list of captures (CDX)
#   scripts/dev/wayback.sh --status              says whether the Archive is refusing us, and until when
#
# <url> is the original address, or a web.archive.org one. [timestamp] is YYYY to YYYYMMDDhhmmss, default 2.
#
# The Archive has no keyed API that raises its limits, and it blocks by address, which all sessions share.
# So requests wait in one queue: 6 s between pages and 15 s between lists, well under its limits (600 pages
# and 30 lists a minute). Everything is kept in .cache/wayback. On a 429 it stops, and refuses to
# ask again until the time the Archive gives, or an hour. Don't go round that with a browser.
set -euo pipefail

# The main checkout's cache, so that worktrees share it.
root=$(dirname "$(git -C "$(dirname "${BASH_SOURCE[0]}")" rev-parse --path-format=absolute --git-common-dir)")
dir="${WAYBACK_DIR:-$root/.cache/wayback}"
mkdir -p "$dir"
blocked="$dir/blocked-until"

refused() {
	local until
	until=$(cat "$blocked" 2>/dev/null || echo 0)
	(($(date +%s) < until)) || return 1
	echo "The Internet Archive is refusing requests. Ask again after $(date -d "@$until" '+%F %H:%M')." >&2
}

case "${1:-}" in
--status)
	refused || echo "No block on record."
	exit
	;;
--list)
	[ -n "${2:-}" ] || { echo "Which address?" >&2; exit 2; }
	gap=15 ext=txt
	target="https://web.archive.org/cdx/search/cdx?url=${2%\*}*&fl=timestamp,original,statuscode,length&collapse=urlkey&limit=2000"
	;;
'' | -*)
	sed -n '2,8p' "${BASH_SOURCE[0]}" | sed 's/^# \{0,1\}//'
	exit 2
	;;
*)
	gap=6 ext=page
	if [[ $1 =~ ^https?://web\.archive\.org/web/([0-9]+)[a-z_]*/(.*)$ ]]; then
		target="https://web.archive.org/web/${BASH_REMATCH[1]}id_/${BASH_REMATCH[2]}"
	else
		target="https://web.archive.org/web/${2:-2}id_/$1"
	fi
	;;
esac

file="$dir/$(printf %s "$target" | sha256sum | cut -c1-24).$ext"
if [ -s "$file" ]; then
	echo "$file"
	exit
fi

exec 9>"$dir/queue.lock"
flock -w 600 9 || { echo "The queue for the Internet Archive is over 10 minutes long." >&2; exit 1; }
if refused; then exit 75; fi
last=$(cat "$dir/last" 2>/dev/null || echo 0)
wait=$((last + gap - $(date +%s)))
if ((wait > 0)); then sleep "$wait"; fi

part="$file.part" head="$file.head"
code=$(curl -sSL -g -m 90 -A 'chrono-fx (research)' -D "$head" -o "$part" -w '%{http_code}' "$target" || true)
date +%s >"$dir/last"
if [ "$code" = 429 ]; then
	after=$(tr -d '\r' <"$head" | sed -n 's/^[Rr]etry-[Aa]fter: *\([0-9][0-9]*\)$/\1/p' | tail -1)
	echo $(($(date +%s) + ${after:-3600})) >"$blocked"
	rm -f "$part" "$head"
	refused || true
	exit 75
fi
# The type the page was served as, with its charset, for those who read it as text.
tr -d '\r' <"$head" | sed -n 's/^[Cc]ontent-[Tt]ype: *//p' | tail -1 >"$file.type"
rm -f "$head"
if [ "$code" != 200 ]; then
	rm -f "$file.type"
	rm -f "$part"
	echo "No page: HTTP $code for $target" >&2
	exit 1
fi
mv "$part" "$file"
printf '%s\t%s\n' "$(basename "$file")" "$target" >>"$dir/index.tsv"
echo "$file"
