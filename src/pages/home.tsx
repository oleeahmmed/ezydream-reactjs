import { Agent } from "../agent";
import { Questions } from "../faq";
import { Guide } from "../guide";
import { t } from "../lang";
import { Offer } from "../offer";
import { Sites, Solutions, Steps } from "../parts";
import { Finder, Launcher } from "../phone";
import { Ripple } from "../ripple";
import { Top } from "../top";
import { Logos } from "../world";
import { AboutUs } from "./about";

/** What is it, is it for me (and try it), who uses it, what does it solve, how does it work, what does it cost, what else, who are you, where do we start. */
export default function Home() {
  return (
    <>
      <Top at="" live picture="erp" title={["Premium software for your work, *at a price you can afford*", "আপনার কাজের প্রিমিয়াম সফটওয়্যার, *সাধ্যের দামে*"]} text={["School, shop, restaurant, factory or office. Tell us what you do, open your software here and use it yourself. Then decide.", "স্কুল, দোকান, রেস্টুরেন্ট, ফ্যাক্টরি বা অফিস। কী করেন বলুন, আপনার সফটওয়্যার এখানেই খুলে নিজে চালান। তারপর ঠিক করুন।"]} />
      <Finder /><Guide /><Logos />
      <Solutions only={["erp", "pos", "school", "accounting", "production", "hr", "crm", "restaurant"]} />
      <section className="all only-m pale"><div className="wrap"><h2>{t("All software", "সব সফটওয়্যার")}</h2><Launcher /></div></section>
      <Ripple /><Offer /><Agent /><Sites /><AboutUs /><Steps /><Questions />
    </>
  );
}
