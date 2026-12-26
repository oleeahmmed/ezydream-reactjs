import { Questions } from "../faq";
import { Guide } from "../guide";
import { t } from "../lang";
import { Live } from "../live";
import { Offer } from "../offer";
import { Sites, Solutions } from "../parts";
import { Finder, Launcher } from "../phone";
import { Before } from "../proof";
import { Ripple } from "../ripple";
import { InWriting, Unlisted } from "../talk";
import { Top } from "../top";
import { Logos } from "../world";
import { AboutUs } from "./about";

/** What is it, is it for me, can I trust you, who else does, what does it solve, what do I see, what does it cost, what do you promise, who are you, what is still open. */
export default function Home() {
  return (
    <>
      <Top at="" live picture="erp" title={["Your whole business in one software, *with help day and night*", "পুরো ব্যবসার হিসাব এক সফটওয়্যারে, *পাশে আছি ২৪ ঘণ্টা*"]} text={["Sales, stock, dues, cash and staff, for a shop, showroom, school or factory. You take only what you need and pay only for that.", "বিক্রি, স্টক, বাকি, ক্যাশ আর স্টাফ। দোকান, শোরুম, স্কুল বা ফ্যাক্টরি, যতটুকু দরকার ততটুকুই নিন, দামও শুধু সেটুকুর।"]} />
      <Finder /><Before /><Logos /><Guide />
      <Solutions only={["erp", "pos", "school", "fashion", "pharmacy", "distribution", "accounting", "build", "isp", "showroom", "production"]} />
      <section className="all only-m pale"><div className="wrap"><h2>{t("All software", "সব সফটওয়্যার")}</h2><Launcher /></div></section>
      <Live /><Ripple /><Offer /><InWriting /><Unlisted /><AboutUs /><Sites /><Questions />
    </>
  );
}
