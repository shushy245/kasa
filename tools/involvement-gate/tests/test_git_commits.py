from pathlib import Path

import pytest
from involvement_gate.commit_facts import CommitFound, CommitMissing
from involvement_gate.git_commits import inspect_commit

from tests.drivers.git_repo import GitRepo, Signer

# runs real git and ssh-keygen: the signature check is the whole point, and a fake would prove nothing about it.


@pytest.fixture
def repo(tmp_path: Path) -> GitRepo:
    return GitRepo(tmp_path)


def test_a_commit_signed_by_the_allowed_key_is_signed_in_history_with_its_files(repo: GitRepo) -> None:
    sha = repo.commit(path="apps/relay.py", signer=Signer.ALLOWED)

    facts = inspect_commit(repo_root=repo.root, sha=sha[:7], allowed_signers=repo.allowed_signers)

    assert facts == CommitFound(signed_by_allowed_key=True, in_head_history=True, files=frozenset({"apps/relay.py"}))


@pytest.mark.parametrize("signer", [Signer.OTHER, Signer.NONE])
def test_a_commit_signed_by_another_key_or_none_is_not_signed(*, repo: GitRepo, signer: Signer) -> None:
    sha = repo.commit(path="apps/relay.py", signer=signer)

    facts = inspect_commit(repo_root=repo.root, sha=sha, allowed_signers=repo.allowed_signers)

    assert isinstance(facts, CommitFound)
    assert facts.signed_by_allowed_key is False


def test_a_signed_commit_replaced_by_an_amend_is_no_longer_in_history(repo: GitRepo) -> None:
    sha = repo.commit(path="apps/relay.py", signer=Signer.ALLOWED)
    repo.amend_unsigned()

    facts = inspect_commit(repo_root=repo.root, sha=sha, allowed_signers=repo.allowed_signers)

    assert facts == CommitFound(signed_by_allowed_key=True, in_head_history=False, files=frozenset({"apps/relay.py"}))


@pytest.mark.parametrize("sha", ["0000000", "not-a-sha", "--all", "HEAD~5"])
def test_a_sha_git_cannot_resolve_is_missing(*, repo: GitRepo, sha: str) -> None:
    assert inspect_commit(repo_root=repo.root, sha=sha, allowed_signers=repo.allowed_signers) == CommitMissing()


def test_a_local_git_config_pointing_at_a_fake_verifier_does_not_count_as_signed(repo: GitRepo) -> None:
    sha = repo.commit(path="apps/relay.py", signer=Signer.OTHER)
    repo.use_an_always_happy_verifier()

    facts = inspect_commit(repo_root=repo.root, sha=sha, allowed_signers=repo.allowed_signers)

    assert isinstance(facts, CommitFound)
    assert facts.signed_by_allowed_key is False
