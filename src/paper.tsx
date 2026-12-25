import type { ReactNode } from "react";

/** A page with rules: a list of the parts on the left, the text on the right. */
export function Paper({ title, text, day, parts }: { title: string; text: string; day: string; parts: [string, ReactNode][] }) {
  const id = (t: string) => t.toLowerCase().replace(/\W+/g, "-");
  return (
    <section className="paper" lang="en">
      <div className="wrap">
        <header className="head big"><h1>{title}</h1><p>{text}</p><small>Last change: {day}</small></header>
        <nav aria-label="On this page">{parts.map(([t]) => <a key={t} href={`#${id(t)}`}>{t}</a>)}</nav>
        <div className="text">{parts.map(([t, body]) => <section key={t} id={id(t)}><h2>{t}</h2>{body}</section>)}</div>
      </div>
    </section>
  );
}
