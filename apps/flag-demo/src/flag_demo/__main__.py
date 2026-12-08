# composition root: reads config, builds telemetry and the flag client, runs once, flushes.
# run from the repo root: uv run --env-file .env python -m flag_demo
import logging
import os
import sys

import psycopg
from kasa_flags.client import FeatureFlagClient
from kasa_flags.connection import kasa_conninfo
from kasa_flags.overrides import NO_OVERRIDES
from kasa_flags.pg_repository import PgFeatureFlagRepository

from flag_demo.greeting import choose_greeting
from flag_demo.telemetry import make_otlp_exporters, start_telemetry

_SERVICE_NAME = "flag-demo"


def main() -> None:
    otlp_endpoint = os.environ.get("OTEL_EXPORTER_OTLP_ENDPOINT", "http://127.0.0.1:4318")
    telemetry = start_telemetry(service_name=_SERVICE_NAME, exporters=make_otlp_exporters(otlp_endpoint))
    conninfo = kasa_conninfo(os.environ)
    repository = PgFeatureFlagRepository(connect=lambda: psycopg.connect(conninfo, autocommit=True, connect_timeout=3))
    with telemetry.tracer.start_as_current_span("flag_demo.run") as span:
        trace_id = format(span.get_span_context().trace_id, "032x")
        telemetry.logger.info("flag_demo.run: started")
        client = FeatureFlagClient(repository=repository, logger=telemetry.logger)
        greeting = choose_greeting(client.get_all(NO_OVERRIDES))
        telemetry.logger.info("flag_demo.run: greeting chosen - greeting=%s", greeting)
        span.set_attribute("kasa.greeting", greeting)
    telemetry.shutdown()
    # the trace id is how a person finds this run in grafana.
    sys.stdout.write(f"{greeting}\ntrace {trace_id}\n")


if __name__ == "__main__":
    logging.basicConfig(level=logging.WARNING)
    main()
