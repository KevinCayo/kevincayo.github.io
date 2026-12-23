import unittest
from bot.engine import simulate
from bot.adapters import explain
class TestEngine(unittest.TestCase):
    def test_balance_and_limits(self):
        for universe in ("ai","mixed","all"):
            r=simulate(10000,universe,20,10)
            self.assertAlmostEqual(sum(p["amount"] for p in r["positions"])+r["cash"],10000)
            self.assertGreaterEqual(r["cash"],1000)
            self.assertTrue(all(p["weight"]<=.2 for p in r["positions"]))
            self.assertTrue(all(o["status"]=="SIMULATED_ONLY" for o in r["paper_orders"]))
    def test_cap_retains_cash(self):
        self.assertEqual(simulate(10000,"ai",20,10)["cash"],4000)
    def test_all_cash(self):
        r=simulate(10000,"all",20,100)
        self.assertEqual(r["synthetic_return"],0)
        self.assertEqual(r["paper_orders"],[])
    def test_replay(self):
        r=simulate(10000,"mixed",25,10)
        self.assertEqual(len(r["synthetic_replay"]),13)
        self.assertTrue(0<=r["max_drawdown"]<=1)
    def test_validation(self):
        for args in [(0,"ai",20,10),(100,"invalid",20,10),(100,"ai",0,10),(100,"ai",20,101),(float("nan"),"ai",20,10)]:
            with self.assertRaises(ValueError):simulate(*args)
    def test_offline_note(self):
        self.assertIn("simulated",explain(simulate(10000,"ai",25,10)))
