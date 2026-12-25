import { useEffect, useRef, useState } from "react";
import { CALL, ORDER } from "./content";
import { Icon } from "./icons";
import { t } from "./lang";
import { calm, Head, useSeen } from "./shared";
import { voice } from "./voice";

/** A sample call. The order is written while the two are talking. */
export function Agent() {
  const box = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), lines = useRef<HTMLOListElement>(null), ball = useRef<ReturnType<typeof voice> | null>(null), seen = useSeen(box, "-25% 0px");
  const [at, set] = useState(0), [on, setOn] = useState(true), end = at >= CALL.length, still = useRef(false);
  useEffect(() => { still.current = calm(); ball.current = voice(canvas.current!, still.current); if (still.current) { set(CALL.length); setOn(false); } }, []);
  useEffect(() => { ball.current?.play(seen); }, [seen]);
  useEffect(() => {
    lines.current?.scrollTo({ top: 9999, behavior: still.current ? "auto" : "smooth" });
    ball.current?.speaks(!end && on ? CALL[at]!.who : "quiet"); if (!seen || !on || end) return;
    const t = setTimeout(() => set(at + 1), CALL[at]!.ms); return () => clearTimeout(t);
  }, [at, on, seen, end]);
  const shown = CALL.slice(0, at + 1), filled = Math.max(0, ...shown.map((l) => l.fills ?? 0)), saved = filled > ORDER.length;
  return (
    <section className="agent pale">
      <div className="wrap">
        <Head title={["AI that picks up your phone", "কাস্টমারের ফোন ধরবে AI"]} text={["Your customer calls. The AI talks, looks at your stock and writes the order. If the customer wants a person, it passes the call to you.", "কাস্টমার ফোন দিলে AI কথা বলে, স্টক দেখে আর অর্ডার লিখে রাখে। মানুষের সাথে কথা বলতে চাইলে কলটা আপনাকে দেয়।"]} />
        <div className="duo" ref={box}>
          <div className="card call">
            <h3><Icon name="phone" />{t("Phone call", "ফোন কল")}<span className={end ? "badge" : "badge blue"}>{end ? t("Ended", "শেষ") : t("Talking", "কথা চলছে")}</span></h3>
            <canvas ref={canvas} aria-hidden />
            <ol className="lines" ref={lines} aria-label={t("Sample call", "নমুনা কল")}>{shown.map((l, i) => <li key={i} className={l.who}>{l.who === "system" ? <Icon name="tick" size={14} /> : <span>{l.who === "agent" ? "AI" : t("Customer", "কাস্টমার")}</span>}{t(l.text)}</li>)}</ol>
            <div className="foot"><button className="btn" onClick={() => { if (end) { set(0); setOn(true); } else setOn(!on); }}><Icon name={on && !end ? "pause" : "play"} size={16} />{end ? t("Play again", "আবার দেখুন") : on ? t("Pause", "থামান") : t("Play", "চালান")}</button><span>{t("A sample call, without sound", "নমুনা কল, শব্দ ছাড়া")}</span></div>
          </div>
          <div className="card order">
            <h3><Icon name="receipt" />{t("Sales order", "সেলস অর্ডার")}<span className={saved ? "badge green" : "badge"}>{saved ? t("Saved", "সেভ হয়েছে") : t("Writing", "লেখা হচ্ছে")}</span></h3>
            <dl>{ORDER.map(([k, v], i) => <div key={k[0]}><dt>{t(k)}</dt><dd className={i < filled ? "in" : ""}>{i < filled ? t(v) : ""}</dd></div>)}</dl>
            <p className="foot">{t("Nobody typed this. The AI wrote it during the call.", "কেউ টাইপ করেনি। কথা বলার সময় AI লিখেছে।")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
