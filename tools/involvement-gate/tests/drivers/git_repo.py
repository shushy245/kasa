import subprocess
from enum import StrEnum
from pathlib import Path


class Signer(StrEnum):
    ALLOWED = "allowed"
    OTHER = "other"
    NONE = "none"


def _run(*, args: list[str], cwd: Path) -> str:
    return subprocess.run(args, cwd=cwd, capture_output=True, text=True, check=True).stdout.strip()  # noqa: S603


class GitRepo:
    """a throwaway git repo with two ssh keys: one in the allowed signers file (shalev's), one not (an impostor's)."""

    def __init__(self, root: Path) -> None:
        self.root = root / "repo"
        self.root.mkdir()
        keys = root / "keys"
        keys.mkdir()
        self._allowed_key = self._make_key(keys / "allowed")
        self._other_key = self._make_key(keys / "other")
        self.allowed_signers = root / "allowed_signers"
        public_key = self._allowed_key.with_suffix(".pub").read_text().strip()
        self.allowed_signers.write_text(f"shalev {public_key}\n")
        self._git("init", "-q", "-b", "main")
        self._git("config", "user.name", "test")
        self._git("config", "user.email", "test@example.invalid")
        self._git("config", "gpg.format", "ssh")
        self.commit(path="README.md", signer=Signer.NONE)

    def commit(self, *, path: str, signer: Signer) -> str:
        """returns the full sha."""
        file = self.root / path
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_text(f"{file.read_text() if file.exists() else ''}change\n")
        self._git("add", path)
        self._git(*self._sign_args(signer), "commit", "-q", "-m", f"change {path}")

        return self._git("rev-parse", "HEAD")

    def amend_unsigned(self) -> str:
        self._git("commit", "-q", "--amend", "--no-gpg-sign", "-m", "amended")

        return self._git("rev-parse", "HEAD")

    def _sign_args(self, signer: Signer) -> list[str]:
        key_map = {Signer.ALLOWED: self._allowed_key, Signer.OTHER: self._other_key}
        key = key_map.get(signer)
        if key is None:
            return ["-c", "commit.gpgsign=false"]

        return ["-c", "commit.gpgsign=true", "-c", f"user.signingkey={key}"]

    def _git(self, *args: str) -> str:
        return _run(args=["git", *args], cwd=self.root)

    @staticmethod
    def _make_key(path: Path) -> Path:
        _run(args=["ssh-keygen", "-q", "-t", "ed25519", "-N", "", "-C", path.name, "-f", str(path)], cwd=path.parent)

        return path
