import { useState } from "react";
import { Icon } from "./icons";
import { demoLink, NAMES, password } from "./names";
import { Copy, Head, screen } from "./shared";

/** Pick a system, see its user, and open the demo. */
export function TryIt() {
  const [at, set] = useState("pos"), s = NAMES.find((n) => n.key === at)!;
  return (
    <section className="tryit">
      <div className="wrap">
        <Head title="Try it now, for free" text="Pick a system. The button signs you in by itself." />
        <div className="card pick">
          <div className="choices" role="radiogroup" aria-label="System">{NAMES.map((n) => <button key={n.key} role="radio" aria-checked={n.key === at} onClick={() => set(n.key)}><Icon name={n.icon} size={20} />{n.name}</button>)}</div>
          <div className="show"><div className="pic"><img key={at} {...screen(at, 1)} sizes="(max-width: 760px) 92vw, 560px" width="1440" height="900" alt={`${s.name} on the screen`} loading="lazy" decoding="async" /></div>
            <div className="foot"><dl><div><dt>User</dt><dd><Copy text={at} what="user" /></dd></div><div><dt>Password</dt><dd><Copy text={password(at)} what="password" /></dd></div></dl><a className="btn main big" href={demoLink(at)} target="_blank" rel="noreferrer">Open {s.name}<Icon name="out" size={18} /></a></div>
          </div>
        </div>
      </div>
    </section>
  );
}
