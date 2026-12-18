---
name: service-connection-setup
description: Bind a provider account to the intended tenant and verify a scoped operation. Use when onboarding an external service or auditing a broken connection, including Google OAuth.
---

# Service connection setup

## Purpose

Trace one requested service operation from the application through its deployed configuration to the provider and back.

## Goal

Establish which principal can perform the operation, where its result goes, and which step is broken if the connection fails.

## When to use

Use for initial setup, account changes or suspected drift between provider settings and the deployed application. For mail routes, apply [transactional mail routing](../transactional-mail-routing/SKILL.md). For an existing MCP authorization flow, use [MCP authentication reuse](../mcp-authentication-reuse/SKILL.md) for its protocol details.

## Inputs

Requested operation, existing decisions, authorized tenant and environment, intended service identity, deployed route, expected result and permitted side effects. Reuse existing evidence and configuration.

## Execution contract

| Mode | Required execution capabilities | Evidence boundary |
|---|---|---|
| Review | Read relevant project artifacts | Intended configuration and gaps |
| Live audit | Read the selected provider account and active application settings | Observed bindings and differences |
| Configure | Live audit plus authorized writes and readback on each changed surface | Applied changes in the selected environment |
| End-to-end | Authorized application invocation and target-side observation | Only the operation and identity exercised |

Provider APIs and signed-in dashboards are equivalent when they expose the same effective settings. For runtime proof, correlate an application result with provider activity or an independently observable target result. A saved configuration alone cannot prove access. Use a secret manager, interactive consent, DNS or deployment access only where the selected step requires it.

If a required capability is missing before assignment, return `ASSIGNMENT_NOT_ADMISSIBLE`. If proven access disappears, return `BLOCKED_RUNTIME_DRIFT` with the failed step. Mark missing evidence `NOT_PROVEN` and continue independent work.

## Required outputs

Report the selected operation, environment, redacted account mapping, observed differences, scoped changes and rollback, evidence for each claim, and the first unproven or failed step.

## Procedure

1. Trace the existing path. Map the application tenant, deployed worker or service, provider project, client or integration, granted principal, target resource and return route. Distinguish a workspace installation from an individual grant and an account login from an authorized sender.
2. Compare the intended settings with the active deployment and provider readback. Check API enablement, restrictions, scopes, callback, credential reference, service bindings and feature flags. Record the relevant runtime version and current official source for changing provider behavior. Treat example values as reference data.
3. For [Google web OAuth](https://developers.google.com/identity/protocols/oauth2/web-server), check the selected Cloud project, API, audience and consent status, client type and exact registered HTTPS redirect URI for production. Match requested and granted scopes to the specific operation. Check that the application binds the return to the initiating session and tenant and handles cancellation. Use the normal consent flow. Never collect or reproduce authorization codes, callback queries, tokens or credentials in chat, screenshots, logs or issues.
4. In change mode, preserve the previous non-secret settings and secret references. Reuse the existing integration, apply only the authorized difference, and read it back in the same environment. Keep global policies, other tenants, billing and unrelated integrations unchanged. Revert only the affected change if it breaks an existing route.
5. Exercise the smallest authorized operation via the application. Check the actual account, resource and returned result. Use isolated fixtures for denied, disconnected or mismatched tenant cases. For a write, use an authorized disposable target and account for cleanup. Do not repeat a write with an unknown outcome.
6. Localize failure to discovery, user consent, grant, runtime binding, provider response or application processing. Preserve redacted timestamps and correlation IDs. Recheck the affected operation and any preserved route after repair.

## Anti-patterns

Avoid creating a second client to mask drift, expanding scopes on speculation, copying secrets between environments, changing account-wide defaults to fix one route or declaring success from a green dashboard badge.

## Verification checklist

- [ ] The deployed service, grant and intended resource belong to the selected environment and tenant.
- [ ] Every change has scoped readback and a recovery path.
- [ ] The operation, evidence boundary and any residual risk are explicit.
