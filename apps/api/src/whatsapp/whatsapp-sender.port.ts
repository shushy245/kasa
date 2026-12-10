// sends one whatsapp text. the only adapter today is the fake; 1.2a adds the real one behind this same shape.
export type WhatsappSender = { send: (text: string) => Promise<void> };

export const WHATSAPP_SENDER = Symbol('WhatsappSender');
