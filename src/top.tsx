import { useEffect, useRef } from "react";
import { CONTACT } from "./content";
import { Icon } from "./icons";
import { t, to, type W } from "./lang";
import { demoLink } from "./names";
import { fromText, startOf } from "./price";
import { art, calm, Mark, tel, useSeen, WhatsApp } from "./shared";
import { Proof } from "./proof";
import type { Stage } from "./studio";

/** The picture of a product. On a computer the same scene then comes alive in its place: it follows the mouse and can be turned. A phone, a slow computer and somebody who wants less motion keep the picture. */
export function Show({ name }: { name: string }) {
  const box = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), stage = useRef<Stage>(null), seen = useSeen(box), now = useRef(seen);
  useEffect(() => { now.current = seen; stage.current?.play(seen); }, [seen]);
  useEffect(() => {
    const room = box.current!, saves = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (calm() || saves || !matchMedia("(min-width: 1000px) and (hover: hover) and (pointer: fine)").matches) return;
    let gone = false; const off = new AbortController(), { signal } = off, end = () => { gone = true; off.abort(); room.classList.remove("ready"); stage.current?.stop(); stage.current = null; };
    const start = () => void import("./studio").then((m) => (gone ? null : m.mount(canvas.current!, name, false, end))).then((s) => {
      if (!s) return; if (gone) return s.stop();
      stage.current = s; s.play(now.current); room.classList.add("ready"); let from: number | null = null;
      room.closest("section")!.addEventListener("pointermove", (e) => { s.point((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1); if (from !== null) s.turn((e.clientX - from) / 420); }, { signal });
      room.addEventListener("pointerdown", (e) => { from = e.clientX; room.setPointerCapture(e.pointerId); }, { signal });
      for (const x of ["pointerup", "pointercancel"] as const) room.addEventListener(x, () => { from = null; s.turn(0); }, { signal });
      addEventListener("resize", s.size, { signal });
    }).catch(end);
    // After the page itself, so that it does not wait for this.
    const wait = window.setTimeout(() => ("requestIdleCallback" in window ? requestIdleCallback(start, { timeout: 3000 }) : start()), 600);
    return () => { clearTimeout(wait); end(); };
  }, [name]);
  return <div className="show" ref={box}><img {...art(name)} sizes="(max-width: 999px) 96vw, 760px" alt="" fetchPriority="high" draggable={false} /><canvas ref={canvas} aria-hidden /></div>;
}

/** The opening of a page: what it is, the demo, WhatsApp and the picture. */
export function Top({ at, kind, icon, title, text, picture, demo, also }: { at: string; kind?: W; icon?: string; title: W; text: W; picture: string; demo?: string; also?: [user: string, name: W] }) {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="words">
          <h1>{kind && <span className="kind"><Icon name={icon!} size={22} />{t(kind)}</span>}<Mark text={title} /></h1><p>{t(text)}</p>
          {demo && <p className="from"><b>{t(fromText(startOf(demo)))}</b><a href={to("pricing")}>{t("See all prices", "সব দাম দেখুন")}</a></p>}
          <div className="row">
            {demo ? <a className="btn big gold" href={demoLink(demo)} target="_blank" rel="noreferrer"><Icon name="play" size={18} weight="bold" />{t("Open the free demo", "ফ্রি ডেমো দেখুন")}</a> : <a className="btn big gold" href={to(at ? "contact?need=" + at : "demo")}><Icon name={at ? "chat" : "play"} size={18} weight="bold" />{at ? t("Talk to us", "কথা বলুন") : t("Open the free demo", "ফ্রি ডেমো দেখুন")}</a>}
            <WhatsApp at={at} big />
          </div>
          <Proof />
          <small>{(demo || !at) && <span>{t("No account needed.", "কোনো অ্যাকাউন্ট লাগে না।")}</span>}{also && <span><a href={demoLink(also[0])} target="_blank" rel="noreferrer">{t(`Open it as: ${also[1][0]}`, `${also[1][1]} হয়ে দেখুন`)}</a></span>}<span>{t("Or call", "অথবা ফোন করুন")} <a href={tel(CONTACT.phones[0]!)}>{CONTACT.phones[0]}</a></span><span>{t(CONTACT.who[1]!)} <a href={tel(CONTACT.phones[1]!)}>{CONTACT.phones[1]}</a></span></small>
        </div>
        <Show name={picture} />
      </div>
    </section>
  );
}
