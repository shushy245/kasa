import pytest

from tests.fakes.feature_flag_repository import FakeFeatureFlagRepository
from tests.repository_contract import RepositoryContract


class TestFakeRepository(RepositoryContract):
    @pytest.fixture
    def repository(self) -> FakeFeatureFlagRepository:
        return FakeFeatureFlagRepository()
