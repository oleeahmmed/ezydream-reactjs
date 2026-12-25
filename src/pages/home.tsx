import { Agent } from "../agent";
import { Questions } from "../faq";
import { Guide } from "../guide";
import { t } from "../lang";
import { Offer } from "../offer";
import { Sites, Solutions } from "../parts";
import { Finder, Launcher } from "../phone";
import { Ripple } from "../ripple";
import { Fit, InWriting, Unlisted } from "../talk";
import { Top } from "../top";
import { Logos } from "../world";
import { AboutUs } from "./about";

/** What is it, is it for me (and try it), who uses it, what does it solve, how does it work, what does it cost, what else, who are you, where do we start. */
export default function Home() {
  return (
    <>
      <Top at="" live picture="erp" title={["Software with *just what you need*", "আপনার যতটুকু দরকার, *ঠিক ততটুকু সফটওয়্যার*"]} text={["For a school, shop, restaurant, factory or office. Premium quality at a price you can afford, because you do not pay for features you never open. Try it here first.", "স্কুল, দোকান, রেস্টুরেন্ট, ফ্যাক্টরি বা অফিস। মান প্রিমিয়াম, দাম সাধ্যের মধ্যে, কারণ যে ফিচার খুলবেন না তার টাকা দিতে হয় না। আগে এখানেই চালিয়ে দেখুন।"]} />
      <Finder /><Guide /><Logos />
      <Solutions only={["erp", "pos", "school", "accounting", "production", "hr", "crm", "restaurant"]} />
      <section className="all only-m pale"><div className="wrap"><h2>{t("All software", "সব সফটওয়্যার")}</h2><Launcher /></div></section>
      <Fit /><Ripple /><Unlisted /><Offer /><InWriting /><Agent /><Sites /><AboutUs /><Questions />
    </>
  );
}
