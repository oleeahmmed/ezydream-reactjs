import { t, to, type W } from "../lang";
import { Icon } from "../icons";
import { Offer } from "../offer";
import { Steps } from "../parts";
import { NAMES } from "../names";
import { LARGE, MIDDLE, SMALL, startOf, taka } from "../price";
import { chat, Head, hello } from "../shared";
import { Fit, InWriting } from "../talk";

const MAKES: [W, W, W][] = [
  [["Which parts you take", "কোন কোন অংশ নেবেন"], ["Only the shop counter", "শুধু দোকানের কাউন্টার"], ["Counter, stock, accounts and salary", "কাউন্টার, স্টক, হিসাব আর বেতন"]],
  [["How many people use it", "কতজন ব্যবহার করবে"], ["Two people in one shop", "এক দোকানের দুইজন"], ["Every branch and the head office", "সব শাখা আর হেড অফিস"]],
  [["What we build only for you", "শুধু আপনার জন্য যা বানাব"], ["Nothing, you use it as it is", "কিছু না, যেমন আছে তেমনই চালাবেন"], ["Your own report or a link to a machine", "নিজের মতো রিপোর্ট বা মেশিনের সাথে যোগ"]],
  [["How much old data we bring", "পুরোনো ডেটা কতটা আনব"], ["A list of products", "পণ্যের একটা তালিকা"], ["Years of bills and dues", "কয়েক বছরের বিল ও বাকি"]],
];
const PLANS: { from: number; icon: string; name: W; text: W; grows: W }[] = [
  { from: SMALL, icon: "store", name: ["Small software", "ছোট সফটওয়্যার"], text: ["For one shop or a small team that wants to do one thing well.", "এক দোকান বা ছোট টিমের জন্য, একটা কাজ ঠিকমতো চলবে।"], grows: ["A bit more with more people", "ইউজার বাড়লে একটু বেশি"] },
  { from: MIDDLE, icon: "buildings", name: ["For your kind of business", "ব্যবসা ধরে বানানো"], text: ["Made for one kind of business, with everything it needs each day.", "এক এক ব্যবসার জন্য বানানো, রোজকার সব কাজ এক জায়গায়।"], grows: ["A bit more with more people and branches", "ইউজার ও শাখা বাড়লে একটু বেশি"] },
  { from: LARGE, icon: "chart", name: ["Large software", "বড় সফটওয়্যার"], text: ["For a whole company: sales, stock, factory, accounts and staff together.", "পুরো কোম্পানির জন্য: বিক্রি, স্টক, ফ্যাক্টরি, হিসাব আর কর্মী একসাথে।"], grows: ["By the size of the business, the people and the parts", "ব্যবসার আকার, ইউজার আর মডিউল অনুযায়ী"] },
];
const Plans = () => (
  <section className="plans pale top-one"><div className="wrap">
    <Head big title={["Good software, from Tk 500 a month", "ভালো সফটওয়্যার, মাসে ৫০০ টাকা থেকে"]} text={["These are the starting prices. You get your own price in writing, before the work starts.", "এগুলো শুরুর দাম। আপনার পুরো দাম কাজ শুরুর আগেই লিখে জানাব।"]} />
    <div>{PLANS.map((p) => <article key={p.from}><h2><Icon name={p.icon} size={22} />{t(p.name)}</h2><p className="amount"><b>{taka(p.from)}</b><span>{p.from < LARGE ? t("a month, and up", "মাসে, এখান থেকে শুরু") : t("and up", "থেকে শুরু")}</span></p><p>{t(p.text)}</p><ul>{NAMES.filter((n) => startOf(n.key) === p.from).map((n) => <li key={n.key}><a href={to(n.key)}><Icon name={n.icon} size={18} />{t(n.name)}</a></li>)}</ul><p className="grows"><Icon name="up" size={16} weight="bold" />{t(p.grows)}</p></article>)}</div>
    <p className="after"><span>{t("Websites, online shops and AI agents are made to order. Tell us what you need, and we tell you the price.", "ওয়েবসাইট, অনলাইন শপ আর AI এজেন্ট অর্ডার ধরে বানাই। কী লাগবে বলুন, দাম জানিয়ে দেব।")}</span><a className="btn wa" href={chat(hello("pricing"))} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={18} weight="bold" />{t("Ask on WhatsApp", "WhatsApp করুন")}</a></p>
  </div></section>
);
/** First the starting prices (src/price.ts), then the form, then honestly what the price depends on. */
export default function Pricing() {
  return (
    <>
      <Plans />
      <Offer />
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
