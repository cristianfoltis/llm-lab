// Texts for experiment 01-tokens. The English and Romanian paragraphs say the same thing.

export interface TokenSample {
  name: string;
  kind: "prose" | "data"; // tokens per word only makes sense for prose
  text: string;
}

const english =
  "Regular maintenance keeps a car safe and reliable. Change the engine oil and the oil filter every 15,000 " +
  "kilometres or once a year, whichever comes first. Check the tyre pressure every month and before long trips. " +
  "Replace the brake pads when they are thinner than three millimetres. Keep every invoice: a complete service " +
  "history helps you sell the car at a better price.";

const romanian =
  "Întreținerea regulată păstrează mașina sigură și fiabilă. Schimbă uleiul de motor și filtrul de ulei la fiecare " +
  "15.000 de kilometri sau o dată pe an, oricare survine primul. Verifică presiunea în anvelope în fiecare lună și " +
  "înainte de drumurile lungi. Înlocuiește plăcuțele de frână când sunt mai subțiri de trei milimetri. Păstrează " +
  "toate facturile: un istoric complet de service te ajută să vinzi mașina la un preț mai bun.";

const invoice = {
  invoiceNumber: "SRV-2026-0142",
  date: "2026-11-28",
  garage: "AutoService Cluj",
  vehicle: { make: "Skoda", model: "Octavia", year: 2019, mileageKm: 98450 },
  items: [
    { description: "Engine oil 5W-30, 4.5 L", quantity: 1, unitPrice: 210.0 },
    { description: "Oil filter", quantity: 1, unitPrice: 45.5 },
    { description: "Labour", quantity: 1.5, unitPrice: 120.0 },
  ],
  currency: "RON",
  total: 435.5,
};

const code = `export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

export function invoiceTotal(items: InvoiceItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
}`;

// "ă, â, î, ș, ț" -> "a, a, i, s, t": split letters from their accents (NFD), then drop the accents.
function removeDiacritics(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "");
}

export const TOKEN_SAMPLES: TokenSample[] = [
  { name: "English paragraph", kind: "prose", text: english },
  { name: "Romanian paragraph", kind: "prose", text: romanian },
  { name: "Romanian, no diacritics", kind: "prose", text: removeDiacritics(romanian) },
  { name: "JSON invoice (pretty)", kind: "data", text: JSON.stringify(invoice, null, 2) },
  { name: "JSON invoice (minified)", kind: "data", text: JSON.stringify(invoice) },
  { name: "TypeScript code", kind: "data", text: code },
];
