# the one module that imports opentelemetry (wrap borrowed code once).
# everything else asks it for a tracer and a logger.
import logging
from dataclasses import dataclass

from opentelemetry import trace
from opentelemetry.exporter.otlp.proto.http.log_exporter import OTLPLogExporter
from opentelemetry.exporter.otlp.proto.http.trace_exporter import OTLPSpanExporter
from opentelemetry.instrumentation.logging.handler import LoggingHandler
from opentelemetry.sdk.logs import LoggerProvider
from opentelemetry.sdk.logs.export import BatchLogRecordProcessor, LogRecordExporter
from opentelemetry.sdk.resources import Resource
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import BatchSpanProcessor, SpanExporter


@dataclass(frozen=True)
class Exporters:
    spans: SpanExporter
    logs: LogRecordExporter


@dataclass(frozen=True)
class Telemetry:
    tracer: trace.Tracer
    logger: logging.Logger
    tracer_provider: TracerProvider
    logger_provider: LoggerProvider

    def shutdown(self) -> None:
        """flushes every buffered span and log line. without it a short-lived process exits before the batch is sent."""
        self.tracer_provider.shutdown()
        self.logger_provider.shutdown()


def make_otlp_exporters(otlp_endpoint: str) -> Exporters:
    return Exporters(
        spans=OTLPSpanExporter(endpoint=f"{otlp_endpoint}/v1/traces"),
        logs=OTLPLogExporter(endpoint=f"{otlp_endpoint}/v1/logs"),
    )


def start_telemetry(*, service_name: str, exporters: Exporters) -> Telemetry:
    resource = Resource.create({"service.name": service_name})

    tracer_provider = TracerProvider(resource=resource)
    tracer_provider.add_span_processor(BatchSpanProcessor(exporters.spans))

    # the logging handler stamps each record with the active span's trace id,
    # so grafana can jump from a log line to its trace.
    logger_provider = LoggerProvider(resource=resource)
    logger_provider.add_log_record_processor(BatchLogRecordProcessor(exporters.logs))
    logger = logging.getLogger(service_name)
    logger.setLevel(logging.INFO)
    logger.addHandler(LoggingHandler(logger_provider=logger_provider))

    return Telemetry(
        tracer=tracer_provider.get_tracer(service_name),
        logger=logger,
        tracer_provider=tracer_provider,
        logger_provider=logger_provider,
    )
