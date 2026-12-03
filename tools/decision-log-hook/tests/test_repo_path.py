from pathlib import Path

from decision_log_hook.repo_path import to_repo_relative


def test_an_absolute_path_inside_the_repo_becomes_repo_relative(tmp_path: Path) -> None:
    file = tmp_path / "apps" / "api" / "main.ts"

    assert to_repo_relative(path=str(file), repo_root=tmp_path) == "apps/api/main.ts"


def test_a_path_through_a_symlinked_folder_matches_the_real_repo_root(tmp_path: Path) -> None:
    real_root = tmp_path / "real"
    (real_root / "apps").mkdir(parents=True)
    link = tmp_path / "link"
    link.symlink_to(real_root)

    assert to_repo_relative(path=str(link / "apps" / "new.ts"), repo_root=real_root) == "apps/new.ts"


def test_a_path_outside_the_repo_has_no_repo_relative_form(tmp_path: Path) -> None:
    repo_root = tmp_path / "repo"
    repo_root.mkdir()

    assert to_repo_relative(path=str(tmp_path / "elsewhere.ts"), repo_root=repo_root) is None


def test_a_path_spelled_in_another_case_still_matches_the_repo_root(tmp_path: Path) -> None:
    # macOS file systems ignore case: /Users/x/Repo/apps is the same folder as /users/x/repo/apps
    repo_root = tmp_path / "Repo"
    repo_root.mkdir()
    file = Path(str(repo_root).upper()) / "apps" / "main.ts"

    assert to_repo_relative(path=str(file), repo_root=repo_root) == "apps/main.ts"
