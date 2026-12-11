# Validation Tools

From the repository root, run `python tools/validate_structure.py` to check engine references, roles, schema syntax, skill locations and duplicate IDs, optional patterns, and the Research policy. The [structural tests](../tests/test_structure.py) exercise the same validator. Run them with `python -m unittest tests.test_structure`. A passing result covers the checked files. Live provider behavior, product outcomes and acceptance require their own evidence.

## Find the relevant implementation

| Question | Reference code | Contract |
| --- | --- | --- |
| What does the assignment authorize? | [Assignment compiler](assignment_compiler.py) | [Compilation](../contracts/ASSIGNMENT_COMPILATION_CONTRACT.md) |
| Can this destination perform the required actions? | [Capability checks](executability.py), [spawn decision](resolver_spawn.py) | [Executability](../contracts/EXECUTABILITY_CONTRACT.md) |
| What can this run consume? | [Estimate](resource_forecast.py), [admission](resource_admission.py), [ledger](resource_ledger.py) | [Resource governance](../contracts/RESOURCE_GOVERNANCE_CONTRACT.md) |
| Can another reader recover the required output? | [Reference coverage](durable_output_contract.py), [storage port](durable_artifact_port.py), [readback checks](durable_readback_enforcement.py) | [Durable outputs](../contracts/DURABLE_ARTIFACT_PORT_CONTRACT.md) |
| How can a reviewer check which PR an agent published? | [GitHub handoff](github_candidate_handoff.py), [transition decision](resolver_transition.py) | [Candidate identity](../contracts/DURABLE_ARTIFACT_PORT_CONTRACT.md#github-software-candidate-handoff-is-a-distinct-exact-state-readback) |

These modules evaluate supplied inputs. A successful spawn decision alone does not launch an agent. GitHub checks require a reader connected to the actual repository.
