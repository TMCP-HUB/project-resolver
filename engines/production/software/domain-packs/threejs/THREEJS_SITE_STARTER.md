# Three.js project guidance

Use the sections that match your project. Keep the site's existing build commands, source assets, design decisions and delivery requirements in its own repository. If the project needs an explicit Resolver entry, adapt the [project entry template](../../../../../adapters/agent-native/AGENTS.example.md) and [repository rules](../../docs/PRODUCT_REPO_RULES.md) to the project's `AGENTS.md`. Reference the applicable skills here without copying the Resolver tree.

## Select the work

| Task | Where to start |
| --- | --- |
| Establish a new visual direction | [Frontend art direction](../../skills/frontend-art-direction/SKILL.md) and the approved assets, layout and interaction goals |
| Refine interface motion or transitions | [UI animation](../../skills/purposeful-ui-animation/SKILL.md) for interface behavior and motion preferences |
| Diagnose slow interaction or asset loading | [Web performance](../../skills/web-performance-engineering/SKILL.md) for measurement and remedies |
| Check branch divergence before integrating changes | [Branch integrity](../../skills/git-branch-integrity/SKILL.md) and, if relevant, [merge preview](../../skills/merge-preview-check/SKILL.md) |

## Review and continue

Tie each [review claim](../../../../verification/skills/proof-loop-verification/SKILL.md) to the actual revision and the changed behavior. A rendered scene, camera position or interaction needs evidence from the relevant runtime. Record the device, viewport and state where they affect the observation. If the renderer is unavailable, describe the limits of source inspection.

When switching agents, keep the current branch, unresolved observations and next action in the existing [handoff](../../../../../protocols/skills/session-handoff/SKILL.md). Use a [project chronicle](../../../../../protocols/skills/project-chronicle/SKILL.md) only when it adds lasting context.
