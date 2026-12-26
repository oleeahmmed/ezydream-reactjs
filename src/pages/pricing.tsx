import { t, to, type W } from "../lang";
import { Icon } from "../icons";
import { Offer } from "../offer";
import { Steps } from "../parts";
import { Head } from "../shared";
import { Fit, InWriting } from "../talk";

const MAKES: [W, W, W][] = [
  [["Which parts you take", "কোন কোন অংশ নেবেন"], ["Only the shop counter", "শুধু দোকানের কাউন্টার"], ["Counter, stock, accounts and salary", "কাউন্টার, স্টক, হিসাব আর বেতন"]],
  [["How many people use it", "কতজন ব্যবহার করবে"], ["Two people in one shop", "এক দোকানের দুইজন"], ["Every branch and the head office", "সব শাখা আর হেড অফিস"]],
  [["What we build only for you", "শুধু আপনার জন্য যা বানাব"], ["Nothing, you use it as it is", "কিছু না, যেমন আছে তেমনই চালাবেন"], ["Your own report or a link to a machine", "নিজের মতো রিপোর্ট বা মেশিনের সাথে যোগ"]],
  [["How much old data we bring", "পুরোনো ডেটা কতটা আনব"], ["A list of products", "পণ্যের একটা তালিকা"], ["Years of bills and dues", "কয়েক বছরের বিল ও বাকি"]],
];
/** There are no amounts here, because we do not have a fixed list. The page says honestly what the price depends on. */
export default function Pricing() {
  return (
    <>
      <Offer big />
      <section className="pale makes"><div className="wrap">
        <Head title={["What makes it cheaper or dearer", "কিসে দাম কমে, কিসে বাড়ে"]} text={["Four things. You decide all of them.", "চারটা জিনিস। চারটাই আপনার হাতে।"]} />
        <div className="card scale" role="table"><div role="row" className="th"><span role="columnheader" /><span role="columnheader">{t("Costs less", "দাম কম")}</span><span role="columnheader">{t("Costs more", "দাম বেশি")}</span></div>{MAKES.map(([a, b, c]) => <div role="row" key={a[0]}><b role="cell">{t(a)}</b><span role="cell">{t(b)}</span><span role="cell">{t(c)}</span></div>)}</div>
        <p className="after"><span>{t("Not sure what you need? Try the demo first, then talk about the price.", "কোনটা লাগবে জানেন না? আগে ডেমো চালান, দামের কথা পরে।")}</span><a className="btn main" href={to("demo")}><Icon name="play" size={15} weight="bold" />{t("Open the demo", "ডেমো খুলুন")}</a></p>
      </div></section>
      <Fit />
      <InWriting />
      <Steps />
    </>
  );
}
