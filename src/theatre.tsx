import { useEffect, useRef, useState } from "react";
import { STORY } from "./content";
import { t } from "./lang";
import { calm, Dots, screen } from "./shared";

/** One sale goes through the company. The page stands still while the screens come out of the depth, one after the other, as you scroll. */
export function Theatre() {
  const box = useRef<HTMLElement>(null), deck = useRef<HTMLDivElement>(null), [at, set] = useState(0);
  useEffect(() => {
    if (calm()) return; let asked = false;
    const go = () => {
      asked = false; const r = box.current!.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))) * (STORY.length - 1);
      // Each screen rests for a moment: the way from one to the next is steeper in the middle.
      const n = Math.floor(p), f = p - n, k = n + Math.min(1, Math.max(0, (f - 0.25) * 2)) ** 1.4;
      [...deck.current!.children].forEach((e, i) => (e as HTMLElement).style.setProperty("--d", (i - k).toFixed(3))); set(Math.floor(k + 0.7));
    };
    const ask = () => { if (!asked) { asked = true; requestAnimationFrame(go); } };
    go(); addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); return () => { removeEventListener("scroll", ask); removeEventListener("resize", ask); };
  }, []);
  const jump = (i: number) => { const e = box.current!; scrollTo({ top: e.offsetTop + ((e.offsetHeight - innerHeight) * i) / (STORY.length - 1), behavior: calm() ? "auto" : "smooth" }); };
  return (
    <section className="theatre only-d" ref={box}>
      <div className="still">
        <div className="wrap">
          <div className="tell"><h2>{t("Sell one thing, and the whole company knows", "একটা বিক্রি হলেই পুরো কোম্পানি জেনে যায়")}</h2><ol>{STORY.map((s, i) => <li key={s.key} className={i === at ? "on" : ""}><button onClick={() => jump(i)}>{t(s.name)}</button><p>{t(s.text)}</p></li>)}</ol></div>
          <div className="deck" ref={deck} aria-hidden>{STORY.map((s, i) => <div key={s.key} style={{ "--d": i } as React.CSSProperties}><Dots /><img {...screen(s.key, 1)} sizes="(max-width: 760px) 640px, 800px" width="1440" height="900" alt="" loading="lazy" decoding="async" />{i === STORY.length - 1 && <img className="phone" src="/sys/erp-m-420.webp" width="420" height="909" alt="" loading="lazy" />}</div>)}</div>
        </div>
      </div>
    </section>
  );
}
