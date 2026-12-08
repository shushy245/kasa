import pytest

_INTEGRATION_DIR = "/tests/integration/"


def pytest_collection_modifyitems(items: list[pytest.Item]) -> None:
    """marks every test under tests/integration/ by location, so `-m "not integration"` is a real database-free run."""
    for item in items:
        if _INTEGRATION_DIR in str(item.path):
            item.add_marker(pytest.mark.integration)
