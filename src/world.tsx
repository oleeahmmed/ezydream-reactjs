import { useEffect, useRef, useState, type ReactNode } from "react";
import { CLIENTS, PLACES } from "./content";
import { calm, Head, useSeen } from "./shared";

const count = (name: string) => CLIENTS.filter((c) => (c.place ?? "Bangladesh") === name).length;

/** The globe with the countries of our customers. */
export function World({ big, title, text, children }: { big?: boolean; title: string; text: string; children?: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null), names = useRef<HTMLDivElement>(null), thing = useRef<{ play(v: boolean): void; stop(): void } | null>(null), [ready, set] = useState(false), near = useSeen(canvas, "600px"), seen = useSeen(canvas);
  useEffect(() => { if (!near || thing.current) return; let gone = false; import("./globe").then((m) => { if (gone || thing.current) return; thing.current = m.globe(canvas.current!, PLACES, [...names.current!.children] as HTMLElement[], calm()); set(true); }).catch(() => {}); return () => { gone = true; }; }, [near]);
  useEffect(() => { thing.current?.play(seen); }, [seen, ready]);
  useEffect(() => () => { thing.current?.stop(); thing.current = null; }, []);
  return (
    <section className={big ? "world pale top-one" : "world pale"}>
      <div className="wrap">
        <div><Head big={big} title={title} text={text} /><ul className="places">{PLACES.map((p) => <li key={p.name}><b>{p.name}</b><span>{count(p.name)} {count(p.name) === 1 ? "company" : "companies"}</span></li>)}</ul>{children}</div>
        <div className={ready ? "ball ready" : "ball"} aria-hidden><canvas ref={canvas} /><div ref={names}>{PLACES.map((p) => <span key={p.name}><i>{p.name}</i></span>)}</div></div>
      </div>
    </section>
  );
}

/** The logos of the customers in one line that moves slowly. */
export const Logos = () => <section className="logos" aria-label="Some of our customers"><div>{[0, 1].map((k) => <ul key={k} aria-hidden={k > 0}>{CLIENTS.map((c) => <li key={c.name}><img src={`/clients/${c.logo}.webp`} alt={k ? "" : c.name} className={c.tall ? "tall" : ""} loading="lazy" decoding="async" /></li>)}</ul>)}</div></section>;
