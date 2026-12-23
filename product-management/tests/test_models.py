import unittest
from projects.compute_economics import ComputeEconomics
from projects.vm_optimizer import optimize


class TestEconomics(unittest.TestCase):
    def test_cost_recovery(self):
        result = ComputeEconomics(12000, 192, 176, .7, .3).calculate()
        self.assertAlmostEqual(result["break_even_hourly_rate"] * result["billable_vcpu_hours"], 12000)
        self.assertAlmostEqual(1 - 12000 / (result["target_margin_hourly_rate"] * result["billable_vcpu_hours"]), .3)

    def test_less_sellable_capacity_raises_break_even(self):
        a = ComputeEconomics(12000, 192, 176, .7, .3).calculate()
        b = ComputeEconomics(12000, 192, 160, .7, .3).calculate()
        self.assertGreater(b["break_even_hourly_rate"], a["break_even_hourly_rate"])

    def test_invalid_capacity(self):
        with self.assertRaises(ValueError):
            ComputeEconomics(100, 10, 11, .5, .3).calculate()

    def test_invalid_utilization(self):
        with self.assertRaises(ValueError):
            ComputeEconomics(100, 10, 10, 0, .3).calculate()


class TestOptimizer(unittest.TestCase):
    def test_eligible_and_cheapest(self):
        results = optimize(10, 36)
        self.assertEqual(results[0]["name"], "General-16")
        self.assertTrue(all(r["vcpu"] >= 10 and r["memory_gb"] >= 36 for r in results))
        self.assertEqual(results, sorted(results, key=lambda r: r["hourly_rate"]))

    def test_no_match(self):
        self.assertEqual(optimize(100, 1000), [])

    def test_invalid_input(self):
        with self.assertRaises(ValueError):
            optimize(0, 16)


if __name__ == "__main__":
    unittest.main()
