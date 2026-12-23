# Sample PRD — Scheduled VM lifecycle actions

**Independent portfolio exercise.** No employer system design, roadmap or requirements are reproduced.

## Problem and objective
Nonproduction instances often remain active outside the hours they are needed. Give operators a controlled way to schedule compute start and stop actions, while preserving workload availability and handling failures transparently.

## Personas and use cases
- FinOps practitioner: reduce avoidable compute spend with visibility into scheduled actions.
- Application owner: start development environments before business hours and stop them afterward.
- Platform administrator: review and manage authorized schedules.

## MVP requirements
| Requirement | Acceptance criteria |
|---|---|
| Create schedule | Select instance, action, local time zone and recurring weekdays; validate conflicts before saving. |
| Preview next execution | Show upcoming occurrence in chosen time zone, with daylight-saving behavior explained. |
| Authorization | User must have permission to manage both schedule and target instance. |
| Execute reliably | Each occurrence carries an idempotency key; retries cannot duplicate an action. |
| Failure visibility | Status and timestamp are visible; authorization or state failures surface a reason. |
| Edit / disable | Future executions follow new schedule; in-flight actions show status. |
| Cost communication | State explicitly that stopping compute may not eliminate storage or licensing charges. |

## Proposed architecture
```mermaid
flowchart LR
 A[Console or API] --> B[Schedule service]
 B --> C[(Schedule store)]
 C --> D[Time-based dispatcher]
 D --> E[Durable execution queue]
 E --> F[Authorized action worker]
 F --> G[VM lifecycle API]
 F --> H[Execution events and monitoring]
```

**Illustrative API contract:** POST /schedules, GET /schedules/{id}, PATCH /schedules/{id}, DELETE /schedules/{id}; execution history available separately. A real design requires security, rate-limit and tenancy review.

## Non-functional requirements
- Tenant isolation, audit trails, retries with bounded backoff, idempotent execution.
- Timezone-aware scheduling; define DST and missed-occurrence policy.
- No implicit action on instances outside authorized scope.
- Operational SLO targets established with engineering and SRE after load testing.

## Phases
1. Individual scheduled stop, including failure visibility.
2. Individual start and stop, conflict management, cost reporting.
3. Fleet scheduling with limits, approvals and execution controls.

## Metrics and validation
Schedule creation completion, weekly active schedules, successful executions, duplicate-action rate, support tickets, estimated versus realized compute savings. Establish baselines before setting targets.

## Risks
Unintended downtime, failed startup, permissions changes, inaccurate savings estimates and overlapping schedules. Mitigate using confirmations, explicit targets, visible status, retry limits and lifecycle-state validation.
