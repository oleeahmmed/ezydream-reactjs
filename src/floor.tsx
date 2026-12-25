import { useEffect, useRef, useState } from "react";
import { calm, useSeen } from "./shared";
import type { Scene } from "./scene";

/** The 3D floor of the opening. It turns with the mouse and opens up while somebody scrolls. */
export function Floor() {
  const ref = useRef<HTMLCanvasElement>(null), scene = useRef<Scene | null>(null), [ready, set] = useState(false), seen = useSeen(ref);
  useEffect(() => {
    let gone = false; const canvas = ref.current!; const save = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData; if (save) return;
    const size = () => scene.current?.size(), point = (e: globalThis.PointerEvent) => e.pointerType === "mouse" && scene.current?.point((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
    // The words come first. The scene is fetched when the browser has nothing else to do; until then there is a picture of it.
    const begin = () => import("./scene").then((m) => m.build(canvas, calm())).then((s) => { if (gone) return s.stop(); scene.current = s; set(true); }).catch(() => {});
    const later = () => ("requestIdleCallback" in window ? requestIdleCallback(begin, { timeout: 1500 }) : setTimeout(begin, 400));
    if (document.readyState === "complete") later(); else addEventListener("load", later, { once: true });
    const roll = () => scene.current?.scroll(Math.min(1, scrollY / innerHeight));
    addEventListener("scroll", roll, { passive: true }); const o = new ResizeObserver(size); o.observe(canvas); addEventListener("pointermove", point, { passive: true });
    return () => { gone = true; o.disconnect(); removeEventListener("pointermove", point); removeEventListener("scroll", roll); scene.current?.stop(); scene.current = null; };
  }, []);
  useEffect(() => { const go = () => scene.current?.play(seen && !document.hidden); go(); document.addEventListener("visibilitychange", go); return () => document.removeEventListener("visibilitychange", go); }, [seen, ready]);
  return (
    <div className={ready ? "floor ready" : "floor"}>
      <picture><source media="(max-width: 719px)" srcSet="/floor-m.webp" /><source media="(max-width: 1099px)" srcSet="/floor-t.webp" /><img src="/floor.webp" alt="" /></picture>
      <canvas ref={ref} role="img" aria-label="A call goes to the AI voice agent, becomes a sales order, takes goods from the stock and shows on the owner's dashboard and phone" />
    </div>
  );
}
