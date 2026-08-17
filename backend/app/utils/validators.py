import re
from typing import Tuple


def validate_username(username: str) -> Tuple[bool, str]:
    """Validates that username contains only alphanumeric characters and underscores, length 3-30."""
    if not username or len(username) < 3 or len(username) > 30:
        return False, "Username must be between 3 and 30 characters."
    if not re.match(r"^[a-zA-Z0-9_]+$", username):
        return False, "Username can only contain letters, numbers, and underscores."
    return True, ""


def validate_password_strength(password: str) -> Tuple[bool, str]:
    """Checks password length."""
    if not password or len(password) < 6:
        return False, "Password must be at least 6 characters long."
    return True, ""


def validate_cgpa(cgpa: float) -> bool:
    """Validates CGPA scale 0.0 to 10.0."""
    return 0.0 <= cgpa <= 10.0
