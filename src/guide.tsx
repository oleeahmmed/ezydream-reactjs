import { useState } from "react";
import { BUYERS, pageOf } from "./buyers";
import { Icon } from "./icons";
import { t, to } from "./lang";
import { adName, adOf, demoLink, nameOf } from "./names";
import { art, ask, chat, Mark } from "./shared";

/** The first thing under the opening on a computer. The visitor says who they are and ticks what hurts, and gets the software that solves it.
    The ticks go into the first WhatsApp message, so the talk starts at the real problem. A phone has its own version: Finder in phone.tsx. */
export function Guide() {
  const [at, set] = useState(0), [ticks, tick] = useState<number[]>([]), b = BUYERS[at]!, main = b.use[0]!, name = adName(adOf(main)!);
  const pick = (i: number) => { set(i); tick([]); }, flip = (i: number) => tick((x) => (x.includes(i) ? x.filter((y) => y !== i) : [...x, i]));
  const message = [t(`Hello EzyDream. My business: ${b.name[0]}.`, `হ্যালো EzyDream, আমার ব্যবসা: ${b.name[1]}।`), ...(ticks.length ? [t("My problems:", "আমার সমস্যা:"), ...ticks.map((i) => `- ${t(b.pairs[i]![0])}`)] : []), t("I want to see how your software helps.", "আপনাদের সফটওয়্যার কীভাবে কাজে লাগবে দেখতে চাই।")].join("\n");
  return (
    <section className="guide only-d" id="start" aria-labelledby="guide">
      <div className="wrap"><div className="table-top">
        <div className="who-list">
          <h2 id="guide">{t("What do you do?", "আপনি কী করেন?")}</h2>
          <ul>{BUYERS.map((x, i) => <li key={x.key}><button aria-pressed={i === at} onClick={() => pick(i)}><Icon name={x.icon} size={21} />{t(x.name)}</button></li>)}<li><button className="none" onClick={() => ask()}><Icon name="question" size={21} />{t("Mine is not here", "আমারটা এখানে নেই")}</button></li></ul>
        </div>
        <div className="answer" key={b.key}>
          <div className="hurts">
            <h3><Mark text={b.title} /></h3>
            <p>{t("Tick what happens to you:", "কোনটা আপনার সাথে হয়? টিক দিন:")}</p>
            <ul>{b.pairs.map(([bad, good], i) => <li key={bad[0]} className={ticks.includes(i) ? "on" : ""}><label><input type="checkbox" checked={ticks.includes(i)} onChange={() => flip(i)} /><i><Icon name="tick" size={14} weight="bold" /></i><span>{t(bad)}</span></label><div aria-live="polite">{ticks.includes(i) && <p>{t(good)}</p>}</div></li>)}</ul>
          </div>
          <div className="yours">
            <a href={to(pageOf(b))} aria-label={t(b.name)}><img {...art(main)} sizes="460px" alt="" loading="lazy" decoding="async" /></a>
            <b>{t("For you:", "আপনার জন্য:")} {name}</b>
            {nameOf(main) ? <><a className="btn big gold" href={demoLink(main)} target="_blank" rel="noreferrer"><Icon name="play" size={18} weight="bold" />{t("Try it now, free", "এখনই চালিয়ে দেখুন")}</a>
            <span>{t("It opens by itself. No account, no password.", "নিজে থেকেই খুলবে। অ্যাকাউন্ট বা পাসওয়ার্ড লাগবে না।")}</span></> : <a className="btn big gold" href={to(pageOf(b))}>{t("See how it looks", "কেমন হবে দেখুন")}<Icon name="right" size={18} weight="bold" /></a>}
            <div><a href={chat(message)} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={18} weight="bold" />{ticks.length ? t("Send my problems", "আমার সমস্যাগুলো পাঠান") : t("Ask on WhatsApp", "WhatsApp করুন")}</a><a href={to(pageOf(b))}>{t("Read more", "বিস্তারিত")}<Icon name="right" size={15} /></a></div>
          </div>
        </div>
      </div></div>
    </section>
  );
}
