import unittest
from projects.strategy_lab import *
class TestLab(unittest.TestCase):
    def test_pricing(self):
        self.assertAlmostEqual(pricing(.4,730,.15,.1)["net_monthly"],302.22)
    def test_commitment_break_even(self):
        self.assertAlmostEqual(reservation(1,.3,.7)["commitment_savings"],0)
    def test_gpu_reserve(self):
        self.assertEqual(gpu_capacity(20,8,.1,150,10000)["unserved_demand"],6)
    def test_schedule(self):
        self.assertEqual(scheduling(1,1,10,22)["savings"],500)
    def test_inference(self):
        self.assertAlmostEqual(inference_tco(1000,1000,1000,3.6,1,0)["cost_per_million_tokens"],1)
    def test_spot(self):
        self.assertAlmostEqual(spot_strategy(.4,.16,1000,.2)["spot_savings"],200)
    def test_rice(self):
        self.assertEqual(roadmap(100,2,.8,5)["rice_score"],32)
    def test_reject_invalid(self):
        for fn, args in [(reservation,(1,.5,1.5)),(gpu_capacity,(1,8,.1,-1,1)),(spot_strategy,(1,.5,5,1)),(inference_tco,(1,1,1,1,0,1))]:
            with self.subTest(fn=fn.__name__), self.assertRaises(ValueError):
                fn(*args)
