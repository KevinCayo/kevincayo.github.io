"""Synthetic cloud decision models. No employer data or live cloud prices."""
import argparse
import json
import math

def positive(**values):
    for name, value in values.items():
        if not math.isfinite(value) or value <= 0:
            raise ValueError(f"{name} must be positive and finite.")

def fraction(**values):
    for name, value in values.items():
        if not math.isfinite(value) or not 0 <= value <= 1:
            raise ValueError(f"{name} must be between 0 and 1.")

def pricing(hourly, hours, regional_uplift, volume_discount):
    """Linear hourly pricing, with illustrative regional uplift and discount."""
    positive(hourly=hourly, hours=hours)
    fraction(regional_uplift=regional_uplift, volume_discount=volume_discount)
    base = hourly * hours
    return {"base_monthly": base, "regional_monthly": base * (1+regional_uplift),
            "net_monthly": base * (1+regional_uplift) * (1-volume_discount)}

def reservation(on_demand, discount, usage, hours=730):
    """Full-period commitment with no upfront fees or resale."""
    positive(on_demand=on_demand, hours=hours)
    fraction(discount=discount, usage=usage)
    od, committed = on_demand * hours * usage, on_demand * hours * (1-discount)
    return {"on_demand_monthly":od, "committed_monthly":committed,
            "commitment_savings":od-committed, "break_even_utilization":1-discount}

def gpu_capacity(hosts, gpus_per_host, reserve, demand, unit_cost):
    """Whole accelerator capacity, with reserved capacity rounded upward."""
    positive(hosts=hosts, gpus_per_host=gpus_per_host, unit_cost=unit_cost)
    if hosts != int(hosts) or gpus_per_host != int(gpus_per_host) or demand != int(demand) or demand < 0:
        raise ValueError("Host, GPU and demand counts must be whole numbers; demand cannot be negative.")
    fraction(reserve=reserve)
    total = int(hosts * gpus_per_host)
    reserved = math.ceil(total * reserve)
    sellable = total-reserved
    return {"installed_gpus": total, "reserved_gpus":reserved, "sellable_gpus":sellable,
            "unserved_demand":max(0,demand-sellable), "spare_gpus":max(0,sellable-demand),
            "modeled_hardware_cost": total * unit_cost}

def scheduling(instances, rate, daily_hours, active_days, days=30):
    """Compute-only cost; assumes no instance billing while stopped."""
    positive(instances=instances, rate=rate, days=days)
    if instances != int(instances) or not 0 <= daily_hours <= 24 or not 0 <= active_days <= days:
        raise ValueError("Invalid counts or schedule.")
    baseline = instances*rate*days*24
    scheduled = instances*rate*daily_hours*active_days
    return {"always_on_cost":baseline, "scheduled_cost":scheduled,
            "savings":baseline-scheduled, "savings_fraction":1-scheduled/baseline}

def inference_tco(requests, tokens, throughput, accelerator_rate, utilization, other_cost):
    """Simplified token-throughput model; excludes queueing and peak capacity."""
    positive(requests=requests, tokens=tokens, throughput=throughput, accelerator_rate=accelerator_rate)
    fraction(utilization=utilization)
    if utilization <= 0 or other_cost < 0:
        raise ValueError("Utilization must be positive and other costs nonnegative.")
    total_tokens=requests*tokens
    gpu_hours=total_tokens/(throughput*3600*utilization)
    compute=gpu_hours*accelerator_rate
    return {"monthly_tokens":total_tokens, "accelerator_hours":gpu_hours, "compute_cost":compute,
            "total_cost":compute+other_cost, "cost_per_million_tokens":(compute+other_cost)*1e6/total_tokens}

def spot_strategy(od_rate, spot_rate, productive_hours, recovery_fraction):
    """Expected-equivalent productive cost with extra billed retry hours."""
    positive(od_rate=od_rate, spot_rate=spot_rate, productive_hours=productive_hours)
    fraction(recovery_fraction=recovery_fraction)
    if recovery_fraction == 1:
        raise ValueError("Recovery fraction must be less than one.")
    od=od_rate*productive_hours
    spot=spot_rate*productive_hours/(1-recovery_fraction)
    return {"on_demand_cost":od,"spot_effective_cost":spot,"spot_savings":od-spot,
            "break_even_recovery_fraction":1-spot_rate/od_rate}

def roadmap(reach, impact, confidence, effort):
    """Illustrative RICE score, with reach measured over a consistent period."""
    positive(reach=reach, impact=impact, effort=effort)
    fraction(confidence=confidence)
    return {"rice_score":reach*impact*confidence/effort}

MODELS={
    "pricing":(pricing,{"hourly":.40,"hours":730,"regional_uplift":.15,"volume_discount":.10}),
    "reservation":(reservation,{"on_demand":.40,"discount":.35,"usage":.8}),
    "gpu-capacity":(gpu_capacity,{"hosts":20,"gpus_per_host":8,"reserve":.1,"demand":150,"unit_cost":10000}),
    "scheduling":(scheduling,{"instances":50,"rate":.3,"daily_hours":10,"active_days":22}),
    "inference-tco":(inference_tco,{"requests":1e6,"tokens":500,"throughput":1500,"accelerator_rate":4,"utilization":.65,"other_cost":500}),
    "spot-strategy":(spot_strategy,{"od_rate":.4,"spot_rate":.16,"productive_hours":1000,"recovery_fraction":.2}),
    "roadmap":(roadmap,{"reach":100,"impact":2,"confidence":.8,"effort":5}),
}

if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("model",choices=MODELS)
    p.add_argument("--inputs",default="{}",help="JSON object with input overrides")
    args=p.parse_args()
    fn, defaults=MODELS[args.model]
    try:
        inputs={**defaults,**json.loads(args.inputs)}
        print(json.dumps({"model":args.model,"inputs":inputs,"results":fn(**inputs)},indent=2))
    except (TypeError, ValueError) as e:
        p.error(str(e))
