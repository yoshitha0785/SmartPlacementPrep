import json
from typing import List, Any


def serialize_list(items: List[Any]) -> str:
    """Converts a Python list to a JSON string for DB storage."""
    if not items:
        return "[]"
    return json.dumps(items)


def deserialize_list(json_str: str) -> List[Any]:
    """Converts JSON string from DB to Python list."""
    if not json_str:
        return []
    try:
        data = json.loads(json_str)
        if isinstance(data, list):
            return data
        return [data]
    except Exception:
        # Fallback to comma separation
        return [item.strip() for item in json_str.split(",") if item.strip()]
