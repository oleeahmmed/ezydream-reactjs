import { Questions } from "../faq";
import { Guide } from "../guide";
import { num, t, to } from "../lang";
import { Live } from "../live";
import { Offer } from "../offer";
import { BigTop, Phases, Platforms, Projects, TalkErp } from "../company";
import { GarmentBand } from "../garments";
import { Icon } from "../icons";
import { Meet } from "../meet";
import { NAMES } from "../names";
import { Sites } from "../parts";
import { Catalogue } from "../tiles";
import { Finder, Launcher } from "../phone";
import { Before } from "../proof";
import { Head } from "../shared";
import { Ripple } from "../ripple";
import { InWriting } from "../promise";
import { Logos } from "../world";
import { AboutUs } from "./about";

/** First the large companies: what we do, the ERP, who has it, garments, how it goes, the demo. Then the small ones: what do you do, all systems, on the phone, the price. Then trust. */
export default function Home() {
  return (
    <>
      <BigTop title={["ERP for large companies. Software for small ones.", "বড় কোম্পানির ERP চালু করি, ছোট ব্যবসার সফটওয়্যারও বানাই"]} text={["Garment factories, factories and groups get their production, stock, accounts and salary into one system. We have done this in Dhaka since 2015, with our own team.", "গার্মেন্টস, ফ্যাক্টরি আর গ্রুপ অব কোম্পানিজের উৎপাদন, স্টক, হিসাব ও বেতন এক সিস্টেমে আনি। ২০১৫ থেকে ঢাকায়, নিজেদের টিম দিয়ে।"]}>
        <TalkErp /><a className="btn big clear" href="#small">{t("I have a small business", "আমার ছোট ব্যবসা")}<Icon name="down" size={16} weight="bold" /></a>
      </BigTop>
      <Logos /><Projects short /><GarmentBand /><Phases more /><Meet /><Platforms />
      <div id="small"><section className="small-in only-d"><div className="wrap"><Head title={["A small or medium business? Try it right now.", "ছোট বা মাঝারি ব্যবসা? এখনই চালিয়ে দেখুন"]} text={[`${NAMES.length} systems are open as a demo. You need no account and no payment.`, `${num(NAMES.length)}টা সফটওয়্যারের ডেমো খোলা আছে। অ্যাকাউন্ট বা টাকা, কিছুই লাগে না।`]}><a className="btn big main" href={to("demo")}><Icon name="play" size={18} weight="bold" />{t("All demos", "সব ডেমো")}</a></Head></div></section><Finder /><Guide /></div>
      <Catalogue />
      <section className="all only-m pale"><div className="wrap"><h2>{t("All software", "সব সফটওয়্যার")}</h2><Launcher /></div></section>
      <Live /><Ripple /><Offer /><Before /><InWriting /><AboutUs /><Sites /><Questions />
    </>
  );
}
