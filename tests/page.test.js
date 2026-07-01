import { describe, it, expect, beforeAll } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { JSDOM } from "jsdom";

// Guardrails on the extracted page. These assert the *content changes* we
// committed to; they intentionally do not cover visual/scroll behavior.
let doc;
beforeAll(() => {
  const html = readFileSync(resolve(process.cwd(), "docs/index.html"), "utf8");
  // parse only — do not run the page's scripts
  doc = new JSDOM(html).window.document;
});

describe("carousel removal", () => {
  it("has no Portfólio section", () => {
    expect(doc.getElementById("portfolio")).toBeNull();
    expect(doc.body.innerHTML).not.toContain("pfTrack");
    expect(doc.body.innerHTML).not.toContain("ADICIONAR");
  });

  it("has no PORTFÓLIO nav link and no 'Ver portfólio' CTA", () => {
    const hrefs = [...doc.querySelectorAll('a[href="#portfolio"]')];
    expect(hrefs).toHaveLength(0);
    expect(doc.body.textContent).not.toContain("Ver portfólio");
    expect(doc.body.textContent).not.toContain("PORTFÓLIO");
  });
});

describe("founder identity", () => {
  it("names the founder António Silva, not Salazar", () => {
    expect(doc.body.textContent).toContain("António Silva");
    expect(doc.body.innerHTML).not.toContain("Salazar");
  });

  it("uses the @as_media_studio handle everywhere", () => {
    expect(doc.body.innerHTML).not.toContain("antonio_de_salazar");
    expect(doc.body.innerHTML).toContain("@as_media_studio");
  });
});

describe("portrait", () => {
  it("shows profile.png in the portrait slot (no placeholder text)", () => {
    const img = doc.querySelector('img[src="assets/profile.png"]');
    expect(img).not.toBeNull();
    expect(img.getAttribute("alt")).toBeTruthy();
    expect(doc.body.textContent).not.toContain("retrato · António");
  });
});

describe("clean extraction", () => {
  it("carries no bundler runtime, mustache, or sc-if leftovers", () => {
    const html = doc.documentElement.outerHTML;
    expect(html).not.toContain("__bundler");
    expect(html).not.toContain("x-dc");
    expect(html).not.toMatch(/\{\{/);
    expect(html).not.toContain("sc-if");
    // no unresolved asset UUIDs
    expect(html).not.toMatch(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/);
  });

  it("references the local stylesheet, module script, and hero video", () => {
    expect(doc.querySelector('link[href="style.css"]')).not.toBeNull();
    expect(
      doc.querySelector('script[type="module"][src="script.js"]')
    ).not.toBeNull();
    expect(
      doc.querySelector('video#heroVideo[src="assets/hero.mp4"]')
    ).not.toBeNull();
  });
});
