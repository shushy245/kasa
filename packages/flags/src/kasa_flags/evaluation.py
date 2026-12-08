import logging

from kasa_flags.flag_keys import FLAG_SPECS, FlagKey
from kasa_flags.snapshot import FlagSnapshot

logger = logging.getLogger(__name__)


def get_values(snapshot: FlagSnapshot) -> dict[str, bool]:
    return {
        flag.key: snapshot.overrides.get(flag.key, flag.default_value) for flag in snapshot.flags if not flag.deleted
    }


def is_open(*, snapshot: FlagSnapshot, key: FlagKey) -> bool:
    values = get_values(snapshot)
    if key not in values:
        logger.info("is_open: no stored row, using registry default - key=%s", key)
        return FLAG_SPECS[key].default_value

    logger.info("is_open: stored flag found - key=%s, value=%s", key, values[key])
    return values[key]
