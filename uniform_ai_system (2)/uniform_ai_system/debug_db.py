import sqlite3
from config.settings import DB_PATH

conn = sqlite3.connect(DB_PATH)

tables = conn.execute("""
SELECT name FROM sqlite_master WHERE type='table'
""").fetchall()

print("TABLES IN DATABASE:")
for t in tables:
    print("-", t[0])
