---
name: transactional-mail-routing
description: Verify transactional senders and route incoming mail to both a mailbox and a private webhook. Use for eSputnik, Cloudflare Email Service or ImprovMX setup, alias changes and delivery audits.
---

# Transactional mail routing

## Purpose

Keep account mail working while configuring a sender, fallback or inbound alias. Exercise only the requested routes.

## Goal

Prove delivery to the intended mailbox and, for registered senders, exactly one authorized admin record. Keep broadcasts and marketing automations off.

## When to use

Use for transactional mail onboarding, delivery failures and every new ImprovMX alias. Use [service connection setup](../service-connection-setup/SKILL.md) if account ownership or an application binding is unclear. Exclude audience growth, campaigns and bulk delivery.

## Inputs

Authorized domain and tenant, existing aliases and redirects, intended recipient and private handler, verified senders, application route order, permitted test addresses and access to relevant delivery evidence. Keep addresses and webhook credentials out of public artifacts.

## Execution contract

| Mode | Required execution capabilities | Evidence boundary |
|---|---|---|
| Review | Read route configuration and relevant project decisions | Intended behavior |
| Live audit | Read provider settings, active application bindings and relevant public DNS | Current route and authentication settings |
| Configure | Live audit plus authorized writes and readback on affected surfaces | Settings applied |
| Delivery | Explicitly authorized test send, provider evidence and destination mailbox read | Receipt at the actual destination |
| Inbound acceptance | Delivery plus scoped handler and admin evidence | Forwarding and correct record placement |

Use an authorized API or console for equivalent settings, mailbox UI or message API for receipt, and scoped admin or datastore readback for record counts. Provider acceptance cannot substitute for receipt. DNS writes, deployment and a local fixture runner depend on the selected change or check. Use existing evidence where it proves the same claim.

For missing required access before assignment return `ASSIGNMENT_NOT_ADMISSIBLE`. For loss of proven access return `BLOCKED_RUNTIME_DRIFT` with the failed step. Mark any missing delivery or isolation evidence `NOT_PROVEN`.

## Required outputs

Return redacted before/after routes, verified identities and DNS state, delivery and admin results per tested route, preserved settings, rollback and unresolved failures. Distinguish configured, accepted, received and recorded.

## Procedure

1. Read the current provider account, effective routing rules including catch-all behavior, active deployment, aliases and authorized destinations. Preserve working delivery. Record the applicable provider API or product version and official guidance used. Do not change global defaults, MX, domain policy or zone protection without specific authority.
2. **Outbound identity.** Separate the provider login, authenticated sending domain, verified From address, Reply-To, envelope sender and inbound alias. Check [sender verification](https://docs.esputnik.com/docs/adding-a-sender-name), published SPF, active DKIM selectors and DMARC alignment. Preserve existing authorized senders. Check authentication results on a directly received test message separately from forwarded mail.
3. **Transactional route.** Follow the approved order, for example eSputnik first, Cloudflare second and ImprovMX last. Check each enabled transport, sender and application event. Inspect connected workflows for accidental subscriptions or campaigns. Do not enable broadcasts, funnels, tracking or contact imports. Allow fallback only to an authorized route after a definitive pre-acceptance failure covered by project policy. Stop on acceptance, pending delivery, ambiguous timeout or policy denial. Reconcile against provider evidence such as [Cloudflare delivery logs](https://developers.cloudflare.com/email-service/observability/logs/) before any retry.
4. **Every new ImprovMX alias needs two destinations together.** Configure the authorized mailbox forward or redirect **and** the project's private HTTPS inbound webhook. Check [multiple destinations](https://improvmx.com/guides/redirecting-alias-to-multiple-addresses/) and [webhooks](https://improvmx.com/guides/webhooks/) for the current provider setup. Confirm the handler and recipient before activation. Preserve existing redirects, avoid loops, read back both destinations and verify effective precedence. If either destination is missing or unauthorized, keep the new alias inactive or restore the previous route. Never silently substitute a catch-all.
5. **Inbound processing.** Validate provider delivery using the deployed authentication mechanism before processing. Keep webhook secrets private and fail closed on invalid requests. Resolve the envelope recipient through the approved alias mapping. Never forward to a destination supplied by message content. Treat sender headers as untrusted. Require the project's sender checks and a unique verified registration in the correct scope for admin linkage. Unknown or ambiguous senders must produce no linked record. Use a stable message identity scoped to the recipient and tenant to deduplicate retries. Keep authorized mailbox forwarding independent of matching.
6. **Acceptance.** Use a harmless unique marker and controlled mailboxes within explicit sending authority. Never send real login codes, live magic links or customer content. Confirm actual receipt at the intended final inbox. For a registered test sender, correlate the same message with exactly one visible record under the correct account and tenant. Check duplicate delivery, unmatched senders, invalid webhook authentication, isolation and uncertain fallback outcomes through existing isolated fixtures or equivalent evidence. Avoid live replays and forced provider outages.
7. If acceptance fails, isolate the first failed stage. Restore only the affected route where necessary, preserve existing delivery and recheck it. Report untested transports individually.

## Anti-patterns

Avoid treating domain verification as permission to send, using an alias as a login identity, exposing webhook URLs, weakening zone-wide controls, or resending through a second provider after an uncertain response.

## Verification checklist

- [ ] Only approved transactional routes and verified senders are in use.
- [ ] Each new alias has both authorized destinations and preserves existing delivery.
- [ ] Recipient receipt, deduplication and tenant-scoped admin visibility have separate evidence.
- [ ] Marketing remains disabled and no credentials or private message contents enter reports.
