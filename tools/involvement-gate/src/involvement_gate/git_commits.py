import re
import subprocess
from pathlib import Path

from involvement_gate.commit_facts import CommitFacts, CommitFound, CommitMissing

# only an abbreviated or full hex sha is looked up, so a line in the phase notes can't pass git an option or a ref
_SHA = re.compile(r"[0-9a-f]{7,40}")
# git picks the verifier from the signature's own format, so an openpgp or x509 signature would be checked against
# a local keyring claude could fill. only an ssh signature can come from a key in the allowed signers file.
_SSH_SIGNATURE = "-----BEGIN SSH SIGNATURE-----"


def _ssh_only_verification(allowed_signers: Path) -> list[str]:
    """git config pinned on the command line, so a local .git/config can't widen the signers or fake the verifier."""
    return [
        *("-c", f"gpg.ssh.allowedSignersFile={allowed_signers}"),
        *("-c", "gpg.ssh.program=ssh-keygen"),
        *("-c", "gpg.program=false"),
        *("-c", "gpg.x509.program=false"),
    ]


def inspect_commit(*, repo_root: Path, sha: str, allowed_signers: Path) -> CommitFacts:
    """what the involvement gate needs to know about one commit the phase notes name."""
    if _SHA.fullmatch(sha) is None:
        return CommitMissing()
    resolved = _git(repo_root=repo_root, args=["rev-parse", "--verify", "--quiet", f"{sha}^{{commit}}"])
    if resolved.returncode != 0:
        return CommitMissing()
    full_sha = resolved.stdout.strip()
    verified = _git(repo_root=repo_root, args=[*_ssh_only_verification(allowed_signers), "verify-commit", full_sha])
    raw_commit = _git(repo_root=repo_root, args=["cat-file", "commit", full_sha])
    ancestor = _git(repo_root=repo_root, args=["merge-base", "--is-ancestor", full_sha, "HEAD"])
    files = _git(repo_root=repo_root, args=["diff-tree", "--no-commit-id", "--name-only", "-r", "--root", full_sha])

    return CommitFound(
        signed_by_allowed_key=verified.returncode == 0 and _SSH_SIGNATURE in raw_commit.stdout,
        in_head_history=ancestor.returncode == 0,
        files=frozenset(files.stdout.splitlines()),
    )


def _git(*, repo_root: Path, args: list[str]) -> subprocess.CompletedProcess[str]:
    return subprocess.run(["git", *args], cwd=repo_root, capture_output=True, text=True, check=False)  # noqa: S603, S607
