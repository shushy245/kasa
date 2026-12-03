from collections.abc import Mapping, Sequence

from decision_log_hook.blockers import Blocker
from decision_log_hook.registry import Crossroads


def find_blockers(
    *, paths: Sequence[str], registry: Sequence[Crossroads], adr_statuses: Mapping[int, str]
) -> Sequence[Blocker]:
    raise NotImplementedError
