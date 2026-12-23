"""Run the standalone SQLite portfolio queries using Python's standard library."""
import sqlite3
from pathlib import Path
import csv,sys
sql=Path(__file__).with_name("portfolio.sql").read_text()
with sqlite3.connect(":memory:") as con:
    for statement in sql.split(";"):
        if not statement.strip():
            continue
        cur=con.execute(statement)
        if cur.description:
            out=csv.writer(sys.stdout)
            out.writerow([d[0] for d in cur.description])
            out.writerows(cur.fetchall())
            print()
