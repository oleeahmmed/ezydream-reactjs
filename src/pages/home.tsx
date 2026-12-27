import { Questions } from "../faq";
import { Guide } from "../guide";
import { t, to } from "../lang";
import { Live } from "../live";
import { Offer } from "../offer";
import { BIG, BigTop, Phases, Platforms, Projects, TalkErp } from "../company";
import { Icon } from "../icons";
import { Sites } from "../parts";
import { Catalogue } from "../tiles";
import { Finder, Launcher } from "../phone";
import { Before } from "../proof";
import { Ripple } from "../ripple";
import { InWriting } from "../talk";
import { Logos } from "../world";
import { AboutUs } from "./about";

/** First the large companies: what we do, the ERP, who has it, how it goes. Then the small ones: what do you do, all systems, on the phone, the price. Then trust. */
export default function Home() {
  return (
    <>
      <BigTop title={["ERP for large companies. Software for small ones.", "বড় কোম্পানির ERP চালু করি, ছোট ব্যবসার সফটওয়্যারও বানাই"]} text={["Factories, groups and companies with many branches get their production, stock, accounts and salary into one system. We have done this in Dhaka since 2015, with our own team.", "ফ্যাক্টরি, গ্রুপ আর অনেক শাখার কোম্পানির উৎপাদন, স্টক, হিসাব ও বেতন এক সিস্টেমে আনি। ২০১৫ থেকে ঢাকায়, নিজেদের টিম দিয়ে।"]}>
        <TalkErp /><a className="btn big clear" href="#small">{t("I have a small business", "আমার ছোট ব্যবসা")}<Icon name="down" size={16} weight="bold" /></a>
      </BigTop>
      <Logos /><Projects short /><Platforms />
      <Phases />
      <section className="to-big pale"><div className="wrap"><a className="btn main big" href={to(BIG)}>{t("More about ERP for large companies", "বড় কোম্পানির ERP নিয়ে বিস্তারিত")}<Icon name="right" size={17} /></a></div></section>
      <div id="small"><Finder /><Guide /></div>
      <Catalogue />
      <section className="all only-m pale"><div className="wrap"><h2>{t("All software", "সব সফটওয়্যার")}</h2><Launcher /></div></section>
      <Live /><Ripple /><Offer /><Before /><InWriting /><AboutUs /><Sites /><Questions />
    </>
  );
}
