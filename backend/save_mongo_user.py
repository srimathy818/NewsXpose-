import pymongo
from bson import json_util
import json

client = pymongo.MongoClient('mongodb://root:Vien*$2000@vienstereoptic.com:27017/?authSource=admin')
db = client['newsxpose']
auth_user = db['auth_user'].find_one()
users = db['users'].find_one()

with open('mongo_users_output_utf8.txt', 'w', encoding='utf-8') as f:
    f.write("auth_user:\n" + json_util.dumps(auth_user, indent=2) + "\n\n")
    f.write("users:\n" + json_util.dumps(users, indent=2) + "\n")
