import { useRef, useState } from "react";
import { Icon } from "../icons";
import { demoLink, nameOf, password } from "../names";
import { Card } from "../parts";
import { Copy, Dots, Head, screen } from "../shared";
import { systemOf } from "../systems";

/** One system: what it does, how it looks, and how to try it. */
export default function System({ at }: { at: string }) {
  const s = systemOf(at);
  const box = useRef<HTMLDialogElement>(null), [big, set] = useState(1);
  const open = (n: number) => { set(n); box.current!.showModal(); };
  const step = (d: number) => set((n) => ((n - 1 + d + 4) % 4) + 1);
  const shot = (n: number, sizes: string, first = false) => <button className="frame" onClick={() => open(n)} aria-label={`Make the picture bigger: ${s.shots[n - 1]![0]}`}><Dots /><img {...screen(s.key, n)} sizes={sizes} width="1440" height="900" alt={`${s.name}: ${s.shots[n - 1]![0]}`} {...(first ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} decoding="async" /><i className="zoom"><Icon name="zoom" size={18} /></i></button>;
  return (
    <>
      <section className="intro">
        <div className="wrap">
          <div className="words"><p className="kind"><Icon name={s.icon} size={20} />{s.name}</p><h1>{s.title}</h1><p>{s.text}</p><div className="row"><a className="btn main big" href={demoLink(s.key)} target="_blank" rel="noreferrer">Open the live demo<Icon name="out" size={18} /></a><a className="btn big" href={`/contact?need=${s.key}`}>Book a visit</a></div></div>
          <div className="card key" id="try">
            <h3><Icon name="monitor" />Try it now<span className="badge green">Free</span></h3>
            <dl><div><dt>User</dt><dd><Copy text={s.key} what="user" /></dd></div><div><dt>Password</dt><dd><Copy text={password(s.key)} what="password" /></dd></div></dl>
            <p className="foot">The button signs you in by itself. All data is made up, so click anything.</p>
          </div>
        </div>
        <div className="wrap stage" data-scroll>
          {shot(1, "(max-width: 760px) 200vw, 1200px", true)}
          <img className="phone" src={`/sys/${s.key}-m-840.webp`} srcSet={`/sys/${s.key}-m-420.webp 420w, /sys/${s.key}-m-840.webp 840w`} sizes="(max-width: 760px) 150px, 230px" width="840" height="1818" alt={`${s.name} on a phone`} decoding="async" />
        </div>
      </section>

      <section className="solves pale">
        <div className="wrap">
          <Head title="Problems it takes away" />
          <div className="card pairs" role="table" aria-label="Problems and what the software does"><div className="th" role="row"><span role="columnheader">Today</span><span role="columnheader">With {s.name}</span></div>{s.solves.map(([a, b]) => <div role="row" key={a}><span role="cell"><Icon name="x" size={16} />{a}</span><b role="cell"><Icon name="tick" size={18} weight="bold" />{b}</b></div>)}</div>
        </div>
      </section>

      <section className="look">
        <div className="wrap">
          <Head title="A closer look" text="These are real pages of the software. Click a picture to make it bigger." />
          <figure className="wide">{shot(2, "(max-width: 760px) 92vw, 860px")}<figcaption><b>{s.shots[1]![0]}</b>{s.shots[1]![1]}</figcaption></figure>
          <div className="pair slide">{[3, 4].map((n) => <figure key={n}>{shot(n, "(max-width: 760px) 92vw, 590px")}<figcaption><b>{s.shots[n - 1]![0]}</b>{s.shots[n - 1]![1]}</figcaption></figure>)}</div>
        </div>
      </section>

      <section className="inside pale">
        <div className="wrap">
          <div className="card has"><h3>Everything in it</h3><ul>{s.has.map((x) => <li key={x}><Icon name="tick" size={16} weight="bold" />{x}</li>)}</ul></div>
          <div className="card good"><h3>Good for</h3><ul>{s.good.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      </section>

      <section className="next">
        <div className="wrap">
          <Head title="Works together with" text="Add one of these later. Your data stays where it is." />
          <div className="wall">{s.next.map((k) => <Card key={k} s={nameOf(k)!} />)}</div>
        </div>
      </section>

      <dialog ref={box} className="big" aria-label={s.shots[big - 1]![0]} onClick={(e) => e.target === e.currentTarget && box.current!.close()} onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
        <div><p><b>{s.shots[big - 1]![0]}</b><span>{s.shots[big - 1]![1]}</span></p><button className="btn" onClick={() => step(-1)} aria-label="Picture before"><Icon name="right" size={16} style={{ rotate: "180deg" }} /></button><button className="btn" onClick={() => step(1)} aria-label="Next picture"><Icon name="right" size={16} /></button><button className="btn" onClick={() => box.current!.close()} aria-label="Close"><Icon name="x" size={16} /></button></div>
        <span className="room"><img key={big} src={`/sys/${s.key}-${big}-2400.webp`} width="1440" height="900" alt={`${s.name}: ${s.shots[big - 1]![0]}`} loading="lazy" /></span>
      </dialog>
    </>
  );
}
