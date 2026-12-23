import argparse,json
from bot.engine import simulate
from bot.adapters import explain
def main():
    p=argparse.ArgumentParser(description="AI portfolio research sandbox; no brokerage orders")
    p.add_argument("--capital",type=float,default=10000)
    p.add_argument("--universe",choices=["ai","mixed","all"],default="mixed")
    p.add_argument("--cap",type=float,default=25)
    p.add_argument("--cash",type=float,default=10)
    p.add_argument("--provider",choices=["offline","claude","openai"],default="offline")
    a=p.parse_args()
    try:r=simulate(a.capital,a.universe,a.cap,a.cash)
    except ValueError as e:p.error(str(e))
    try:r["research_note"]=explain(r,a.provider)
    except Exception as e:r["research_note"]="AI provider unavailable; deterministic results preserved. Error type: "+type(e).__name__
    print(json.dumps(r,indent=2))
if __name__=="__main__":main()
