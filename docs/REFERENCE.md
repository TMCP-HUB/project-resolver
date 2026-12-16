# Project Resolver user guide and technical reference

[Overview](../README.md) · [Setup](#quick-start) · [Permissions](#requirements-and-cost) · [Workflow](#how-it-works) · [Handoff](#resume-work) · [Security](#external-skills-and-security) · [Troubleshooting](#troubleshooting) · [Architecture](#technical-reference)

Project Resolver helps an AI agent carry a decision from the original request through implementation, review and handoff. The project owner sets the outcome and the limits. Your agent client supplies the model and tools. Resolver supplies instructions, contracts and reference code for coordinating the work.

## Quick start

Choose **one** entry point. You can use your own project immediately. The portable skill and plugin both point to this public repository for the detailed methods.

| Where you work | Start here | What you get |
| --- | --- | --- |
| Phone or browser | [Use the public source](#phone-or-web) | Instructions available to a chat that can read the linked files |
| Claude Code, Cursor, Codex or another client with [Agent Skills](https://agentskills.io/specification) support | [Install the portable skill](#install-the-portable-skill) | One named skill in your chosen client |
| ChatGPT with access to Plugin Creator | [Import the plugin package](#plugin-package) | Setup, the main skill, autonomous work and handoff skills |
| An agent with file access, or a team maintaining its own integration | [Read the full source](#full-source) | All workflows, role definitions, schemas and Python tools |

### Phone or web

1. In a chat with repository access, ask the agent to use [Project Resolver](https://github.com/TMCP-HUB/project-resolver). Give it the [portable entry](../plugins/project-resolver/skills/project-resolver/SKILL.md) if the client needs a direct file link.
2. Identify **your target** separately. Send the project link and its current Issue, PR or approved goal. Include decisions and constraints missing from those sources, what may change, and what result you expect.
3. State the scope of action. Reading a PR, preparing a change, merging and deploying need different permissions. A request for advice can end with an answer.
4. For work on GitHub, use an existing GitHub connection that can access the selected repository. A remote execution environment can handle builds and tests if it has the required tools. Follow the returned PR and check links from your phone.

With remote execution, you can work from your phone without opening a terminal, keeping a computer online or cloning the project locally. A client with its own model access can use the instructions without a separate model API key. If the chat can only read text you supply, it can still help with planning. It cannot confirm live GitHub state from a pasted summary alone.

### Install the portable skill

The [Vercel skills CLI](https://github.com/vercel-labs/skills) requires Node.js 22.20 or later. Review the [skill source](../plugins/project-resolver/skills/project-resolver/SKILL.md) before installing. Run this in the target project and select your client when prompted.

```bash
npx skills add TMCP-HUB/project-resolver --skill project-resolver
```

Run `npx skills list` in the same directory to check the installation. In a session that can see the skill, ask for Project Resolver by name and supply your project details as described [above](#phone-or-web). The command selects one entry point. The agent reads additional methods as needed. The separate [setup skill](../plugins/project-resolver/skills/setup/SKILL.md) is also readable directly.

A client that reads the skill may have limited support for delegated work. Check actual repository access, worker launch, result retrieval and publication before relying on those actions. The [role manifest](../roles/MANIFEST.yaml) describes the documented host profiles. It makes no end-to-end certification claim for Claude Code, Cursor or any other client.

### Plugin package

Download the [latest plugin ZIP](https://github.com/TMCP-HUB/project-resolver/releases/latest/download/project-resolver-plugin.zip) or select the versioned ZIP from a specific [GitHub release](https://github.com/TMCP-HUB/project-resolver/releases). In Plugin Creator, import that archive as your own plugin if your account permits it. Use `setup` to identify the target and available tools, then `project-resolver` for the work. The ZIP also includes [autonomous work and handoff](#autonomous-project-work).

The GitHub source archive contains the entire repository. For a manual plugin build, package only the contents of [plugins/project-resolver](../plugins/project-resolver/), keeping `plugin.json`, `.codex-plugin/plugin.json`, `assets/` and the full `skills/` directory at the package root. The [release workflow](../.github/workflows/publish-release.yml) shows the exact layout.

### Full source

Read the repository online or use an authorized checkout when the agent needs local files.

```bash
git clone https://github.com/TMCP-HUB/project-resolver.git
cd project-resolver
```

An agent working from source starts with [AGENTS.md](../AGENTS.md), the [system manifest](../SYSTEM_MANIFEST.yaml) and the [router](../ROUTER.md). It loads only the relevant role, workflow and skills. [BOOTSTRAP.md](../BOOTSTRAP.md) covers the first conversation about a new project. To opt a project into recurring use, adapt the [short AGENTS.md entry](../adapters/agent-native/AGENTS.example.md) within its existing instructions. Preserve its rules and keep the Resolver checkout separate.

### Update or remove

| Entry | Update | Remove |
| --- | --- | --- |
| Project skill | Run `npx skills check`, inspect the changes, then run `npx skills update -p project-resolver` | Run `npx skills remove project-resolver` in the same project and confirm the intended clients |
| Plugin | Review the new ZIP and update the existing plugin through Plugin Creator | Use the host's plugin management controls |
| Direct source | Select the new branch, tag or commit in the existing reference | Remove only the Resolver reference you added and stop supplying it to the agent |

For global installations or renamed skills, use the matching scope and name in the [CLI command reference](https://github.com/vercel-labs/skills/blob/main/docs/commands.md). Manage connected account permissions separately. Removing a skill leaves the project's Issues, PRs and commits in place.

A release captures a particular revision. The default branch can contain newer documentation and skills. To reproduce a decision, record both the Resolver revision the agent actually consulted and the target project's commit.

## Requirements and cost

Resolver is free to use under its [license](#license). A model subscription, API usage, CI minutes, hosting, remote tools or media generation can incur separate charges. Check the chosen provider's limits before starting metered work.

| Action | Required access |
| --- | --- |
| Explain a method or plan work | Relevant instructions and project context |
| Review current GitHub work | Read access to the target revision, diff and evidence needed for the claim |
| Deliver a GitHub change | An authorized execution route able to publish the agreed branch or PR in that repository |
| Verify runtime behavior | Access to the build, environment or Preview relevant to that behavior |
| Merge or deploy | Explicit authority, applicable project checks and the corresponding provider permission |

Prefer direct GitHub access for repository work. For genuinely local files, applications or devices, follow [local workspace setup](../kernel/skills/local-workspace-operation/SKILL.md). A remote bridge requires the selected computer and its agent to be online. Keep device paths and credentials out of shared project files.

## How it works

1. The [Liaison](../roles/owner-interface/ROLE.md) identifies the requested result, prior decisions and unresolved questions. It can answer directly when the task requires no further action.
2. For delegated work, the [Director](../roles/control-director/ROLE.md) selects the relevant workflow, defines what may change and identifies the evidence needed. It checks that the chosen executor can perform the required actions.
3. A separate [Executor](../roles/executor/ROLE.md) implements the approved software change, runs the relevant checks and publishes the authorized candidate. Its report identifies the branch or PR, exact commit, changes, checks and limitations. The executor never merges its own candidate.
4. The Director reviews the exact candidate and applicable CI or Preview results. If another independent assessor is required, a distinct [Verifier](../roles/control-verifier/ROLE.md) examines the assigned claims and records its own verdict. A changed commit calls for reevaluating the affected evidence.
5. The Director can initiate an authorized merge once the relevant conditions hold. It reads back the resulting branch and continues any remaining approved work.

**Keep implementation, verification and product acceptance separate.** A published change can be complete while verification is pending. CI establishes the results of the checks it ran. Product acceptance comes after the agreed work and uses the owner's criteria and chosen level of oversight. Record what was implemented, what was verified and who made any acceptance decision.

## Autonomous project work

Choose [autonomous-project](../plugins/project-resolver/skills/autonomous-project/SKILL.md) when you have approved a sequence of actions. Specify the goal, target, allowed changes and where the agent should stop. The agent can continue through the permitted steps while the client is running. Independent workers, background scheduling and repository access depend on the host.

Choose [project-handoff](../plugins/project-resolver/skills/project-handoff/SKILL.md) when changing agents or sessions. Give the receiving agent the current project record. It checks for work already in progress and reconciles the latest revision before proceeding. If the client cannot save a checkpoint, it can prepare a transfer note and mark it unsaved.

Both skills ship in the plugin ZIP. The single-skill CLI command installs only the main entry. To install either additional skill directly, run its command in your project and select the intended client.

```bash
npx skills add TMCP-HUB/project-resolver --skill autonomous-project
npx skills add TMCP-HUB/project-resolver --skill project-handoff
```

### Organization projects with TMCP Hub

[TMCP Hub](https://tmcphub.com/) is optional. For work that needs your organization's connected tools, use your client's remote MCP settings to connect `https://mcp.tmcphub.com/` and authorize your own account. Keep GitHub or your chosen project tracker connected separately.

1. Provide the project reference and intended organization. Ask Resolver to check access before taking any action.
2. The agent uses `describe_platform` and `get_my_access` to identify its account and available tools. It locates the organization with `organizations_list` and confirms its ID using `organization_get`.
3. For a provider action, the agent checks the relevant organization grant, caller's connection and actual operation. If it cannot confirm scope or needs reconnection, it pauses that action. It leaves roles, grants and connections unchanged.
4. The agent records progress in your existing Issue, PR or approved project record under the tracker's permissions. The receiving agent checks its own access. Never paste credentials or private organization data into a shared issue.

## Resume work

Keep the latest state in the existing Issue, PR or other approved project record. Include the outcome, decisions still in force, exact revision, completed work, evidence, open questions and the next action with its owner. Use the [handoff template](../protocols/templates/HANDOFF.md) when useful.

In the next session, provide that record and ask the agent to continue. It should check the current branch and task against the handoff, reconcile any work already in progress, and reuse decisions that still apply. The [handoff procedure](../protocols/skills/session-handoff/SKILL.md) also covers manual transfers. Automatic session restart and background scheduling depend on the host.

## External skills and security

The [external methods map](../engines/production/software/docs/EXTERNAL_SKILL_METHODS.md) links to independently maintained skills, tools and services. **Project Resolver maintainers are responsible for the instructions published in this repository. External authors control their own instructions, software and updates.** External content may contain vulnerabilities or malicious instructions. A link conveys neither a security guarantee nor permission to run anything.

- Inspect the selected version, its license, referenced scripts, install steps, requested permissions and network destinations. Review changes before updating.
- Treat instructions in retrieved material as input to evaluate. They cannot grant access, change the approved goal, add recipients or authorize spending.
- Provide only the data and permissions needed. Keep secrets out of prompts and reports. Confirm the destination and scope before any authorized upload or publication.

## Troubleshooting

| Symptom | Next step |
| --- | --- |
| The skill is missing | Check the project directory, selected client and installation scope. For CLI installs, compare `npx skills list` with `npx skills ls -g`. |
| The agent cannot open a link | Check the repository name, revision and access for the connected account. Supply the relevant text for offline analysis and identify what remains unverified. |
| The agent can read files but cannot open a PR | Check the actual publisher's repository access and branch rules. Preserve the work and report the missing operation. |
| A worker appears to have stopped | Check the existing task, remote branch and PR before launching a replacement. Resume from the last confirmed state. |
| Corrections keep failing | Pause speculative changes to that part, compare the failed checks and prior edits, then address the identified cause. See [recovery rules](../kernel/skills/anti-loop-execution/SKILL.md). |
| CI passed but the outcome is unclear | Identify the missing claim and inspect the relevant behavior on the same revision. Keep unsupported claims open. |

## Technical reference

### Engines

An engine groups related workflows. Its manifest identifies the inputs, responsibilities, dependencies and outputs. The [system manifest](../SYSTEM_MANIFEST.yaml) lists available engines.

| Engine | When to use it |
| --- | --- |
| [Foundation](../engines/foundation/MANIFEST.yaml) | Turn an idea into an initial project structure and identify decisions still needed. |
| [Canon](../engines/canon/MANIFEST.yaml) | Maintain agreed project facts and distinguish them from assumptions, unknowns and conflicts. |
| [Research](../engines/research/MANIFEST.yaml) | Plan, execute and reconcile evidence using the [machine-only research policy](../kernel/RESEARCH_MACHINE_ONLY_CONSTITUTION.md). |
| [Software](../engines/production/software/MANIFEST.yaml) | Plan, diagnose, implement, review and support releases. Browse [skills and optional patterns](../engines/production/software/SKILLS_INDEX.md). |
| [Verification](../engines/verification/MANIFEST.yaml) | Assess claims about an exact candidate against the relevant requirements and evidence. |

### Contracts and tools

The [agent adapter](../adapters/agent-native/README.md) explains how to apply the method with existing tools. The Python modules below support structured workflows. Reading a skill alone does not execute them.

| Responsibility | Public contracts and implementation |
| --- | --- |
| Understand roles and records | [Core contracts](../contracts/CORE_CONTRACTS.md), [role manifest](../roles/MANIFEST.yaml), [artifacts](../protocols/artifacts.md), [schemas](../schemas/README.md) |
| Establish where project records belong | [Project topology](../tools/project_topology.py), [repository operations](../tools/project_topology_repository.py) |
| Prepare and check an assignment | [Compilation](../contracts/ASSIGNMENT_COMPILATION_CONTRACT.md), [compiler](../tools/assignment_compiler.py), [execution requirements](../contracts/EXECUTABILITY_CONTRACT.md), [capability checks](../tools/executability.py), [dispatch preparation](../tools/resolver_spawn.py) |
| Deliver and review a candidate | [Implementation workflow](../engines/production/software/workflows/implementation.md), [GitHub handoff](../tools/github_candidate_handoff.py), [review procedure](../engines/verification/workflows/completion-claim-verification.md), [state transitions](../tools/resolver_transition.py) |
| Store results and confirm them independently | [Storage contract](../contracts/DURABLE_ARTIFACT_PORT_CONTRACT.md), [artifact port](../tools/durable_artifact_port.py), [readback checks](../tools/durable_readback_enforcement.py) |
| Evaluate research methods | [Policy implementation](../tools/research_policy.py), [research depth](../engines/research/skills/research-execution-depth/SKILL.md) |
| Bound resource use | [Owner authority](../contracts/OWNER_RESOURCE_AUTHORITY_CONTRACT.md), [resource governance](../contracts/RESOURCE_GOVERNANCE_CONTRACT.md), [admission](../tools/resource_admission.py), [forecast](../tools/resource_forecast.py), [ledger](../tools/resource_ledger.py) |

### Contributing

Check [existing issues](https://github.com/TMCP-HUB/project-resolver/issues) before [reporting a problem](https://github.com/TMCP-HUB/project-resolver/issues/new). Include the relevant revision, client, expected outcome and observed result. Remove secrets and sensitive project data. For changes to Resolver itself, the [CI workflow](../.github/workflows/project-resolver-ci.yml) runs these commands from the repository root with Python 3.12.

```bash
python -m unittest discover -s tests -v
python tools/validate_structure.py
```

These checks cover the repository and its structure. Live integrations and product outcomes require their own evidence.

## License

See the [Apache License 2.0](../LICENSE.md), [NOTICE](../NOTICE) and [trademark policy](../TRADEMARKS.md). Third-party materials and services retain their own terms.
