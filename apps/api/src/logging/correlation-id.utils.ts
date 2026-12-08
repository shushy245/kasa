export const correlationIdHeader = 'x-correlation-id';

// letters, digits, dash and underscore only: a caller's id lands in every log line, so it must not be able to forge one.
const correlationIdPattern = /^[A-Za-z0-9_-]{1,100}$/;

const isWellFormed = (header: string | string[] | undefined): header is string =>
    typeof header === 'string' && correlationIdPattern.test(header);

// a caller (the web app, another service) may pass its own id so one trail spans services; otherwise we start one.
export const pickCorrelationId = ({
    header,
    generate,
}: {
    header: string | string[] | undefined;
    generate: () => string;
}): string => (isWellFormed(header) ? header : generate());
