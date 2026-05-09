from datetime import datetime, timedelta

def calculate_cost(resource_type, usage):
    if resource_type == "Compute":
        return "High" if usage == "High" else "Medium"
    elif resource_type == "Database":
        return "High"
    elif resource_type == "Storage":
        return "Low"
    elif resource_type == "Network":
        return "Medium"
    return "Medium"


def is_expired(created_at, duration):
    if not created_at:
        return False
    return datetime.utcnow() > created_at + timedelta(days=int(duration))