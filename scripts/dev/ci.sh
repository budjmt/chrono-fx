#!/usr/bin/env bash
# The full checks' queue, on a machine with many sessions: one session, the CI session, runs them
# for everybody and lands what passes (AGENTS.md, "Full checks and landing").
#
#   scripts/dev/ci.sh request <commit> ["what it touches, what was tested"]   ask for a run
#   scripts/dev/ci.sh withdraw <commit>                                       take it back
#   scripts/dev/ci.sh status                                                  the queue and the run
#
# For the CI session alone:
#   scripts/dev/ci.sh say <state> <minutes> [note]       what it is doing, and for how long at most
#   scripts/dev/ci.sh window                             wait until the oldest request is 2 minutes old
#   scripts/dev/ci.sh run <folder for logs> [stage ...]  the checks, in this worktree; a+b side by side
#
# Everything is in the main checkout's .cache/ci/, which every worktree finds through git.
set -uo pipefail
WINDOW=120
main=$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")
ci="$main/.cache/ci"
lock="$main/.cache/full-checks.lock"
mkdir -p "$ci/queue" "$ci/runs"
now() { date +%s; }

say() { # state, seconds it may last, note, pid
	printf '%s\t%s\t%s\t%s\t%s\n' "$1" "$(now)" "$(($(now) + $2))" "${4:-0}" "${3:-}" >"$ci/status.new"
	mv "$ci/status.new" "$ci/status"
}

oldest() { find "$ci/queue" -type f -name '*.txt' -printf '%f\n' | sort | head -1 | cut -d- -f1; }

active() { # the CI session is at work: its run is alive, or what it said it would do isn't overdue
	[ -f "$ci/status" ] || return 1
	IFS=$'\t' read -r state _ until pid _ <"$ci/status"
	[ "$state" = idle ] && return 1
	if [ "$pid" != 0 ]; then kill -0 "$pid" 2>/dev/null; else [ "$(now)" -lt "$until" ]; fi
}

case "${1:-status}" in
request)
	sha=$(git rev-parse --verify "${2:?which commit?}^{commit}") || exit 1
	rm -f "$ci/queue/"*-"$sha.txt"
	# A ref, so that git keeps the commit after its worktree is gone.
	git update-ref "refs/ci/$sha" "$sha"
	git log -1 --format='%H%n%s' "$sha" >"$ci/queue/.new-$sha"
	echo "${3:-}" >>"$ci/queue/.new-$sha"
	mv "$ci/queue/.new-$sha" "$ci/queue/$(now)-$sha.txt"
	echo "Queued ${sha:0:8}. Now message the CI session: $(cat "$ci/session" 2>/dev/null || echo 'none has said its name')"
	;;
withdraw)
	sha=$(git rev-parse --verify "${2:?which commit?}^{commit}") || exit 1
	rm -fv "$ci/queue/"*-"$sha.txt"
	;;
status)
	echo "CI session: $(cat "$ci/session" 2>/dev/null || echo none)"
	if [ -f "$ci/status" ]; then
		IFS=$'\t' read -r state since _ _ note <"$ci/status"
		echo "State: $state for $(($(now) - since)) s${note:+ ($note)}"
	fi
	# Overloaded: half as many again wanting a processor as there are, or under 2 GB to spare.
	awk -v cpus="$(nproc)" -v run="$(cut -d' ' -f1 /proc/loadavg)" '/MemAvailable/ {
		gb = $2 / 1e6
		printf "Machine: %s (load %s on %d processors, %.1f GB free)\n",
			(run > 1.5 * cpus || gb < 2) ? "OVERLOADED" : "calm", run, cpus, gb
	}' /proc/meminfo
	for f in "$ci/queue/"*.txt; do
		[ -f "$f" ] || continue
		t=$(basename "$f" | cut -d- -f1)
		echo "Waiting $(($(now) - t)) s: $(head -1 "$f" | cut -c1-8) $(sed -n 2p "$f")"
	done
	first=$(oldest)
	if [ -n "$first" ] && [ $(($(now) - first)) -gt $WINDOW ] && ! active && flock -n "$lock" true; then
		echo "STUCK: a request has waited over 2 minutes and nothing is running. Tell the user."
	fi
	;;
say) say "${2:?}" $((${3:-5} * 60)) "${4:-}" ;;
window)
	while first=$(oldest) && [ -n "$first" ] && [ $(($(now) - first)) -lt $WINDOW ]; do sleep 2; done
	ls "$ci/queue"
	;;
run)
	# A linked node_modules has the type settings of the checkout it belongs to: errors that aren't there.
	[ ! -L node_modules ] || { echo 'node_modules is a link: run pnpm install here first' >&2; exit 2; }
	out=$(realpath -m "${2:?a folder for the logs}")
	shift 2
	[ $# -gt 0 ] || set -- data+lint+check+test e2e budget
	mkdir -p "$out"
	say waiting 0 'for the lock' $$
	exec 9>"$lock"
	flock 9
	failed=0
	one() { # a stage, and a line of results.tsv
		local stage=$1 tree began code=0 a b c p
		tree=$(git rev-parse HEAD)
		began=$(now)
		case $stage in
		data) # every one of them, so that one failure doesn't hide another
			pnpm -s data:validate >"$out/validate.log" 2>&1 & a=$!
			pnpm -s data:citations >"$out/citations.log" 2>&1 & b=$!
			pnpm -s data:macrohistory >"$out/macrohistory.log" 2>&1 & c=$!
			for p in $a $b $c; do wait "$p" || code=1; done
			;;
		lint) pnpm -s lint >"$out/lint.log" 2>&1 || code=$? ;;
		check) pnpm -s check >"$out/check.log" 2>&1 || code=$? ;;
		test) pnpm -s test >"$out/test.log" 2>&1 || code=$? ;;
		# Makes both builds itself, and takes as many browsers as there is memory for (playwright.config.ts).
		e2e) E2E_PORT=4273 pnpm -s test:e2e --reporter=line >"$out/e2e.log" 2>&1 || code=$? ;;
		# Measures the build that e2e left.
		budget) pnpm -s perf:budget >"$out/budget.log" 2>&1 || code=$? ;;
		*) echo "no stage $stage" >&2; code=2 ;;
		esac
		printf '%s\t%s\t%s\t%ss\n' "$stage" "$([ $code = 0 ] && echo pass || echo "FAIL $code")" "${tree:0:8}" $(($(now) - began)) | tee -a "$out/results.tsv"
		return $code
	}
	for group in "$@"; do
		# Between two groups the CI session may add a commit: it makes `hold`, and removes it when done.
		while [ -e "$out/hold" ]; do say holding 0 "before $group" $$; sleep 1; done
		say testing 0 "$group" $$
		stages=(${group//+/ })
		# Side by side only with memory for it: a machine that swaps is slower than one that waits.
		if [ ${#stages[@]} -gt 1 ] && [ "$(awk '/MemAvailable/ { print int($2 / 1e6) }' /proc/meminfo)" -ge $((2 + ${#stages[@]})) ]; then
			pids=()
			for stage in "${stages[@]}"; do one "$stage" 9>&- & pids+=($!); done
			for p in "${pids[@]}"; do wait "$p" || failed=1; done
		else
			for stage in "${stages[@]}"; do one "$stage" 9>&- || failed=1; done
		fi
	done
	say deciding 300
	exit $failed
	;;
*)
	sed -n '2,15p' "$0"
	exit 2
	;;
esac
