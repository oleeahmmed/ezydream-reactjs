import { CONTACT } from "./content";
import { Icon } from "./icons";
import { t, to, type W } from "./lang";

/** Four facts that anybody can check. Shown next to the buttons. */
const FACTS: [string, W][] = [["buildings", ["In business since 2015", "২০১৫ থেকে আছি"]], ["pin", ["Our own office in Mirpur", "মিরপুরে নিজস্ব অফিস"]], ["pen", ["A written agreement", "লিখিত চুক্তি"]], ["headset", ["24-hour support", "২৪ ঘণ্টা সাপোর্ট"]]];
export const Proof = () => <ul className="proof">{FACTS.map(([icon, x]) => <li key={x[0]}><Icon name={icon} size={18} />{t(x)}</li>)}</ul>;

/** What shop owners tell us about software bought from an ad, and what we do instead. */
const STORY: { icon: string; bad: W; more: W; good: W; how: W }[] = [
  { icon: "buildings", bad: ["The company is gone", "কোম্পানিটাই উধাও"], more: ["A few months later, nobody is there.", "কয়েক মাস পর আর খোঁজ নেই।"], good: ["You can find us", "আমাদের খুঁজে পাবেন"], how: ["Our own office in Mirpur, at work since 2015.", "মিরপুরে নিজস্ব অফিস, কাজ করছি ২০১৫ থেকে।"] },
  { icon: "phone", bad: ["No service after the sale", "বিক্রির পর সার্ভিস নেই"], more: ["Before you paid, they called you every day.", "টাকা দেওয়ার আগে রোজ ফোন আসত।"], good: ["Support day and night", "দিনে-রাতে সাপোর্ট"], how: ["24 hours, by phone and on WhatsApp.", "২৪ ঘণ্টা, ফোনে আর WhatsApp-এ।"] },
  { icon: "money", bad: ["Small help, another bill", "সামান্য সাপোর্টেও টাকা"], more: ["Each little thing has its own price.", "ছোট একটা কাজ, তারও আলাদা চার্জ।"], good: ["The price is in writing", "দাম লিখিত"], how: ["What it includes is in the agreement, before you pay.", "দামের ভেতরে কী কী, টাকা দেওয়ার আগেই চুক্তিতে লেখা।"] },
  { icon: "wrench", bad: ["No new features, no updates", "নতুন ফিচার বা আপডেট হয় না"], more: ["Your business grows, the software does not.", "ব্যবসা বাড়ে, সফটওয়্যার আগের জায়গায়।"], good: ["We build what you need", "যা লাগবে বানিয়ে দিই"], how: ["It is our own software, so we can change it for you.", "সফটওয়্যার আমাদের নিজের, তাই আপনার মতো বদলানো যায়।"] },
];
/** The first thing to read on the website, before any product. On its own page it is the title. */
export function Before({ big }: { big?: boolean }) {
  const H = big ? "h1" : "h2";
  return (
    <section className="before" id="before"><div className="wrap">
      <div className="lead">
        <H>{t("Do not buy software", "শুধু বিজ্ঞাপন দেখে")} <mark>{t("because of an ad", "সফটওয়্যার কিনবেন না")}</mark></H>
        <p>{t("Many shop owners come to us after they lost money. They saw an ad on Facebook, checked nothing and paid. This is what they tell us.", "টাকা হারিয়ে তারপর আমাদের কাছে আসেন অনেক ব্যবসায়ী। Facebook-এ অ্যাড দেখে, কিছু যাচাই না করেই কিনেছিলেন। তাঁদের মুখে শোনা কথা।")}</p>
        <div className="calls" role="img" aria-label={t("An example: three calls to a software company, and nobody picks up", "উদাহরণ: সফটওয়্যার কোম্পানিকে তিনবার ফোন, কেউ ধরেনি")}>
          {([["Today, 10:12", "আজ, সকাল ১০:১২"], ["Yesterday, 18:40", "গতকাল, সন্ধ্যা ৬:৪০"], ["Yesterday, 11:05", "গতকাল, সকাল ১১:০৫"]] as W[]).map((x) => <div key={x[0]}><i><Icon name="phone" size={17} /></i><span><b>{t("Software company", "সফটওয়্যার কোম্পানি")}</b>{t(x)}</span><em>{t("Switched off", "নম্বর বন্ধ")}</em></div>)}
        </div>
        <p className="lost">{t("Time, money and valuable data: all of it is stuck.", "সময়, টাকা, মূল্যবান ডেটা: সবই আটকে যায়।")}</p>
      </div>
      <div className="turn">
        <div className="names" aria-hidden><span>{t("What happens", "যা হয়")}</span><span>{t("With EzyDream", "EzyDream-এ")}</span></div>
        <ul>{STORY.map((x) => <li key={x.bad[0]}><div className="bad"><Icon name="x" size={18} weight="bold" /><span><b>{t(x.bad)}</b>{t(x.more)}</span></div><div className="good"><Icon name={x.icon} size={24} /><span><b>{t(x.good)}</b>{t(x.how)}</span></div></li>)}</ul>
        <div className="row">{big ? <a className="btn big gold" href="#check">{t("See what to check", "কী কী যাচাই করবেন দেখুন")}<Icon name="down" size={17} weight="bold" /></a> : <a className="btn big gold" href={to("why")}><Icon name="shield" size={19} weight="bold" />{t("Five questions before you pay", "টাকা দেওয়ার আগে ৫টা প্রশ্ন")}</a>}<a className="btn big clear" href={CONTACT.map} target="_blank" rel="noreferrer"><Icon name="pin" />{t("Our office on the map", "ম্যাপে আমাদের অফিস")}</a></div>
      </div>
    </div></section>
  );
}
