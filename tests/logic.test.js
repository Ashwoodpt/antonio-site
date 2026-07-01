import { describe, it, expect } from "vitest";
import { buildWhatsAppText, buildWhatsAppUrl, soundLabel } from "../docs/logic.js";

// Spec ported from the original sendWhats(): the WhatsApp CTA is the site's
// primary conversion path, so its message composition is the critical behavior.
describe("buildWhatsAppText", () => {
  it("uses the fallback message when the form is empty", () => {
    expect(buildWhatsAppText({ nome: "", biz: "", msg: "" })).toBe(
      "Olá AS MEDIA! Gostava de saber mais sobre os vossos serviços."
    );
  });

  it("treats whitespace-only fields as empty (fallback)", () => {
    expect(buildWhatsAppText({ nome: "   ", biz: "\t", msg: " " })).toBe(
      "Olá AS MEDIA! Gostava de saber mais sobre os vossos serviços."
    );
  });

  it("composes name, business and message in order", () => {
    expect(
      buildWhatsAppText({ nome: "Ana", biz: "restaurante", msg: "Quero fotos." })
    ).toBe("Olá AS MEDIA! Sou Ana. Tenho um(a) restaurante. Quero fotos.");
  });

  it("includes only the fields that are provided", () => {
    expect(buildWhatsAppText({ nome: "Ana", biz: "", msg: "" })).toBe(
      "Olá AS MEDIA! Sou Ana."
    );
    expect(buildWhatsAppText({ nome: "", biz: "loja", msg: "" })).toBe(
      "Olá AS MEDIA! Tenho um(a) loja."
    );
    expect(buildWhatsAppText({ nome: "", biz: "", msg: "Olá!" })).toBe(
      "Olá AS MEDIA! Olá!"
    );
  });

  it("trims surrounding whitespace on provided fields", () => {
    expect(buildWhatsAppText({ nome: "  Ana  ", biz: "", msg: "" })).toBe(
      "Olá AS MEDIA! Sou Ana."
    );
  });

  it("tolerates missing keys entirely", () => {
    expect(buildWhatsAppText({})).toBe(
      "Olá AS MEDIA! Gostava de saber mais sobre os vossos serviços."
    );
  });
});

describe("buildWhatsAppUrl", () => {
  it("targets the AS MEDIA number and URL-encodes the message", () => {
    const url = buildWhatsAppUrl({ nome: "Ana & Zé", biz: "", msg: "" });
    expect(url).toBe(
      "https://wa.me/244928382583?text=" +
        encodeURIComponent("Olá AS MEDIA! Sou Ana & Zé.")
    );
    // the ampersand and accents must be percent-encoded, not raw
    expect(url).toContain("Ana%20%26%20Z%C3%A9");
  });
});

describe("soundLabel", () => {
  it("invites turning sound ON while muted", () => {
    expect(soundLabel(true)).toBe("ATIVAR SOM");
  });

  it("invites turning sound OFF while unmuted", () => {
    expect(soundLabel(false)).toBe("DESATIVAR SOM");
  });
});
