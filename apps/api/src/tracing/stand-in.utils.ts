// every stand-in on the walking skeleton tags its span with the phase that replaces it, so a trace in grafana
// says which hops are real and which are placeholders.
export const replacedByAttribute = 'kasa.stand_in.replaced_by';

export enum ReplacedBy {
    Outbox = '0.5',
    PythonWorker = '0.6',
    WhatsappAdapter = '1.2a',
}
