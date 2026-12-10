// sends one whatsapp text. the only adapter today is the fake; 1.2a adds the real one behind this same shape.
export type WhatsappSender = { send: (text: string) => Promise<void> };

export const WHATSAPP_SENDER = Symbol('WhatsappSender');

// whatsapp's own limit on a text message's length, in characters.
export const whatsappTextLimit = 4096;
