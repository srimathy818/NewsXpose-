import pymongo
from bson import json_util
client = pymongo.MongoClient('mongodb://root:Vien*$2000@vienstereoptic.com:27017/?authSource=admin')
db = client['newsxpose']
print("auth_user:", json_util.dumps(db['auth_user'].find_one(), indent=2))
print("users:", json_util.dumps(db['users'].find_one(), indent=2))
