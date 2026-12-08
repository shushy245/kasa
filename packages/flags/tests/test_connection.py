import pytest
from kasa_flags.connection import MissingDatabaseConfigError, kasa_conninfo
from psycopg.conninfo import conninfo_to_dict


def test_a_password_with_url_special_characters_reaches_postgres_intact() -> None:
    url_special_characters = "p@ss/w%rd q'"

    conninfo = kasa_conninfo({"POSTGRES_PASSWORD": url_special_characters})

    assert conninfo_to_dict(conninfo)["password"] == url_special_characters


def test_host_and_port_default_to_the_local_compose_stack() -> None:
    parts = conninfo_to_dict(kasa_conninfo({"POSTGRES_PASSWORD": "secret"}))

    assert (parts["host"], parts["port"], parts["user"], parts["dbname"]) == ("127.0.0.1", "5433", "kasa", "kasa")


def test_host_and_port_come_from_the_environment_when_set() -> None:
    environ = {"POSTGRES_PASSWORD": "secret", "POSTGRES_HOST": "db", "POSTGRES_PORT": "5432"}

    parts = conninfo_to_dict(kasa_conninfo(environ))

    assert (parts["host"], parts["port"]) == ("db", "5432")


def test_a_missing_password_is_refused() -> None:
    with pytest.raises(MissingDatabaseConfigError, match="POSTGRES_PASSWORD"):
        kasa_conninfo({})
