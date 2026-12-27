import { calm } from "./shared";

/** Everything that moves with the page. One listener each, and only numbers are written: the drawing is done by styles.css.
    - data-scroll: --p goes from 0 (comes in below) to 1 (is in its place).
    - data-tilt: --x and --y follow the mouse, from -1 to 1.
    - cards and pictures below the first screen stand up when they come in: data-in. */
export function motion() {
  if (calm()) return;
  const parts = [...document.querySelectorAll<HTMLElement>("[data-scroll]")]; let asked = false;
  const roll = () => { asked = false; for (const e of parts) { const s = e.closest("main > section")?.getBoundingClientRect(); if (s && (s.top > innerHeight + 200 || s.bottom < -200)) continue; const r = e.getBoundingClientRect(); if (r.bottom > -200 && r.top < innerHeight + 200) e.style.setProperty("--p", Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.75))).toFixed(3)); } };
  if (parts.length) { roll(); addEventListener("scroll", () => { if (!asked) { asked = true; requestAnimationFrame(roll); } }, { passive: true }); addEventListener("resize", roll); }

  // The place of the whole section is enough. Asking each card would lay out everything at once.
  const far = (e: Element) => (e.closest("main > section") ?? e).getBoundingClientRect().top > innerHeight;
  const late = [...document.querySelectorAll<HTMLElement>("main :is(.built-for > *, .tiles > *, .phases li, .journey ol > li, .needs li, .platforms .two, .ads > *, .doors > *, .way li, .shelf > *, .groups > *, .pair > *, .ruled > li, .years > li, .others > *)")].filter((e) => !e.closest(".slide") || innerWidth > 760).filter((e) => far(e) || e.getBoundingClientRect().top > innerHeight);
  const see = new IntersectionObserver((all) => { let n = 0; for (const { isIntersecting, target } of all) if (isIntersecting) { const e = target as HTMLElement; see.unobserve(e); e.style.setProperty("--wait", `${n++ * 70}ms`); e.dataset.in = "yes"; e.addEventListener("animationend", () => { delete e.dataset.in; e.style.removeProperty("--wait"); }, { once: true }); } }, { rootMargin: "0px 0px -8% 0px" });
  late.forEach((e) => { e.dataset.in = "wait"; see.observe(e); });

  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  // Cards lean towards the mouse.
  document.querySelectorAll<HTMLElement>("main :is(.built-for > *, .tile, .site, .doors a, .needs li)").forEach((e) => { e.dataset.tilt = "card"; });
  let now: HTMLElement | null = null;
  const rest = () => { now?.style.removeProperty("--x"); now?.style.removeProperty("--y"); now = null; };
  addEventListener("pointermove", (e) => {
    const card = (e.target as Element).closest?.<HTMLElement>("[data-tilt]") ?? null; if (card !== now) { rest(); now = card; } if (!card) return;
    const r = card.getBoundingClientRect(); card.style.setProperty("--x", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(2)); card.style.setProperty("--y", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(2));
  }, { passive: true });
  document.addEventListener("pointerleave", rest);
}
