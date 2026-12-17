from testme import law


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


@law(requires="True", ensures='role_name(0) == "none"', proof="rfl")
def test_role_name_none():
    assert role_name(0) == "none"


@law(requires="True", ensures='role_name(3) == "owner"', proof="rfl")
def test_role_name_owner():
    assert role_name(3) == "owner"


@law(requires="True", ensures="clamp(5, 0, 10) == 5", proof="rfl")
def test_clamp_inside():
    assert clamp(5, 0, 10) == 5


@law(requires="True", ensures="clamp(0, 10, 20) == 10", proof="rfl")
def test_clamp_below():
    assert clamp(0, 10, 20) == 10
