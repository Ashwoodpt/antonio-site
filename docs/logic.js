// Pure, side-effect-free logic for the AS MEDIA site.
// Kept separate from script.js (DOM wiring) so it can be unit-tested directly.

const WHATSAPP_NUMBER = "244928382583";
const WHATSAPP_FALLBACK =
  "Olá AS MEDIA! Gostava de saber mais sobre os vossos serviços.";

// Compose the WhatsApp message from the contact-form fields.
// Empty / whitespace-only fields are ignored; if nothing is provided,
// a friendly fallback message is used.
export function buildWhatsAppText({ nome = "", biz = "", msg = "" } = {}) {
  const n = nome.trim();
  const b = biz.trim();
  const m = msg.trim();
  if (!n && !b && !m) return WHATSAPP_FALLBACK;
  let text = "Olá AS MEDIA!";
  if (n) text += " Sou " + n + ".";
  if (b) text += " Tenho um(a) " + b + ".";
  if (m) text += " " + m;
  return text;
}

// Label for the hero-video sound toggle, reflecting the *action* the user
// can take: muted -> offer to turn sound on, and vice versa.
export function soundLabel(muted) {
  return muted ? "ATIVAR SOM" : "DESATIVAR SOM";
}

// Build the full wa.me deep link with the message URL-encoded.
export function buildWhatsAppUrl(fields) {
  return (
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(buildWhatsAppText(fields))
  );
}
