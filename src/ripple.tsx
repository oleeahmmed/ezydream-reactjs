import { useEffect, useRef, useState } from "react";
import { RIPPLES } from "./content";
import { Icon } from "./icons";
import { num, t, to } from "./lang";
import { demoLink } from "./names";
import { calm, Head, useSeen } from "./shared";

const say = (n: number) => num(n.toLocaleString("en-IN"));
/** One sale, and everybody knows. The visitor presses the button and sees the numbers of four people change. The first time it happens by itself. */
export function Ripple() {
  const box = useRef<HTMLDivElement>(null), seen = useSeen(box, "-30% 0px"), [at, set] = useState(0), [sold, sell] = useState(0), [lit, light] = useState(4), shown = useRef(false), r = RIPPLES[at]!;
  const go = () => { sell((n) => n + 1); light(calm() ? 4 : 0); };
  useEffect(() => { if (!seen || shown.current) return; const w = setTimeout(() => { shown.current = true; go(); }, 900); return () => clearTimeout(w); }, [seen]);
  useEffect(() => { if (lit >= 4) return; const w = setTimeout(() => light((n) => n + 1), lit ? 320 : 420); return () => clearTimeout(w); }, [lit, sold]);
  const pick = (i: number) => { set(i); sell(0); light(4); };
  return (
    <section className="ripple pale">
      <div className="wrap">
        <Head title={["Sell one thing, and the whole company knows", "একটা বিক্রি হলেই পুরো কোম্পানি জেনে যায়"]} text={["Press the yellow button. Watch who hears about it.", "হলুদ বাটনটা চাপুন। দেখুন কে কে সাথে সাথে জেনে যায়।"]}>
          <div className="tabs" role="group" aria-label={t("Kind of business", "ব্যবসার ধরন")}>{RIPPLES.map((x, i) => <button key={x.key} aria-pressed={i === at} onClick={() => pick(i)}><Icon name={x.icon} size={18} />{t(x.tab)}</button>)}</div>
        </Head>
        <div className="flow" ref={box} key={r.key}>
          <div className="till">
            <p><Icon name={r.icon} size={20} />{t(r.place)}</p>
            <div className={lit < 4 ? "slip new" : "slip"} key={sold}><b>{t(r.what)}</b><span>{t(r.note)}</span><strong>{say(r.sum)} ৳</strong>{sold > 0 && <em><Icon name="tick" size={14} weight="bold" />{t(r.done)}</em>}</div>
            <button className="btn gold" onClick={go}>{sold ? t(r.again) : t(r.press)}</button>
          </div>
          <svg className={`wires at-${lit}`} viewBox="0 0 120 400" preserveAspectRatio="none" aria-hidden>{[50, 150, 250, 350].map((y, i) => <g key={y}><path d={`M0 200 C70 200 50 ${y} 120 ${y}`} /><path className={sold && lit === i ? "run" : ""} pathLength={100} d={`M0 200 C70 200 50 ${y} 120 ${y}`} /></g>)}</svg>
          <ol className="hears" aria-live="polite">{r.hears.map((h, i) => { const n = sold - (lit <= i ? 1 : 0), now = h.from + h.step * Math.max(0, n), fresh = sold > 0 && lit > i; return (
            <li key={h.who[0]} className={sold && lit === i + 1 ? "hit" : ""}><Icon name={h.icon} size={26} /><span><b>{t(h.who)}</b>{t(h.what)}</span><strong key={now}>{say(Math.round(now * 10) / 10)}<small>{t(h.unit)}</small></strong><em className={fresh ? "in" : ""}>{h.step > 0 ? "+" : "−"}{say(Math.abs(h.step))}</em></li>
          ); })}</ol>
        </div>
        <p className="after"><span>{t("Nobody called anybody, and nobody wrote it down again.", "কাউকে ফোন করতে হলো না, কোথাও আবার লিখতেও হলো না।")}</span><a className="btn main" href={demoLink(r.key)} target="_blank" rel="noreferrer"><Icon name="play" size={15} weight="bold" />{t("Do it in the real software", "আসল সফটওয়্যারে করে দেখুন")}</a><a href={to(r.key)}>{t("Read more", "বিস্তারিত")}<Icon name="right" size={15} /></a></p>
      </div>
    </section>
  );
}
