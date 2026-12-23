-- Independent synthetic monthly compute dataset. SQLite-compatible.
CREATE TABLE IF NOT EXISTS compute_metrics (
  month TEXT, family TEXT, capacity_hours INTEGER, sold_hours INTEGER,
  revenue REAL, direct_cost REAL,
  CHECK (sold_hours BETWEEN 0 AND capacity_hours)
);
DELETE FROM compute_metrics;
INSERT INTO compute_metrics VALUES
 ('2026-01','General',100000,61000,24400,18000),
 ('2026-02','General',100000,68000,27200,18000),
 ('2026-03','General',120000,83000,33200,21000),
 ('2026-01','GPU',15000,9000,36000,27000),
 ('2026-02','GPU',15000,11000,44000,27000),
 ('2026-03','GPU',18000,14000,56000,32400),
 ('2026-01','Memory',60000,35000,17500,13000),
 ('2026-02','Memory',60000,38500,19250,13000),
 ('2026-03','Memory',65000,42000,21000,14000);
-- Portfolio economics and utilization.
SELECT family, SUM(revenue) revenue, SUM(direct_cost) cost,
       ROUND(100.0*SUM(sold_hours)/SUM(capacity_hours),2) utilization_pct,
       ROUND(100.0*(SUM(revenue)-SUM(direct_cost))/SUM(revenue),2) contribution_margin_pct
FROM compute_metrics GROUP BY family ORDER BY revenue DESC;
-- Monthly revenue growth.
WITH monthly AS (SELECT month,SUM(revenue) revenue FROM compute_metrics GROUP BY month),
      lagged AS (SELECT *, LAG(revenue) OVER (ORDER BY month) prior_revenue FROM monthly)
SELECT month,revenue,ROUND(100.0*(revenue-prior_revenue)/prior_revenue,2) mom_pct FROM lagged;
