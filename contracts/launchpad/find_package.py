
import json

try:
    with open('objects.json', 'r', encoding='utf-16-le') as f:
        data = json.load(f)
except Exception:
    with open('objects.json', 'r') as f:
        data = json.load(f)

for obj in data:
    if 'data' in obj and 'type' in obj['data']:
        if 'UpgradeCap' in obj['data']['type']:
            print(f"UpgradeCap Output: {json.dumps(obj, indent=2)}")
            # The package ID is usually in fields.package or similar
            if 'content' in obj['data'] and 'fields' in obj['data']['content']:
                 print(f"Package ID: {obj['data']['content']['fields']['package']}")
