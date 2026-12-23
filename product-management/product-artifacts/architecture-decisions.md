# Example architecture decision record

## ADR-001 — Decouple the scheduling control plane from action execution
**Status:** Proposed (portfolio design exercise)

**Context:** Scheduled actions may arrive in bursts. A synchronous action path couples schedule dispatch to downstream lifecycle API latency.

**Decision:** Use a durable queue and independent authorized action workers, with occurrence-level idempotency keys and bounded retry policy.

**Alternatives:** Direct synchronous execution (simpler but less resilient under bursts); per-instance timers (harder to operate at fleet scale).

**Consequences:** Extra queue and state management; improved isolation and retry control. Requires a dead-letter policy, observability, tenancy boundaries, and an explicit policy for missed or cancelled occurrences.

**Validation:** Load tests, duplicate delivery test, revoked permissions test, API throttling test, daylight-saving transition test and failover recovery test.
