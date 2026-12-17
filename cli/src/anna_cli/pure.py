def role_name(role: int) -> str:
    if role == 1:
        return "viewer"
    if role == 2:
        return "editor"
    if role == 3:
        return "owner"
    return "none"


def clamp(value: int, low: int, high: int) -> int:
    if value < low:
        return low
    if value > high:
        return high
    return value
