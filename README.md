# Project Resolver

**Change agents without losing the decisions behind your project.**

Project Resolver is an open-source workflow for AI-assisted projects. Give your agent the goal and the work already in progress. Resolver guides it to check what changed, carry out approved steps and leave the next agent a precise starting point in the existing project record.

[![Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue)](LICENSE.md)
[![GitHub release](https://img.shields.io/github/v/release/TMCP-HUB/project-resolver)](https://github.com/TMCP-HUB/project-resolver/releases)
[![Agent Skills](https://img.shields.io/badge/Agent%20Skills-compatible-2fd4b7)](plugins/project-resolver/skills/project-resolver/SKILL.md)

[Product page](https://tmcp-hub.github.io/project-resolver/) · [Start from your phone](docs/REFERENCE.md#phone-or-web) · [Install](#install-in-one-command) · [Find a skill](#find-the-right-skill) · [External skills](#external-skills) · [Full guide](docs/REFERENCE.md)

## Start with your own project

1. **Choose an entry point.** On a phone or in a browser, ask a chat with repository access to use the [Project Resolver skill](plugins/project-resolver/skills/project-resolver/SKILL.md). With remote execution available, you can work without a terminal or a local checkout. For a coding client, see [installation](#install-in-one-command).
2. **Point to your work.** Share the target repository, existing Issue or PR, and the result you want. Include any decisions missing from those records, what may change and how you will judge the result.
3. **Follow the work.** For a code change, look for the published branch or PR, its exact commit, what was checked and what remains open. Implementation, verification and product acceptance are separate decisions.
4. **Resume in another session.** Give the next agent the [handoff](docs/REFERENCE.md#resume-work). It can check the current revision against the last confirmed state and continue from there.

For a question or a review, read access may be enough. Your client provides the tools and permissions for editing, running checks, delegating work and publishing. Resolver itself runs no hosted agents or background scheduler.

## Install in one command

For Claude Code, Cursor, Codex or another compatible Agent Skills client, use [Node.js 22.20 or later and the skills CLI](https://github.com/vercel-labs/skills). Run this in your project and select your client when prompted.

```bash
npx skills add TMCP-HUB/project-resolver --skill project-resolver
```

This installs **one skill**, `project-resolver`. The agent reads additional methods as the task requires. Client support for independent workers, GitHub writes and remote execution varies. See [requirements and permissions](docs/REFERENCE.md#requirements-and-cost).

**ChatGPT with Plugin Creator** can use the plugin ZIP from [Releases](https://github.com/TMCP-HUB/project-resolver/releases). The [package](plugins/project-resolver/) includes `setup`, `project-resolver`, `autonomous-project` and `project-handoff`. Follow the [import guide](docs/REFERENCE.md#plugin-package) or [use the source directly](docs/REFERENCE.md#full-source).

## Continuous work across agents

Use [autonomous-project](plugins/project-resolver/skills/autonomous-project/SKILL.md) for an approved sequence of actions. Use [project-handoff](plugins/project-resolver/skills/project-handoff/SKILL.md) to preserve the last confirmed revision, evidence, pending work and next owner. A receiving agent checks what changed before continuing.

Already using [TMCP Hub](https://tmcphub.com/)? Resolver can check the selected organization and its connected tools before an action. GitHub or your approved tracker holds the task record under its own permissions. [Set up optional organization access](docs/REFERENCE.md#organization-projects-with-tmcp-hub). Resolver also works without a Hub account.

## Find the right skill

Choose by task. Agents start with the [entry rules](AGENTS.md), [system manifest](SYSTEM_MANIFEST.yaml) and [router](ROUTER.md), then load just the role, workflow and skills they need. Optional patterns apply only when their assumptions fit.

| Your task | Entry point | Skills |
| --- | --- | --- |
| Form a project | [Foundation manifest](engines/foundation/MANIFEST.yaml) | [Foundation skills](engines/foundation/skills/) |
| Record and reconcile project decisions | [Canon manifest](engines/canon/MANIFEST.yaml) | [Canon skills](engines/canon/skills/) |
| Research and reconcile findings | [Research manifest](engines/research/MANIFEST.yaml) | [Research skills](engines/research/skills/) |
| Plan, build, diagnose and review software | [Software manifest](engines/production/software/MANIFEST.yaml) | [Software skills and optional patterns](engines/production/software/SKILLS_INDEX.md) |
| Verify a completion claim | [Verification manifest](engines/verification/MANIFEST.yaml) | [Verification skills](engines/verification/skills/) |
| Assess authority, evidence and execution | [Kernel](kernel/README.md) | [Shared control skills](kernel/skills/) |
| Understand and present an owner's decisions | [Owner Interface role](roles/owner-interface/ROLE.md) | [Owner Interface skills](roles/owner-interface/skills/) |
| Preserve context and hand off work | [Context assembly](protocols/context-assembly.md) | [Continuity skills](protocols/skills/) |
| Maintain a reusable skill | [Library maintenance](library/README.md) | [Skill authoring](library/skills/skill-authoring/SKILL.md) |

## External skills

The [external methods map](engines/production/software/docs/EXTERNAL_SKILL_METHODS.md) explains when to consult third-party projects, which tools and accounts they require and where charges may apply.

- [Marketing and publishing](engines/production/software/docs/EXTERNAL_SKILL_METHODS.md#marketing-and-publishing) covers Corey Haines’ Marketing Skills for strategy, SEO and content, plus Metricool for analytics and scheduling.
- [Video and 3D](engines/production/software/docs/EXTERNAL_SKILL_METHODS.md#video-and-3d) covers Higgsfield, HyperFrames, Blender Skills, FFmpeg Skill, HTML Video and OpenMotion.

> **External sources have their own risks.** We are responsible for the instructions we publish here. Third parties control their own content, code, services and updates, which may contain vulnerabilities or malicious instructions. Resolver does not automatically load, install or run linked skills. [Review the source and permissions before use](engines/production/software/docs/EXTERNAL_SKILL_METHODS.md#security-and-responsibility).

## Documentation and distribution

| Resource | Use |
| --- | --- |
| [User guide](docs/REFERENCE.md) | [First use](docs/REFERENCE.md#quick-start), [workflow](docs/REFERENCE.md#how-it-works), [updates and removal](docs/REFERENCE.md#update-or-remove), [troubleshooting](docs/REFERENCE.md#troubleshooting) |
| [Portable skill](plugins/project-resolver/skills/project-resolver/SKILL.md) and [setup skill](plugins/project-resolver/skills/setup/SKILL.md) | Review the instructions your client will read |
| [Agent rules](AGENTS.md) and [project entry](BOOTSTRAP.md) | Start a fresh Liaison session and identify the project's governing decisions |
| [Technical reference](docs/REFERENCE.md#technical-reference) | Explore engines, contracts, schemas and Python tools |
| [Releases](https://github.com/TMCP-HUB/project-resolver/releases) and [share graphic](assets/social-preview.png) | Get tagged source, the plugin ZIP or artwork for a project link |

[Report a problem](https://github.com/TMCP-HUB/project-resolver/issues/new) with the client, revision, expected outcome and observed behavior. Please remove sensitive data. [Contributions](docs/REFERENCE.md#contributing) are welcome.

## License

[Apache License 2.0](LICENSE.md) · [NOTICE](NOTICE) · [Trademark policy](TRADEMARKS.md)

TMCP Hub is a project of TMC Movers LLC (North Carolina). Developed by [SpillikinS](https://mixx.pages.dev).
