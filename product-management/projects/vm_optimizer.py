"""Select the lowest-cost eligible VM from an illustrative catalog."""
import argparse
from dataclasses import dataclass, asdict
import json


@dataclass(frozen=True)
class Profile:
    name: str
    vcpu: int
    memory_gb: int
    hourly_rate: float


CATALOG = (
    Profile("General-4", 4, 16, .18),
    Profile("General-8", 8, 32, .34),
    Profile("General-16", 16, 64, .65),
    Profile("Compute-16", 16, 32, .49),
    Profile("Memory-8", 8, 64, .46),
    Profile("Memory-16", 16, 128, .85),
    Profile("General-32", 32, 128, 1.20),
)


def optimize(vcpu: int, memory: int, hours: float = 730) -> list[dict]:
    if vcpu <= 0 or memory <= 0 or not 0 < hours <= 744:
        raise ValueError("Resource requirements must be positive; monthly hours must be in (0, 744].")
    eligible = [p for p in CATALOG if p.vcpu >= vcpu and p.memory_gb >= memory]
    return [
        {**asdict(p), "monthly_cost": round(p.hourly_rate * hours, 2),
         "unused_vcpu": p.vcpu - vcpu, "unused_memory_gb": p.memory_gb - memory}
        for p in sorted(eligible, key=lambda p: (p.hourly_rate, p.vcpu, p.memory_gb, p.name))
    ]


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--vcpu", default=10, type=int)
    parser.add_argument("--memory", default=36, type=int)
    parser.add_argument("--hours", default=730, type=float)
    args = parser.parse_args()
    try:
        results = optimize(args.vcpu, args.memory, args.hours)
        print(json.dumps({"recommended": results[0] if results else None, "eligible": results}, indent=2))
    except ValueError as error:
        parser.error(str(error))
