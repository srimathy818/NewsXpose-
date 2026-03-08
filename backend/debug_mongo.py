
from pymongo import MongoClient
import os

client = MongoClient('mongodb://localhost:27017/')
db = client['newschecker_db']

print("--- NEWS HISTORY (Last 10) ---")
col_history = db['news_history']
for h in col_history.find().sort('_id', -1).limit(10):
    user_id = h.get('user_id')
    text = h.get('text', '')[:50]
    result = h.get('result')
    print(f"ID: {h.get('_id')}, User: {user_id}, Result: {result}, Text: {text}")

print("\n--- TRUTH REPORTS (Last 10) ---")
col_reports = db['truth_reports']
for r in col_reports.find().sort('_id', -1).limit(10):
    user_id = r.get('user_id')
    title = r.get('title', '')[:50]
    print(f"ID: {r.get('_id')}, User: {user_id}, Title: {title}")

print("\n--- USERS (Last 5) ---")
col_users = db['auth_user']
for u in col_users.find().limit(5):
    print(f"ID: {u.get('id')}, Username: {u.get('username')}")
