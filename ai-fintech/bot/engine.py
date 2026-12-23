"""Deterministic paper-only portfolio simulator; fictional baskets, never securities orders."""
from pathlib import Path
import json, math
ASSETS=json.loads((Path(__file__).parents[1]/"data"/"assets.json").read_text())

def simulate(capital:float, universe:str, cap_pct:float, cash_pct:float):
    if not all(math.isfinite(x) for x in (capital,cap_pct,cash_pct)) or not 1<=capital<=10_000_000 or not 1<=cap_pct<=100 or not 0<=cash_pct<=100:
        raise ValueError("Capital must be $1–$10M, position cap 1–100%, cash 0–100%.")
    if universe not in {"ai","mixed","all"}:
        raise ValueError("Unknown universe")
    selected=[a for a in ASSETS if universe=="all" or (universe=="ai" and a["theme"]=="AI") or (universe=="mixed" and a["theme"]!="Speculative")]
    cents=math.floor(capital*100+1e-7)
    per=min(math.floor(cents*(100-cash_pct)/100/len(selected)),math.floor(cents*cap_pct/100))
    cash=cents-per*len(selected)
    positions=[{"id":a["id"],"name":a["name"],"market":a["market"],"amount":per/100,"weight":per/cents} for a in selected]
    # Buy-and-hold synthetic replay; allocation only uses a predefined universe, not future returns.
    values=[per/100]*len(selected)
    curve=[cents/100]; peak=curve[0]; drawdown=0.0
    for month in range(12):
        values=[v*(1+a["returns"][month]) for v,a in zip(values,selected)]
        nav=cash/100+sum(values)
        curve.append(nav);peak=max(peak,nav);drawdown=max(drawdown,1-nav/peak)
    stress=sum(per/100*a["shock"] for a in selected)
    return {"mode":"fictional paper simulation","capital":cents/100,"positions":positions,"cash":cash/100,
            "paper_orders":[{"id":p["id"],"side":"ALLOCATE","amount":p["amount"],"status":"SIMULATED_ONLY"} for p in positions if p["amount"]>0],
            "synthetic_replay":curve,"synthetic_return":curve[-1]/curve[0]-1,"max_drawdown":drawdown,
            "stress_pnl":stress,"stress_return":stress/(cents/100)}
