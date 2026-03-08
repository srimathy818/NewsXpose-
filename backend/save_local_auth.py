import pymongo
from bson import json_util
import json

c = pymongo.MongoClient()
auth_user = c.newschecker_db.auth_user.find_one()

with open('local_auth_utf8.txt', 'w', encoding='utf-8') as f:
    f.write("local auth_user:\n" + json_util.dumps(auth_user, indent=2) + "\n\n")
