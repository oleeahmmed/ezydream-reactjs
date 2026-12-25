import { useRef, useState } from "react";
import { Icon } from "../icons";
import { t } from "../lang";
import { adOf } from "../names";
import { Pairs } from "../parts";
import { Jump, Rows } from "../phone";
import { Posters } from "../poster";
import { Dots, Head, screen } from "../shared";
import { systemOf } from "../systems";
import { Top } from "../top";

/** One system: what it does, how it looks, and how to try it. */
export default function System({ at }: { at: string }) {
  const s = systemOf(at), name = t(s.name);
  const box = useRef<HTMLDialogElement>(null), [big, set] = useState(1);
  const open = (n: number) => { set(n); box.current!.showModal(); };
  const step = (d: number) => set((n) => ((n - 1 + d + 4) % 4) + 1);
  const shot = (n: number, sizes: string) => <button className="frame" onClick={() => open(n)} aria-label={t("Make the picture bigger", "ছবি বড় করুন") + ": " + t(s.shots[n - 1]![0])}><Dots /><img {...screen(s.key, n)} sizes={sizes} width="1440" height="900" alt={`${name}: ${t(s.shots[n - 1]![0])}`} loading="lazy" decoding="async" /><i className="zoom"><Icon name="zoom" size={18} /></i></button>;
  return (
    <>
      <Top at={at} kind={s.name} icon={s.icon} title={adOf(at)!.head} text={s.text} picture={at} demo={at} also={s.also} />
      <Jump tabs={[["problems", ["Problems", "সমস্যা"]], ["look", ["Look inside", "ভিতরে দেখুন"]], ["parts", ["What it has", "যা যা আছে"]], ["more", ["Goes with", "সাথে নিন"]]]} />
      <section className="solves pale" id="problems"><div className="wrap"><Head title={["Problems it takes away", "যে সমস্যাগুলো আর থাকবে না"]} /><Pairs pairs={s.solves} name={name} /></div></section>
      <section className="look" id="look">
        <div className="wrap">
          <Head title={["Look inside", "ভিতরটা দেখুন"]} text={["These are real pages of the software. Click a picture to make it bigger.", "এগুলো সফটওয়্যারের আসল পাতা। ছবিতে ক্লিক করলে বড় হবে।"]} />
          <div className="stage" data-scroll>{shot(1, "(max-width: 760px) 200vw, 1200px")}<img className="phone" src={`/sys/${at}-m-840.webp`} srcSet={`/sys/${at}-m-420.webp 420w, /sys/${at}-m-840.webp 840w`} sizes="(max-width: 760px) 150px, 230px" width="840" height="1818" alt="" loading="lazy" decoding="async" /></div>
          <div className="pair slide">{[1, 2, 3, 4].map((n) => <figure key={n} className={n === 1 ? "only-m" : undefined}>{shot(n, "(max-width: 760px) 86vw, 390px")}<figcaption><b>{t(s.shots[n - 1]![0])}</b>{t(s.shots[n - 1]![1])}</figcaption></figure>)}</div>
        </div>
      </section>

      {s.guest && <section className="guest"><div className="wrap">
        <img src={`/sys/${s.guest.shot}-840.webp`} srcSet={`/sys/${s.guest.shot}-420.webp 420w, /sys/${s.guest.shot}-840.webp 840w`} sizes="(max-width: 760px) 64vw, 300px" width="840" height="1818" alt={t(s.guest.title)} loading="lazy" decoding="async" />
        <div><Head title={s.guest.title} text={s.guest.text} /><dl>{s.guest.list.map(([icon, q, a]) => <div key={q[0]}><Icon name={icon} size={24} /><dt>{t(q)}</dt><dd>{t(a)}</dd></div>)}</dl></div>
      </div></section>}

      <section className="inside pale" id="parts">
        <div className="wrap">
          <div className="card has"><h3>{t("Everything in it", "যা যা আছে")}</h3><ul>{s.has.map((x) => <li key={x[0]}><Icon name="tick" size={16} weight="bold" />{t(x)}</li>)}</ul></div>
          <div className="card good"><h3>{t("Good for", "যাদের জন্য")}</h3><ul>{s.good.map((x) => <li key={x[0]}>{t(x)}</li>)}</ul></div>
        </div>
      </section>

      <section className="next solutions" id="more">
        <div className="wrap">
          <Head title={["Works together with", "এর সাথে ভালো চলে"]} text={["Add one of these later. Your data stays where it is.", "পরে যোগ করতে পারবেন। ডেটা আগের জায়গাতেই থাকবে।"]} />
          <Rows ads={s.next.map((k) => adOf(k)!)} />
          <div className="only-d"><Posters ads={s.next.map((k) => adOf(k)!)} /></div>
        </div>
      </section>

      <dialog ref={box} className="big" aria-label={t(s.shots[big - 1]![0])} onClick={(e) => e.target === e.currentTarget && box.current!.close()} onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
        <div><p><b>{t(s.shots[big - 1]![0])}</b><span>{t(s.shots[big - 1]![1])}</span></p><button className="btn" onClick={() => step(-1)} aria-label={t("Picture before", "আগের ছবি")}><Icon name="right" size={16} style={{ rotate: "180deg" }} /></button><button className="btn" onClick={() => step(1)} aria-label={t("Next picture", "পরের ছবি")}><Icon name="right" size={16} /></button><button className="btn" onClick={() => box.current!.close()} aria-label={t("Close", "বন্ধ করুন")}><Icon name="x" size={16} /></button></div>
        <span className="room"><img key={big} src={`/sys/${s.key}-${big}-2400.webp`} width="1440" height="900" alt={`${name}: ${t(s.shots[big - 1]![0])}`} loading="lazy" /></span>
      </dialog>
    </>
  );
}
