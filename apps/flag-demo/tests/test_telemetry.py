from flag_demo.telemetry import Exporters, start_telemetry
from opentelemetry.sdk.logs.export import InMemoryLogRecordExporter
from opentelemetry.sdk.trace.export.in_memory_span_exporter import InMemorySpanExporter


def test_a_log_line_inside_a_span_carries_that_spans_trace_id() -> None:
    spans = InMemorySpanExporter()
    logs = InMemoryLogRecordExporter()
    telemetry = start_telemetry(service_name="telemetry-test", exporters=Exporters(spans=spans, logs=logs))

    with telemetry.tracer.start_as_current_span("a span"):
        telemetry.logger.info("inside the span")
    telemetry.shutdown()

    [span] = spans.get_finished_spans()
    [log] = logs.get_finished_logs()
    assert span.context is not None
    assert log.log_record.trace_id == span.context.trace_id
