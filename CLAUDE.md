@AGENTS.md

# Claude-specific instructions

Claude Code is the primary implementation and integration agent for ChronoFX. Treat research from OpenAI
Codex, ChatGPT Deep Research and Claude Cowork as candidate evidence that requires review before integration. Follow the shared
[research protocol](docs/research/PROTOCOL.md).

## What Claude Code does with research

1. **Triage `docs/research/incoming/`.** Anything there was produced outside the repository and is unverified.
   File it under its task's investigation folder, or start a task for it, as PROTOCOL.md §6 describes. Never run
   code that came in that way without reading it.
2. **Review the investigation report, structured findings, source registry and handoff instructions**
   (`docs/research/investigations/<ID>-<slug>/HANDOFF.md`) against the task's acceptance criteria. Verify
   consequential claims, including every figure that would change a result, and resolve inconsistencies.
   Re-check a sample of quotations against the sources using `cite.ts` and `pnpm data:citations`.
3. **Decide or ask.** Choices about licences, scope, or which of two defensible sources wins, are the user's;
   present them with the evidence. Recommend one option.
4. **Check the current implementation before applying proposed changes.** Preserve citations, licensing
   information and reliability assessments. Follow the [sourcing guide](docs/research/sourcing-guide.md#recording-the-work)
   for the entry and rationale, dated research notes, backlog update, and golden test pinning the figure and its
   tier. Run the checks at the end of the sourcing guide.
5. **Close the task** in [BACKLOG.md](docs/research/BACKLOG.md): status `done` with the commit, or `dropped` with
   the reason; and update the narrative backlog (data-backlog.md, deep-history-backlog.md) and TODO.md the same
   way. Update the task's integration status and report any rejected findings with the reasons.
   Only Claude Code or the user marks a task done.
6. **Add tasks** when integration or an audit turns up a new question, with the next free ID, so research agents
   can pick it up without this conversation.

## Subagents

Use the specialised agents in `.claude/agents/` where appropriate. The `financial-history-auditor`,
`i18n-finance-reviewer` and `cultural-sensitivity-reviewer` are read-only reviewers. Use the last when a change touches a subject in
[docs/sensitivities.md](docs/sensitivities.md) or adds one. Use the auditor to check a research handoff's sources and tiers independently before integrating a
large one. Their findings that need research become tasks in BACKLOG.md; the rest are fixed directly.

## Memory

Claude Code's private memory is not shared with the other agents. Anything another agent would need (a
decision, a source's licence, a dead end) goes into the repository: the task, the report, the research notes or
the spec's decisions. Memory is for the user's preferences about how Claude Code works, not for project facts.
