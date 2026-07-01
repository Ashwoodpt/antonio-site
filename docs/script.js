// DOM wiring for the AS MEDIA site. All decision logic lives in logic.js
// (pure, unit-tested); this file only reads the DOM and attaches behavior.
import { buildWhatsAppUrl, soundLabel } from "./logic.js";

function init() {
  // --- Autoplay muted background videos --------------------------------
  document.querySelectorAll("video").forEach((v) => {
    v.muted = true;
    v.setAttribute("muted", "");
    const p = v.play();
    if (p && p.catch) p.catch(() => {});
  });

  // --- Scroll-reveal: fade elements in as they enter the viewport ------
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.style.opacity = "1";
          e.target.style.transform = "none";
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // --- Service rows: highlight the one nearest the reading focus -------
  const rows = Array.from(document.querySelectorAll(".svc-row")).map((row) => ({
    row,
    n: row.querySelector(".svc-n"),
    t: row.querySelector(".svc-t"),
    d: row.querySelector(".svc-d"),
    a: row.querySelector(".svc-ar"),
  }));
  const setRow = (r, on) => {
    r.row.style.background = on
      ? "linear-gradient(95deg,#f6d877,#bd7f1a)"
      : "transparent";
    r.row.style.paddingLeft = on
      ? "clamp(28px,3.4vw,50px)"
      : "clamp(16px,2vw,26px)";
    if (r.n) r.n.style.color = on ? "rgba(18,12,2,.38)" : "rgba(255,255,255,.13)";
    if (r.t) r.t.style.color = on ? "#120c02" : "#fff";
    if (r.d) r.d.style.color = on ? "rgba(18,12,2,.72)" : "rgba(255,255,255,.55)";
    if (r.a) {
      r.a.style.opacity = on ? "1" : "0";
      r.a.style.transform = on ? "none" : "translateX(-14px)";
    }
  };
  let activeIdx = -1;
  const updateActive = () => {
    const focus = window.innerHeight * 0.42;
    let best = -1,
      bestDist = Infinity;
    rows.forEach((r, i) => {
      const rect = r.row.getBoundingClientRect();
      const c = rect.top + rect.height / 2;
      if (c > 0 && c < window.innerHeight) {
        const dist = Math.abs(c - focus);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      }
    });
    if (best !== activeIdx) {
      rows.forEach((r, i) => setRow(r, i === best));
      activeIdx = best;
    }
  };
  let ticking = false;
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        updateActive();
        ticking = false;
      });
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  updateActive();

  // --- Hero-video sound toggle ----------------------------------------
  let muted = true;
  const toggleMute = () => {
    const v = document.getElementById("heroVideo");
    muted = !muted;
    document
      .querySelectorAll("[data-sound-label]")
      .forEach((el) => (el.textContent = soundLabel(muted)));
    if (v) {
      v.muted = muted;
      if (!muted) {
        const p = v.play();
        if (p && p.catch) p.catch(() => {});
      }
    }
  };

  // --- Contact form -> WhatsApp ----------------------------------------
  const sendWhats = () => {
    const val = (id) => (document.getElementById(id) || {}).value || "";
    const url = buildWhatsAppUrl({
      nome: val("cName"),
      biz: val("cBiz"),
      msg: val("cMsg"),
    });
    window.open(url, "_blank");
  };

  const actions = { toggleMute, sendWhats };
  document.querySelectorAll("[data-action]").forEach((el) => {
    const fn = actions[el.dataset.action];
    if (fn) el.addEventListener("click", fn);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
