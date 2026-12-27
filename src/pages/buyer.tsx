import { buyerOf } from "../buyers";
import { num, t } from "../lang";
import { adOf } from "../names";
import { Large } from "../garments";
import { Fixes, Steps } from "../parts";
import { Jump } from "../phone";
import { Tiles } from "../tiles";
import { Dots, Head, screen } from "../shared";
import { InWriting } from "../promise";
import { Unlisted } from "../talk";
import { Top } from "../top";

/** One kind of business: its problems, three steps with real pages, and the software for it. */
export default function Buyer({ at }: { at: string }) {
  const b = buyerOf(at)!, main = b.use[0]!;
  return (
    <>
      <Top at={at} kind={b.name} icon={b.icon} title={b.title} text={b.text} picture={main} demo={main} />
      <Jump tabs={[["problems", ["Problems", "সমস্যা"]], ["way", ["How it works", "যেভাবে চলে"]], ["need", ["What you need", "যা লাগবে"]], ["start", ["How to start", "শুরু করুন"]]]} />
      <Fixes at={at} title={["Do you know these problems?", "এই সমস্যাগুলো কি আপনার চেনা?"]} pairs={b.pairs} />
      <section className="way" id="way"><div className="wrap">
        <Head title={["How it works for you", "আপনার কাজ যেভাবে হবে"]} text={["Real pages of the software.", "এগুলো সফটওয়্যারের আসল পাতা।"]} />
        <ol className="slide">{b.steps.map(([key, n, name, text], i) => <li key={name[0]}><span className="frame"><Dots /><img {...screen(key, n)} sizes="(max-width: 760px) 86vw, 400px" width="1440" height="900" alt="" loading="lazy" decoding="async" /></span><i>{num(i + 1)}</i><b>{t(name)}</b><span>{t(text)}</span></li>)}</ol>
      </div></section>
      <section className="solutions pale" id="need"><div className="wrap"><Head title={["What you need", "আপনার যা লাগবে"]} text={["Start with the first one. Add the others later.", "প্রথমটা দিয়ে শুরু করুন, বাকিগুলো পরে যোগ করবেন।"]} /><Tiles ads={b.use.map((k) => adOf(k)!)} /></div></section>
      {["factory", "owner"].includes(b.key) && <section className="large-in"><div className="wrap"><Large /></div></section>}
      <InWriting at={main} />
      <Unlisted />
      <div id="start"><Steps /></div>
    </>
  );
}
