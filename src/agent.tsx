import { useEffect, useRef, useState, type ReactNode } from "react";
import { CALL, ORDER } from "./content";
import { Icon } from "./icons";
import { calm, Head, useSeen } from "./shared";
import { voice } from "./voice";

/** A sample call. The order is written while the two are talking. */
export function Agent({ full, children }: { full?: boolean; children?: ReactNode }) {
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
        <Head big={full} title="AI that picks up your phone" text="Your customer calls. The AI talks, looks at your stock and writes the order. If the customer wants a person, it passes the call to you.">{children}</Head>
        <div className="duo" ref={box}>
          <div className="card call">
            <h3><Icon name="phone" />Phone call<span className={end ? "badge" : "badge blue"}>{end ? "Ended" : "Talking"}</span></h3>
            <canvas ref={canvas} aria-hidden />
            <ol className="lines" ref={lines} aria-label="Sample call">{shown.map((l, i) => <li key={i} className={l.who}>{l.who === "system" ? <Icon name="tick" size={14} /> : <span>{l.who === "agent" ? "AI" : "Customer"}</span>}{l.text}</li>)}</ol>
            <div className="foot"><button className="btn" onClick={() => { if (end) { set(0); setOn(true); } else setOn(!on); }}><Icon name={on && !end ? "pause" : "play"} size={16} />{end ? "Play again" : on ? "Pause" : "Play"}</button><span>A sample call, without sound</span></div>
          </div>
          <div className="card order">
            <h3><Icon name="receipt" />Sales order<span className={saved ? "badge green" : "badge"}>{saved ? "Saved" : "Writing"}</span></h3>
            <dl>{ORDER.map(([k, v], i) => <div key={k}><dt>{k}</dt><dd className={i < filled ? "in" : ""}>{i < filled ? v : ""}</dd></div>)}</dl>
            <p className="foot">Nobody typed this. The AI wrote it during the call.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
