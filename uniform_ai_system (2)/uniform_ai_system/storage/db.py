import sqlite3

DB_PATH = "uniform_ai.db"

def get_connection():
    return sqlite3.connect(DB_PATH)
