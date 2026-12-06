# composition root: reads config, builds telemetry, runs once, flushes.
import os
import sys

from flag_demo.telemetry import make_otlp_exporters, start_telemetry

_SERVICE_NAME = "flag-demo"


def main() -> None:
    otlp_endpoint = os.environ.get("OTEL_EXPORTER_OTLP_ENDPOINT", "http://127.0.0.1:4318")
    telemetry = start_telemetry(service_name=_SERVICE_NAME, exporters=make_otlp_exporters(otlp_endpoint))
    with telemetry.tracer.start_as_current_span("flag_demo.run") as span:
        trace_id = format(span.get_span_context().trace_id, "032x")
        telemetry.logger.info("flag_demo.run: started")
        span.set_attribute("kasa.demo", value=True)
    telemetry.shutdown()
    # the trace id on stdout is how a person (or the smoke check) finds this run in grafana.
    sys.stdout.write(f"{trace_id}\n")


if __name__ == "__main__":
    main()
