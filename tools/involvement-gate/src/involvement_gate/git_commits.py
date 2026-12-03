import re
import subprocess
from pathlib import Path

from involvement_gate.commit_facts import CommitFacts, CommitFound, CommitMissing

# only an abbreviated or full hex sha is looked up, so a line in the phase notes can't pass git an option or a ref
_SHA = re.compile(r"[0-9a-f]{7,40}")


def inspect_commit(*, repo_root: Path, sha: str, allowed_signers: Path) -> CommitFacts:
    """what the involvement gate needs to know about one commit the phase notes name."""
    if _SHA.fullmatch(sha) is None:
        return CommitMissing()
    resolved = _git(repo_root=repo_root, args=["rev-parse", "--verify", "--quiet", f"{sha}^{{commit}}"])
    if resolved.returncode != 0:
        return CommitMissing()
    full_sha = resolved.stdout.strip()
    # the allowed signers file is passed here, not read from git config, so a local config can't widen it
    verified = _git(
        repo_root=repo_root, args=["-c", f"gpg.ssh.allowedSignersFile={allowed_signers}", "verify-commit", full_sha]
    )
    ancestor = _git(repo_root=repo_root, args=["merge-base", "--is-ancestor", full_sha, "HEAD"])
    files = _git(repo_root=repo_root, args=["diff-tree", "--no-commit-id", "--name-only", "-r", "--root", full_sha])

    return CommitFound(
        signed_by_allowed_key=verified.returncode == 0,
        in_head_history=ancestor.returncode == 0,
        files=frozenset(files.stdout.splitlines()),
    )


def _git(*, repo_root: Path, args: list[str]) -> subprocess.CompletedProcess[str]:
    return subprocess.run(["git", *args], cwd=repo_root, capture_output=True, text=True, check=False)  # noqa: S603, S607
