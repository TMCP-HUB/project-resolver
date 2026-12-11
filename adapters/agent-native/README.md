# Agent-native Resolver adapter — Stage 1

Use ChatGPT Work or Chat for Liaison and Control. Delegate GitHub-backed
Software execution to a **distinct native Work Subagent**, Codex Cloud
Executor or another authorized, capable agent. Obtain independent verification
when required. Manual Chat or Codespaces must be selected explicitly.

Start with the [bootstrap](../../BOOTSTRAP.md) and [router](../../ROUTER.md)
to select the engine, workflow and role. Follow the [assignment compilation
contract](../../contracts/ASSIGNMENT_COMPILATION_CONTRACT.md), [executability
contract](../../contracts/EXECUTABILITY_CONTRACT.md) and applicable
[verification rules](../../engines/verification/MANIFEST.yaml). The host
provides any dispatch or execution tools.

## Portable target AGENTS.md entry (v1)

The root `AGENTS.md` of an **opted-in** product can use the short, human- and
agent-readable `project-resolver:entry-v1` profile in
[`AGENTS.example.md`](AGENTS.example.md). Its project/Resolver locators,
product authority and conditional references are navigation data only. They
do not inherit the Resolver from a sibling checkout or authorize a remote
agent, merge, deployment or Canon decision.

On a **fresh** role entry, load relevant instructions once and prove actual
host/tools and current target. In the **same live instance and admitted role**,
reuse unchanged loaded instruction context while revalidating the exact task,
HEAD and affected sources. A **new** instance reconstructs only its necessary
instructions from the current assignment and [handoff](../../protocols/skills/session-handoff/SKILL.md).
Assume no access to the previous agent's memory.

## Host profiles and agent lifecycle

Check the [role manifest](../../roles/MANIFEST.yaml) and [agent rules](../../AGENTS.md) for host eligibility, first launch, reuse and recovery. Follow the [anti-loop procedure](../../kernel/skills/anti-loop-execution/SKILL.md) when a step fails repeatedly.

## Stage 1 role mobility and economical interface choice
- One ordinary Chat session may handle Liaison discussion and then governed Control Director coordination in bounded phases, returning to the Owner-facing projection without a permanent separate Liaison. Its Director authority still comes from existing router/admission/control contracts, not the chat or role label.
- For approved Work-native Software, select a distinct **Work Subagent Executor** or Codex Cloud Executor according to the available operations and publishing permissions. Honor an in-flight route. Never substitute Linear `@codex`, PR-comment coding commands, disconnected Codex environments or hidden Chrome. Separately selected manual Chat coordination remains valid.
- Director delegates **every** Software implementation/microfix/repair to an admitted Executor/subagent. A single Codex Executor may do audit then implementation **only** after durable audit results, approved scope and a fresh admitted assignment; this is task reuse, not promotion to Director or Verifier.
- A Director who did not implement the candidate may conduct the full V1–V4 review. A specific requirement for another assessor still needs a distinct actual Verifier; neither reused conversation memory nor produced_by_role metadata proves that independence.
- Executor never merges. After mandatory evidence/verification and authority reconciliation, only Director/Control initiates an authorized promotion/merge; external automation is used solely when proven available.
- Agent instance reuse is optional, not required for continuity. Persist the active control baton and exact refs so a new manual session can resume through the existing [handoff procedure](../../protocols/skills/session-handoff/SKILL.md).

For manual chat-to-chat handoffs, assignments, and agent prompts, follow the
presentation rule and its two-unit Workflow Director exception in `AGENTS.md` and
`protocols/skills/session-handoff/SKILL.md`. Persist required artifacts in the
declared system of record and carry exact references into the message.
Check that the host can actually launch the selected agent and that each
agent can read or publish the required evidence under its own permissions.

## Optional local-runtime proof (never a default dispatch)

Use a checkout only when an admitted task genuinely requires shell, language
runtime or local-state evidence. Do not provision sibling repos or inspect the
Owner's workstation for ordinary GitHub review/implementation.

1. Select the target and Resolver's exact GitHub refs remotely.
2. Reuse a permitted isolated local worktree only when needed; protect user data.
3. [Local preflight](../../tools/agent_native_preflight.py) may prove local SHA identity,
   but `LOCAL_STATE_MATCH` is not remote freshness, dispatch or publication.
4. Publish via the selected GitHub route; Control reads the remote PR/HEAD.
   Remove only agent-owned temporary files after durable publication.

## Work / Chat without a checkout shell

Read the target's authoritative GitHub refs via an authorized connector.
Apply the same semantics with the current real capability profile; do not run or
claim this local shell preflight. If the selected tool cannot submit/observe a
Codex task or another ChatGPT tab, do not claim dispatch. Use an actually
supported native/manual handoff or state the bounded limitation.

## Transport and resource boundary

Apply the [resource governance contract](../../contracts/RESOURCE_GOVERNANCE_CONTRACT.md)
to selected metered operations. This adapter provides no unattended scheduling
or browser wakeup. If a required operation is unavailable, report the exact
limitation and preserve the handoff.

