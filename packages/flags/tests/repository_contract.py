# one suite for every FeatureFlagRepository (anchor's feature-flag-client-contract-test.go, moved to the repository).
# a subclass supplies the `repository` fixture; the fake runs it in the unit run, postgres in the integration run.
import pytest
from kasa_flags.ids import generate_unique_id
from kasa_flags.model import FeatureFlag, FeatureFlagDraft
from kasa_flags.repository_port import DuplicateKeyError, FeatureFlagRepository, OptimisticLockError
from kasa_flags.upsert import ID_PREFIX

from tests.builders.feature_flag import a_flag_draft


def _create(*, repository: FeatureFlagRepository, draft: FeatureFlagDraft) -> FeatureFlag:
    return repository.save(flag_id=generate_unique_id(ID_PREFIX), draft=draft, expected_updated_at=None)


class RepositoryContract:
    def test_find_all_returns_saved_flags_with_their_values(self, repository: FeatureFlagRepository) -> None:
        open_flag = repository.save(
            flag_id=generate_unique_id(ID_PREFIX), draft=a_flag_draft().open().build(), expected_updated_at=None
        )
        closed_flag = repository.save(
            flag_id=generate_unique_id(ID_PREFIX), draft=a_flag_draft().closed().build(), expected_updated_at=None
        )

        found = {flag.key: flag.default_value for flag in repository.find_all()}

        assert found[open_flag.key] is True
        assert found[closed_flag.key] is False

    def test_find_all_leaves_out_deleted_flags(self, repository: FeatureFlagRepository) -> None:
        deleted = repository.save(
            flag_id=generate_unique_id(ID_PREFIX), draft=a_flag_draft().deleted().build(), expected_updated_at=None
        )

        assert deleted.key not in {flag.key for flag in repository.find_all()}

    def test_find_one_by_key_returns_the_saved_flag(self, repository: FeatureFlagRepository) -> None:
        saved = repository.save(
            flag_id=generate_unique_id(ID_PREFIX), draft=a_flag_draft().build(), expected_updated_at=None
        )

        assert repository.find_one_by_key(saved.key) == saved

    def test_find_one_by_key_returns_none_for_an_unknown_key(self, repository: FeatureFlagRepository) -> None:
        assert repository.find_one_by_key("NO_SUCH_FLAG") is None

    def test_a_new_version_replaces_the_old_value(self, repository: FeatureFlagRepository) -> None:
        draft = a_flag_draft().open().build()
        first = _create(repository=repository, draft=draft)

        repository.save(
            flag_id=first.id,
            draft=a_flag_draft().with_key(draft.key).closed().build(),
            expected_updated_at=first.updated_at,
        )

        assert {flag.key: flag.default_value for flag in repository.find_all()}[draft.key] is False

    def test_history_lists_every_version_newest_first(self, repository: FeatureFlagRepository) -> None:
        draft = a_flag_draft().open().build()
        first = _create(repository=repository, draft=draft)
        repository.save(
            flag_id=first.id,
            draft=a_flag_draft().with_key(draft.key).closed().build(),
            expected_updated_at=first.updated_at,
        )

        assert [flag.default_value for flag in repository.find_history(first.id)] == [False, True]

    def test_a_save_with_a_stale_token_is_refused(self, repository: FeatureFlagRepository) -> None:
        draft = a_flag_draft().build()
        first = _create(repository=repository, draft=draft)
        repository.save(flag_id=first.id, draft=draft, expected_updated_at=first.updated_at)

        with pytest.raises(OptimisticLockError):
            repository.save(flag_id=first.id, draft=draft, expected_updated_at=first.updated_at)

    def test_a_second_flag_with_a_used_key_is_refused(self, repository: FeatureFlagRepository) -> None:
        draft = a_flag_draft().build()
        _create(repository=repository, draft=draft)

        with pytest.raises(DuplicateKeyError):
            _create(repository=repository, draft=draft)
