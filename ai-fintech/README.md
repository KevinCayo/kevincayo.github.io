# Fintech Intelligence Lab | Kevin Cayo

An independent technical product management portfolio project demonstrating AI-assisted financial research, multi-market portfolio modeling, quantitative analysis and safe automation. It is educational, not a trading service, and does not recommend real investments.

## Website
Open index.html locally or publish this repository with GitHub Pages.
- Overview: product concept and architecture
- Portfolio Lab: interactive fictional portfolio, risk limits, cash, synthetic replay and stress
- Markets: equities, ETFs, bonds, FX, commodities, REITs, digital assets and derivatives
- Build the Bot: step-by-step implementation, Claude and OpenAI integration
- Technical Docs: data contract, algorithms, testing and controls
- Product Strategy: personas, competitive landscape, go-to-market, roadmap

## Run the bot
Python 3.10+, standard library for offline mode.
```bash
python -m bot.run --capital 10000 --universe ai --cap 25 --cash 10
python -m bot.run --capital 10000 --universe mixed --cap 20 --cash 15
python -m unittest discover -s tests -v
node tests/test_browser.js
```
The fixed fictional baskets are equal-weighted at entry, subject to a per-position cap and minimum cash. Unallocated funds remain cash. A synthetic monthly return replay and stress scenario are educational only. No orders are submitted, and no forecasts or returns are promised.

## Optional AI integrations
Install requirements only if you want to call a model locally. Model IDs are supplied by your own provider account, not hard-coded.
```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements-ai.txt
export ANTHROPIC_API_KEY="YOUR_KEY"
export ANTHROPIC_MODEL="YOUR_AVAILABLE_MODEL"
python -m bot.run --provider claude
# or
export OPENAI_API_KEY="YOUR_KEY"
export OPENAI_MODEL="YOUR_AVAILABLE_MODEL"
python -m bot.run --provider openai
```
Official references: [Claude Messages API](https://platform.claude.com/docs/en/api/python/messages/create), [OpenAI Responses API examples](https://developers.openai.com/api/docs/guides/text), [Alpaca paper-trading limitations](https://docs.alpaca.markets/us/docs/paper-trading), [SEC Investor.gov educational material](https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset).

The adapter sends only fictional simulation data for explanation; language-model responses are untrusted, cannot control allocation, and should be reviewed. Live API calls were not tested. Never commit keys or send private financial data.

## GitHub Pages integration
Option A: Create a repository named ai-fintech-lab and publish main/root from Settings → Pages. The URL will be yourusername.github.io/ai-fintech-lab/.
Option B: To include it in your existing personal site, copy the entire contents to an ai-fintech/ subfolder in your username.github.io repository and add a navigation link pointing to ai-fintech/index.html. Keep the existing homepage and other files intact.
Only the static website runs on GitHub Pages; the Python bot runs locally or on a separately secured backend.

## Architecture
```
data/assets.json + assets.js     Fictional asset universe, shocks and returns
bot/engine.py                  Deterministic allocation and scenario engine
bot/adapters.py                Optional AI explanation providers
bot/run.py                     Command line entry point
simulator.js + app.js          Static browser implementation and rendering
docs/                          Product requirements and architecture
tests/                         Python and JavaScript unit tests
.github/workflows/tests.yml    Automated validation
```
## Limitations
No live market data, real brokerage, tax or cost simulation, continuous rebalancing, options/futures valuation, or production financial advice. The stress assumptions and monthly returns are entirely fictional, not a historical backtest or predicted performance. This personal project is unrelated to IBM systems.
