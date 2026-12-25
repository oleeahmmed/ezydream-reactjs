import { useState } from "react";
import { QUESTIONS, TOPICS } from "./content";
import { Icon } from "./icons";
import { t, to } from "./lang";
import { ask, Head } from "./shared";

/** Questions on the left, one big answer on the right. On a phone the answer opens under its question. With `all` it is the page of questions. */
export function Questions({ all }: { all?: boolean }) {
  const [topic, setTopic] = useState(""), list = QUESTIONS.filter((q) => (topic ? q.topic === topic : all || q.first)), [open, set] = useState(QUESTIONS[0]!.q[0]), now = list.find((q) => q.q[0] === open) ?? list[0]!;
  return (
    <section className="asks pale">
      <div className="wrap">
        <Head big={all} title={["What everybody asks first", "সবাই যা জানতে চান"]} text={["Straight answers. Yours is not here? Ask us.", "সোজা কথায় উত্তর। আপনারটা না থাকলে জিজ্ঞেস করুন।"]} />
        <div className="topics" role="group" aria-label={t("Topic", "বিষয়")}>{[["", ["Most asked", "বেশি জানতে চান"]] as const, ...TOPICS].map(([k, name]) => <button key={k} aria-pressed={k === topic} onClick={() => setTopic(k)}>{t(all && !k ? ["All", "সব"] : name)}</button>)}</div>
        <div className="talk-box">
          <ul>{list.map((q) => { const on = q === now; return <li key={q.q[0]} className={on ? "on" : ""}><h3><button aria-expanded={on} onClick={() => set(q.q[0])}><span>{t(q.q)}</span><Icon name={on ? "right" : "down"} size={16} /></button></h3><p>{t(q.a)}</p></li>; })}</ul>
          <div className="reply only-d" aria-live="polite">
            <div key={now.q[0]}><b>{t(now.q)}</b><p>{t(now.a)}</p>{now.go && <a className="btn gold" href={to(now.go[0])}>{t(now.go[1])}<Icon name="right" size={16} /></a>}</div>
            <button onClick={() => ask()}><Icon name="chat" size={20} />{t("I have another question", "আমার আরেকটা প্রশ্ন আছে")}</button>
          </div>
        </div>
        <button className="btn big main only-m" onClick={() => ask()}>{t("Ask your question", "আপনার প্রশ্ন করুন")}</button>
      </div>
    </section>
  );
}
