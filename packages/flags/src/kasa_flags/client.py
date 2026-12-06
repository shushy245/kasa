# reads the flags for one request (anchor's RepoFeatureFlagClient). never raises: a store failure is logged loudly and
# yields an empty snapshot, so every flag falls back to its registry default (adr 0005, point 2).
import logging

from kasa_flags.overrides import ValueOverrides
from kasa_flags.repository_port import FeatureFlagRepository
from kasa_flags.snapshot import FlagSnapshot


class FeatureFlagClient:
    def __init__(self, *, repository: FeatureFlagRepository, logger: logging.Logger) -> None:
        self._repository = repository
        self._logger = logger

    def get_all(self, overrides: ValueOverrides) -> FlagSnapshot:
        try:
            flags = self._repository.find_all()
        except Exception:
            self._logger.exception("FeatureFlagClient.get_all: store unreachable, every flag uses its registry default")
            return FlagSnapshot(flags=(), overrides=overrides)

        return FlagSnapshot(flags=flags, overrides=overrides)
