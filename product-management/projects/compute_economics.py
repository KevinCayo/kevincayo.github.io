"""Independent compute economics model; all inputs are hypothetical."""
import argparse
from dataclasses import dataclass, asdict
import json


@dataclass(frozen=True)
class ComputeEconomics:
    monthly_cost: float
    physical_vcpu: int
    sellable_vcpu: int
    utilization: float
    margin: float
    hours: int = 730

    def calculate(self) -> dict:
        if self.monthly_cost < 0 or self.physical_vcpu <= 0:
            raise ValueError("Cost must be nonnegative and capacity positive.")
        if not 0 < self.sellable_vcpu <= self.physical_vcpu:
            raise ValueError("Sellable capacity must be positive and at most physical capacity.")
        if not 0 < self.utilization <= 1 or not 0 <= self.margin < 1 or self.hours <= 0:
            raise ValueError("Utilization must be (0, 1], margin [0, 1), and hours positive.")
        billable_hours = self.sellable_vcpu * self.hours * self.utilization
        break_even = self.monthly_cost / billable_hours
        return {
            "sellable_capacity_ratio": self.sellable_vcpu / self.physical_vcpu,
            "theoretical_cost_per_vcpu_month": self.monthly_cost / self.physical_vcpu,
            "sellable_cost_per_vcpu_month": self.monthly_cost / self.sellable_vcpu,
            "billable_vcpu_hours": billable_hours,
            "break_even_hourly_rate": break_even,
            "target_margin_hourly_rate": break_even / (1 - self.margin),
        }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for name, kind, default in [
        ("monthly-cost", float, 12000), ("physical-vcpu", int, 192),
        ("sellable-vcpu", int, 176), ("utilization", float, .70),
        ("margin", float, .30), ("hours", int, 730),
    ]:
        parser.add_argument("--" + name, type=kind, default=default)
    args = parser.parse_args()
    model = ComputeEconomics(**vars(args))
    try:
        print(json.dumps({"inputs": asdict(model), "results": model.calculate()}, indent=2))
    except ValueError as error:
        parser.error(str(error))
