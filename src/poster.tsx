import type { ReactNode } from "react";
import { Icon } from "./icons";
import { t, to } from "./lang";
import { adIcon, adName, demoLink, nameOf, type Ad } from "./names";
import { art, Mark } from "./shared";

export type Tone = "blue" | "sky" | "white";
/** The thumbnail of a product: a problem people know in big letters, three answers and the software itself. All sizes follow the width of the card,
    so tools/poster.html makes the pictures for Facebook and WhatsApp from the same thing. */
export function Poster({ ad, tone, wide, foot }: { ad: Ad; tone: Tone; wide?: boolean; foot?: ReactNode }) {
  const name = adName(ad), demo = !!nameOf(ad.key);
  return (
    <article className={`ad ${tone}${wide ? " wide" : ""}`} data-tilt>
      <div className="in">
        <div className="what"><p><Icon name={adIcon(ad)} size="1.5em" />{name}</p><h3><a href={to(ad.to ?? ad.key)}><Mark text={ad.head} /></a></h3><ul>{ad.ticks.map((x) => <li key={x[0]}><Icon name="tick" size="1.05em" weight="bold" />{t(x)}</li>)}</ul></div>
        <img {...art(ad.key)} sizes={wide ? "(max-width: 760px) 90vw, 620px" : "(max-width: 760px) 82vw, 400px"} alt="" loading={foot ? "eager" : "lazy"} decoding="async" />
        {foot ?? <div className="foot">{demo && <a className="btn main" href={demoLink(ad.key)} target="_blank" rel="noreferrer" aria-label={t(`Open the demo: ${name}`, `ডেমো খুলুন: ${name}`)}><Icon name="play" size={15} weight="bold" />{t("Open the demo", "ডেমো খুলুন")}</a>}<span>{t("Read more", "বিস্তারিত")}<Icon name="right" size={15} /></span></div>}
      </div>
    </article>
  );
}
const TONES: Tone[] = ["blue", "sky", "white"];
/** Posters next to each other. With `lead` the first one is as wide as two, and no two of the same colour touch. */
export const Posters = ({ ads, lead }: { ads: Ad[]; lead?: boolean }) => <div className="ads slide">{ads.map((a, i) => <Poster key={a.key} ad={a} wide={lead && !i} tone={lead && i > 1 ? (["white", "blue", "sky"] as const)[(Math.floor((i - 2) / 3) + ((i - 2) % 3)) % 3]! : TONES[i % 3]!} />)}</div>;
