import { CONTACT } from "./content";
import { Icon } from "./icons";
import { t, to, type W } from "./lang";
import { demoLink } from "./names";
import { fromText, startOf } from "./price";
import { art, Mark, tel, WhatsApp } from "./shared";
import { Proof } from "./proof";

/** The picture of a product. */
export const Show = ({ name }: { name: string }) => <div className="show"><img {...art(name)} sizes="(max-width: 999px) 96vw, 760px" alt="" fetchPriority="high" /></div>;

/** The opening of a page: what it is, the demo, WhatsApp and the picture. */
export function Top({ at, kind, icon, title, text, picture, demo, also }: { at: string; kind?: W; icon?: string; title: W; text: W; picture: string; demo?: string; also?: [user: string, name: W] }) {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="words">
          <h1>{kind && <span className="kind"><Icon name={icon!} size={22} />{t(kind)}</span>}<Mark text={title} /></h1><p>{t(text)}</p>
          {demo && <p className="from"><b>{t(fromText(startOf(demo)))}</b><a href={to("pricing")}>{t("See all prices", "সব দাম দেখুন")}</a></p>}
          <div className="row">
            {demo ? <a className="btn big gold" href={demoLink(demo)} target="_blank" rel="noreferrer"><Icon name="play" size={18} weight="bold" />{t("Open the free demo", "ফ্রি ডেমো দেখুন")}</a> : <a className="btn big gold" href={to(at ? "contact?need=" + at : "demo")}><Icon name={at ? "chat" : "play"} size={18} weight="bold" />{at ? t("Talk to us", "কথা বলুন") : t("Open the free demo", "ফ্রি ডেমো দেখুন")}</a>}
            <WhatsApp at={at} big />
          </div>
          <Proof />
          <small>{(demo || !at) && <span>{t("No account needed.", "কোনো অ্যাকাউন্ট লাগে না।")}</span>}{also && <span><a href={demoLink(also[0])} target="_blank" rel="noreferrer">{t(`Open it as: ${also[1][0]}`, `${also[1][1]} হয়ে দেখুন`)}</a></span>}<span>{t("Or call", "অথবা ফোন করুন")} <a href={tel(CONTACT.phones[0]!)}>{CONTACT.phones[0]}</a></span><span>{t(CONTACT.who[1]!)} <a href={tel(CONTACT.phones[1]!)}>{CONTACT.phones[1]}</a></span></small>
        </div>
        <Show name={picture} />
      </div>
    </section>
  );
}
