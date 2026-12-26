import { useEffect, useRef, useState, type ReactNode } from "react";
import { CLIENTS, PLACES } from "./content";
import { num, t, type W } from "./lang";
import { calm, Head, useSeen } from "./shared";

const count = (name: string) => CLIENTS.filter((c) => (c.place?.[0] ?? "Bangladesh") === name).length;

/** The globe with the countries of our customers. */
export function World({ big, title, text, children }: { big?: boolean; title: W; text: W; children?: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null), names = useRef<HTMLDivElement>(null), thing = useRef<{ play(v: boolean): void; stop(): void } | null>(null), [ready, set] = useState(false), near = useSeen(canvas, "600px"), seen = useSeen(canvas);
  useEffect(() => { if (!near || thing.current) return; let gone = false; import("./globe").then((m) => { if (gone || thing.current) return; thing.current = m.globe(canvas.current!, PLACES, [...names.current!.children] as HTMLElement[], calm()); set(true); }).catch(() => {}); return () => { gone = true; }; }, [near]);
  useEffect(() => { thing.current?.play(seen); }, [seen, ready]);
  useEffect(() => () => { thing.current?.stop(); thing.current = null; }, []);
  return (
    <section className={big ? "world pale top-one" : "world pale"}>
      <div className="wrap">
        <div><Head big={big} title={title} text={text} /><ul className="places">{PLACES.map((p) => <li key={p.name[0]}><b>{t(p.name)}</b><span>{num(count(p.name[0]))} {t(count(p.name[0]) === 1 ? "company" : "companies", "কোম্পানি")}</span></li>)}</ul>{children}</div>
        <div className={ready ? "ball ready" : "ball"} aria-hidden><canvas ref={canvas} /><div ref={names}>{PLACES.map((p) => <span key={p.name[0]}><i>{t(p.name)}</i></span>)}</div></div>
      </div>
    </section>
  );
}

/** The logos of the customers in one line that moves slowly. */
export const Logos = () => <section className="logos" aria-label={t("Some of our customers", "আমাদের কয়েকজন কাস্টমার")}><p>{t("They checked us, and then they bought", "যাচাই করে তবেই নিয়েছেন যাঁরা")}</p><div>{[0, 1].map((k) => <ul key={k} aria-hidden={k > 0}>{CLIENTS.map((c) => <li key={c.name}><img src={`/clients/${c.logo}.webp`} alt={k ? "" : c.name} className={c.tall ? "tall" : ""} loading="lazy" decoding="async" /></li>)}</ul>)}</div></section>;
