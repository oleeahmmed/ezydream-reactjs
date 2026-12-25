import type { ReactNode } from "react";
import { t, type W } from "./lang";

/** A line, a list of lines, or something with a link in it. */
export type Block = W | { list: W[] } | (() => ReactNode);
/** A page with rules: a list of the parts on the left, the text on the right. "day" is the last change, day.month.year. */
export function Paper({ title, text, day, parts }: { title: W; text: W; day: W; parts: [W, ...Block[]][] }) {
  const id = (x: W) => x[0].toLowerCase().replace(/\W+/g, "-");
  return (
    <section className="paper">
      <div className="wrap">
        <header className="head big"><h1>{t(title)}</h1><p>{t(text)}</p><small>{t("Last change:", "শেষ পরিবর্তন:")} {t(day)}</small></header>
        <nav aria-label={t("On this page", "এই পাতায়")}>{parts.map(([x]) => <a key={x[0]} href={`#${id(x)}`}>{t(x)}</a>)}</nav>
        <div className="text">{parts.map(([x, ...body]) => <section key={x[0]} id={id(x)}><h2>{t(x)}</h2>{body.map((b, i) => (typeof b === "function" ? <p key={i}>{b()}</p> : "list" in b ? <ul key={i}>{b.list.map((l) => <li key={l[0]}>{t(l)}</li>)}</ul> : <p key={i}>{t(b)}</p>))}</section>)}</div>
      </div>
    </section>
  );
}
