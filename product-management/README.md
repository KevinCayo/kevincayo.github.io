# Kevin Cayo

### Technical Product Management | Cloud Infrastructure | AI Compute | Commercial Strategy

I am a product manager at IBM Cloud focused on the intersection of engineering, business strategy, and infrastructure economics. My work spans virtual compute portfolios, pricing and packaging, hardware evaluation, AI infrastructure, customer experience, and cross-functional launch execution.

I approach products through four questions: **Does it solve a customer problem? Can we build and operate it? Can we make it commercially viable? How will we measure success?**

## Explore my portfolio

- [Product marketing](marketing.html) — product positioning, personas, packaging hypotheses, launch plan and metrics.
- [Technical documentation](docs.html) — quickstart, model reference, architecture, proposed API and artifacts.
- [Competitive intelligence](competitive.html) — seven-provider public evidence matrix and normalized benchmark methodology.
- [Market research](market.html) — sourced Q3 2026 market signals, customer segmentation and monitoring resources.

- [Interactive portfolio website](index.html) — project demos and professional overview.
- [Cloud strategy lab](lab.html) — seven interactive models and a sample SQL analytics dashboard.
- [Product leadership case studies](leadership.html) — seven areas of focus and product decision frameworks.
- [GitHub profile README template](GITHUB_PROFILE.md) — copy into your own profile repository.

## Technical project library

The independent projects use fictional data, assumptions, and configurations. None are IBM software or internal models.

| Project | Technical methods | Business decision | Source |
|---|---|---|---|
| Compute Unit Economics | Python, sensitivity modeling | Cost recovery and sellable capacity | [Code](projects/compute_economics.py) |
| VM Portfolio Optimizer | Python, constraint filtering | Lowest-cost eligible resource configuration | [Code](projects/vm_optimizer.py) |
| Regional Pricing | Python, JavaScript | Regional and discount price effects | [Code](projects/strategy_lab.py) |
| Reservation Economics | Python, break-even analysis | Commitment vs on-demand | [Code](projects/strategy_lab.py) |
| GPU Capacity Planning | Python, resource modeling | Accelerator supply and unserved demand | [Code](projects/strategy_lab.py) |
| VM Scheduling | Python, cost analysis | Nonproduction cost avoidance | [Code](projects/strategy_lab.py) |
| AI Inference TCO | Python, throughput economics | Cost per million tokens | [Code](projects/strategy_lab.py) |
| Spot Strategy | Python, recovery overhead model | Interruptible vs on-demand cost | [Code](projects/strategy_lab.py) |
| Roadmap Prioritization | Python, RICE scoring | Initiative trade-offs | [Code](projects/strategy_lab.py) |
| Compute KPI Dashboard | SQLite, aggregation, window functions | Utilization, revenue growth and margin | [SQL](analytics/portfolio.sql) |

## Product and architecture artifacts

- [Sample VM lifecycle automation PRD](product-artifacts/sample-prd.md): personas, API scope, architecture, acceptance criteria, phases, risk and metrics.
- [Architecture decision record](product-artifacts/architecture-decisions.md): asynchronous scheduling, idempotency, operational reliability.
- [Hardware evaluation framework](product-artifacts/hardware-evaluation.md): CPU, memory, cost, compatibility, supply and lifecycle readiness.
- [Launch readiness framework](product-artifacts/launch-readiness.md): engineering, billing, capacity, commercial, UX and operations gates.
- [Professional case study overview](CASE_STUDIES.md): product context, decision approach and measures.

## Skills demonstrated

| Technical leadership | Commercial strategy | Product execution |
|---|---|---|
| Cloud IaaS and virtual compute | Cost-to-serve and unit economics | Product vision and requirements |
| CPU/GPU infrastructure | Pricing and packaging | Roadmap planning and prioritization |
| Python and JavaScript | Commitment and Spot economics | Agile and cross-functional delivery |
| SQL and analytics | Capacity economics and profitability | Launch readiness and governance |
| System design and APIs | Scenario and sensitivity analysis | Customer experience and lifecycle |

## Run locally

Python 3.10+; standard library only. Open index.html in a browser for the interactive site.

```bash
python projects/compute_economics.py --monthly-cost 12000 --physical-vcpu 192 --sellable-vcpu 176 --utilization 0.7 --margin 0.3
python projects/vm_optimizer.py --vcpu 10 --memory 36
python projects/strategy_lab.py reservation --inputs '{"usage": 0.8}'
python projects/strategy_lab.py gpu-capacity
python projects/strategy_lab.py inference-tco
python analytics/run_dashboard.py
python -m unittest discover -s tests -v
```

## Repository architecture

```
index.html                     Portfolio home
lab.html / lab.js              Browser-based strategy lab
leadership.html                Professional focus and case studies
projects/                      Python decision models
analytics/                     SQL and dashboard query runner
product-artifacts/             Product requirements, architecture, hardware and launch guides
tests/                         Automated Python test suite
.github/workflows/tests.yml     Continuous integration on push / pull request
GITHUB_PROFILE.md               GitHub profile README template
PUBLICATION_CHECKLIST.md        Personalization and public-release checklist
```

## Publish

Upload these files to the root of a GitHub repository and enable GitHub Pages from the main branch. Customize links and public credentials before publishing; see the [publication checklist](PUBLICATION_CHECKLIST.md).

## Research and evidence

The source-backed comparison is a point-in-time snapshot reviewed December 20, 2026. Provider terms and market figures may change. Benchmark and monitoring CSVs are in research/. The illustrative API in product-artifacts/openapi.yaml is a design contract, not a live service.

## Disclosure

I work at IBM Cloud, but this is my independent personal portfolio. No confidential customer details, internal price lists, proprietary code, nonpublic hardware roadmaps or undocumented business results are included. All sample prices, metrics, requirements, models and datasets are educational and illustrative.
