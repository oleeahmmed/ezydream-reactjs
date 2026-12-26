import type { ReactNode } from "react";
import { Icon } from "./icons";
import { t, to } from "./lang";
import { adIcon, adName, demoLink, nameOf, type Ad } from "./names";
import { fromText, startOf } from "./price";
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
        {foot ?? <div className="foot">{demo && <a className="btn main" href={demoLink(ad.key)} target="_blank" rel="noreferrer" aria-label={t(`Open the demo: ${name}`, `ডেমো খুলুন: ${name}`)}><Icon name="play" size={15} weight="bold" />{t("Open the demo", "ডেমো খুলুন")}</a>}<span>{startOf(ad.key) ? t(fromText(startOf(ad.key))) : t("Read more", "বিস্তারিত")}<Icon name="right" size={15} /></span></div>}
      </div>
    </article>
  );
}
const TONES: Tone[] = ["blue", "sky", "white"];
/** Posters in rows of three. With `lead` some rows have a card as wide as two, first on the left and then on the right, so that no row has a hole. Neighbours never have the same colour. */
export function Posters({ ads, lead }: { ads: Ad[]; lead?: boolean }) {
  let n = 0; const cells = lead ? rowsOf(ads.length).flatMap((w, r) => Array.from({ length: w < 0 ? 3 : 2 }, (_, c) => ({ ad: ads[n++]!, wide: w === c, tone: TONES[(r + c) % 3]! }))) : ads.map((ad, i) => ({ ad, wide: false, tone: TONES[i % 3]! }));
  return <div className={lead && cells.filter((c) => !c.wide).length % 2 ? "ads slide odd" : "ads slide"}>{cells.map((c) => <Poster key={c.ad.key} ad={c.ad} wide={c.wide} tone={c.tone} />)}</div>;
}
/** For each row the place of the wide card (0 or 1), or -1 for three small ones. */
function rowsOf(n: number) {
  const wide = n % 3 === 2 ? 1 : n % 3 === 1 ? 2 : 3, small = (n - wide * 2) / 3, gap = Math.ceil(small / wide), rows: number[] = []; let left = small;
  for (let i = 0; i < wide; i++) { rows.push(i % 2); for (let k = 0; k < gap && left > 0; k++, left--) rows.push(-1); }
  return rows;
}
