import { useEffect, useRef, useState } from "react";
import { CONTACT } from "./content";
import { Icon } from "./icons";
import { t, to, type W } from "./lang";
import { demoLink } from "./names";
import { fromText, startOf } from "./price";
import { art, calm, Mark, tel, useSeen, WhatsApp } from "./shared";
import { Proof } from "./proof";
import type { Stage } from "./studio";

/** The picture of a product. On a computer the same scene is live: it turns a little with the mouse and things float. */
export function Show({ name, live }: { name: string; live?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null), stage = useRef<Stage | null>(null), [ready, set] = useState(false), seen = useSeen(ref);
  useEffect(() => {
    const save = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!live || save || calm() || !matchMedia("(min-width: 1000px) and (hover: hover) and (pointer: fine)").matches) return;
    let gone = false; const canvas = ref.current!, point = (e: PointerEvent) => stage.current?.point((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
    // The words and the picture come first. The scene is fetched when the browser has nothing else to do.
    const begin = () => import("./studio").then((m) => m.mount(canvas, name)).then((s) => { if (gone) return s.stop(); stage.current = s; set(true); }).catch(() => {});
    const later = () => ("requestIdleCallback" in window ? requestIdleCallback(begin, { timeout: 2000 }) : setTimeout(begin, 500));
    if (document.readyState === "complete") later(); else addEventListener("load", later, { once: true });
    const o = new ResizeObserver(() => stage.current?.size()); o.observe(canvas); addEventListener("pointermove", point, { passive: true });
    return () => { gone = true; o.disconnect(); removeEventListener("pointermove", point); stage.current?.stop(); stage.current = null; };
  }, [live, name]);
  useEffect(() => { const go = () => stage.current?.play(seen && !document.hidden); go(); document.addEventListener("visibilitychange", go); return () => document.removeEventListener("visibilitychange", go); }, [seen, ready]);
  return <div className={ready ? "show ready" : "show"}><picture>{live && <source media="(max-width: 760px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" />}<img {...art(name)} sizes="(max-width: 999px) 96vw, 760px" alt="" fetchPriority="high" /></picture><canvas ref={ref} aria-hidden /></div>;
}

/** The blue opening of a page: what it is, the demo, WhatsApp and the picture. */
export function Top({ at, kind, icon, title, text, picture, demo, live, also }: { at: string; kind?: W; icon?: string; title: W; text: W; picture: string; demo?: string; live?: boolean; also?: [user: string, name: W] }) {
  return (
    <section className={at ? "hero" : "hero first"}>
      <div className="wrap">
        <div className="words">
          {!at && <a className="alert" href="#before"><i>{t("Stop", "থামুন")}</i>{t("Buying software from an ad? Read this first", "অ্যাড দেখে সফটওয়্যার কিনছেন? আগে পড়ুন")}<Icon name="down" size={15} weight="bold" /></a>}
          {kind && <p className="kind"><Icon name={icon!} size={22} />{t(kind)}</p>}
          <h1><Mark text={title} /></h1><p>{t(text)}</p>
          {demo && <p className="from"><b>{t(fromText(startOf(demo)))}</b><a href={to("pricing")}>{t("See all prices", "সব দাম দেখুন")}</a></p>}
          <div className="row">
            {demo ? <a className="btn big gold" href={demoLink(demo)} target="_blank" rel="noreferrer"><Icon name="play" size={18} weight="bold" />{t("Open the free demo", "ফ্রি ডেমো দেখুন")}</a> : <a className="btn big gold" href={to(at ? "contact?need=" + at : "demo")}><Icon name={at ? "chat" : "play"} size={18} weight="bold" />{at ? t("Talk to us", "কথা বলুন") : t("Open the free demo", "ফ্রি ডেমো দেখুন")}</a>}
            <WhatsApp at={at} big />
          </div>
          <Proof />
          <small>{(demo || !at) && <span>{t("No account needed.", "কোনো অ্যাকাউন্ট লাগে না।")}</span>}{also && <span><a href={demoLink(also[0])} target="_blank" rel="noreferrer">{t(`Open it as: ${also[1][0]}`, `${also[1][1]} হয়ে দেখুন`)}</a></span>}<span>{t("Or call", "অথবা ফোন করুন")} <a href={tel(CONTACT.phones[0]!)}>{CONTACT.phones[0]}</a></span><span>{t(CONTACT.who[1]!)} <a href={tel(CONTACT.phones[1]!)}>{CONTACT.phones[1]}</a></span></small>
        </div>
        <Show name={picture} live={live} />
      </div>
    </section>
  );
}
