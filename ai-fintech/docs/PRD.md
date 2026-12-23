# Fintech Intelligence Lab — independent PRD
## Problem
AI-generated financial outputs can obscure assumptions, data provenance and allocation risks. A transparent research sandbox lets analysts and product teams understand how scenario portfolios are built without sending real orders.
## Personas
Financial analyst, fintech product manager, software engineer and student.
## MVP
- Select a fictional market universe and capital inputs.
- Enforce initial position caps and cash reserve.
- Return basket weights, amounts, simulation-only records, stress P&L and synthetic replay.
- Explain calculations offline or through an optional LLM provider.
- Show data provenance and limitations on all reports.
## Acceptance criteria
- Sum of allocations and cash equals modeled capital to cents.
- Initial position weights never exceed cap; minimum cash is preserved.
- Invalid values fail validation; no actual security or broker endpoint exists.
- AI cannot mutate financial results or execute tools/orders.
- Local API keys never appear in browser or logged output.
## Success measures
Valid-output rate, completion rate, time to interpret a scenario, explanation grounding, reproducibility, and cost/latency per AI note. Targets to be set after evaluation.
## Future scope
Licensed data, point-in-time replay with fees/slippage, document retrieval, user authentication, role-based review, paper connector, audit and regulatory/compliance review. No live execution in MVP.
