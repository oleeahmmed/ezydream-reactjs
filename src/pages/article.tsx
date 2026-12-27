import { guideOf } from "../guides";
import { Icon } from "../icons";
import { isBn, t, to } from "../lang";
import { Paper } from "../paper";

export default function Article({ at }: { at: string }) {
  const g = guideOf(at)!, who = { "@id": "https://ezydream.com/#company", "@type": "Organization", name: "EzyDream", url: "https://ezydream.com/" };
  const data = { "@context": "https://schema.org", "@type": "Article", headline: t(g.title), description: t(g.text), inLanguage: isBn() ? "bn" : "en", datePublished: g.iso, dateModified: g.iso, image: `https://ezydream.com/share/${g.art}-${isBn() ? "bn" : "en"}.jpg`, mainEntityOfPage: `https://ezydream.com${to(g.key)}`, author: who, publisher: who };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <Paper title={g.title} text={g.text} day={g.day} parts={[...g.parts, [["Next", "এরপর"], () => <>{g.more.map(([k, name], i) => <span key={k}>{i > 0 && ", "}<a href={to(k)}>{t(name)}</a></span>)}, <a href={to("guides")}>{t("all guides", "সব গাইড")}</a><Icon name="right" size={14} /></>]]} />
    </>
  );
}
