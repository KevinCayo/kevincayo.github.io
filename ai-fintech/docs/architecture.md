# ADR-001 — Separate allocation logic from AI narratives
Status: implemented for education. 
Context: language models can hallucinate numbers, misinterpret financial documents or follow untrusted text. Allocation must be reproducible and enforce explicit constraints.
Decision: use a deterministic Python/JavaScript engine for financial calculations. Optional LLM adapter receives serialized fictional outputs and returns only explanation text. No broker tools or execution privileges are supplied.
Alternatives: LLM-generated weights (less reproducible), direct autonomous order execution (not within scope), manual spreadsheet (limited workflow integration).
Consequences: auditable allocations but limited strategy sophistication. AI output remains untrusted and requires review. Real-data and broker integration require separate authentication, source validation, position checks, operational monitoring and professional compliance review.
