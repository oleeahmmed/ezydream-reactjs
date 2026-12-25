import { useEffect, useRef, useState } from "react";
import { CALLS } from "./content";
import { Icon } from "./icons";
import { t, to } from "./lang";
import { calm, useSeen } from "./shared";
import { voice } from "./voice";

/** A sample call at night. The paper on the right is filled in while the two are talking. */
export function Agent({ more = true }: { more?: boolean }) {
  const box = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), lines = useRef<HTMLOListElement>(null), ball = useRef<ReturnType<typeof voice> | null>(null), seen = useSeen(box, "-25% 0px");
  const [who, setWho] = useState(0), [at, set] = useState(0), [on, setOn] = useState(true), call = CALLS[who]!, end = at >= call.lines.length, still = useRef(false);
  useEffect(() => { still.current = calm(); ball.current = voice(canvas.current!, still.current); if (still.current) { set(99); setOn(false); } }, []);
  useEffect(() => { ball.current?.play(seen); }, [seen]);
  useEffect(() => {
    lines.current?.scrollTo({ top: 9999, behavior: still.current ? "auto" : "smooth" });
    ball.current?.speaks(!end && on ? call.lines[at]!.who : "quiet"); if (!seen || !on || end) return;
    const w = setTimeout(() => set(at + 1), call.lines[at]!.ms); return () => clearTimeout(w);
  }, [at, on, seen, end, call]);
  const shown = call.lines.slice(0, at + 1), filled = Math.max(0, ...shown.map((l) => l.fills ?? 0)), saved = filled > call.paper.length;
  const pick = (i: number) => { setWho(i); set(still.current ? 99 : 0); setOn(!still.current); };
  return (
    <section className="agent">
      <div className="wrap" ref={box}>
        <div className="told">
          <h2>{t("AI that picks up your customer's call", "কাস্টমারের ফোন ধরবে AI")}</h2>
          <p>{t("It is 11:40 at night and you are closed. A customer calls. The AI talks, looks into your software and writes it down. You read it in the morning.", "রাত ১১টা ৪০, আপনার অফিস বন্ধ। কাস্টমার ফোন দিল। AI কথা বলল, সফটওয়্যারে দেখল, লিখে রাখল। সকালে আপনি শুধু পড়বেন।")}</p>
          <h3>{t("Which call do you want to see?", "কোন কলটা দেখবেন?")}</h3>
          <ul>{CALLS.map((c, i) => <li key={c.key}><button aria-pressed={i === who} onClick={() => pick(i)}><Icon name={c.icon} size={22} /><span><b>{t(c.place)}</b>{t(c.about)}</span></button></li>)}</ul>
          <p className="calm"><Icon name="users" size={20} />{t("If the customer wants a person, the call goes to you.", "মানুষের সাথে কথা বলতে চাইলে কলটা আপনার কাছে আসে।")}</p>
          {more && <a className="btn big" href={to("ai-agents")}>{t("More about AI", "AI আরও যা পারে")}<Icon name="right" size={16} /></a>}
        </div>
        <div className="cell">
          <div className="bar-top" aria-hidden><span>{t("11:40", "১১:৪০")}</span><i /></div>
          <p><b>{t(call.place)}</b><span>{end ? t("Call ended", "কল শেষ") : t("AI is talking", "AI কথা বলছে")}</span></p>
          <canvas ref={canvas} aria-hidden />
          <ol className="lines" ref={lines} aria-label={t("Sample call", "নমুনা কল")}>{shown.map((l, i) => <li key={`${who}-${i}`} className={l.who}>{l.who === "system" ? <Icon name="tick" size={14} weight="bold" /> : <span>{l.who === "agent" ? "AI" : t(call.caller)}</span>}{t(l.text)}</li>)}</ol>
          <button className="hang" onClick={() => { if (end) { set(0); setOn(true); } else setOn(!on); }}><Icon name={on && !end ? "pause" : "play"} size={18} weight="bold" />{end ? t("Play again", "আবার দেখুন") : on ? t("Pause", "থামান") : t("Play", "চালান")}</button>
        </div>
        <div className="sheet-paper">
          <h3>{t(call.form)}</h3>
          <dl>{call.paper.map(([k, v], i) => <div key={k[0]}><dt>{t(k)}</dt><dd className={i < filled ? "in" : ""}>{i < filled ? t(v) : ""}</dd></div>)}</dl>
          <p className={saved ? "stamp in" : "stamp"}>{t("Saved", "সেভ হয়েছে")}</p>
          <small>{t("A sample call, without sound. Nobody typed this: the AI wrote it.", "নমুনা কল, শব্দ ছাড়া। কেউ টাইপ করেনি, AI লিখেছে।")}</small>
        </div>
      </div>
    </section>
  );
}
