import { Agent } from "../agent";
import { t } from "../lang";
import { Buyers, Questions, Sites, Solutions, Steps } from "../parts";
import { Finder, Launcher, Story } from "../phone";
import { Theatre } from "../theatre";
import { Top } from "../top";
import { Logos } from "../world";

/** What is it, is it for me, who uses it, what does it solve, how does it work, what else, where do we start. */
export default function Home() {
  return (
    <>
      <Top at="" live picture="erp" title={["Shop, factory or office: *everything in one software*", "দোকান, ফ্যাক্টরি বা অফিস, *সব হিসাব এক সফটওয়্যারে*"]} text={["Sales, stock, dues, attendance and salary in one place. See today's sales on your phone, wherever you are.", "বিক্রি, স্টক, বাকি, হাজিরা আর বেতন এক জায়গায়। যেখানেই থাকুন, ফোনে দেখুন আজ কত বিক্রি হলো।"]} />
      <Finder /><Buyers /><Logos />
      <Solutions only={["erp", "pos", "accounting", "inventory", "production", "hr", "crm", "restaurant"]} />
      <section className="all only-m pale"><div className="wrap"><h2>{t("All software", "সব সফটওয়্যার")}</h2><Launcher /></div></section>
      <Story /><Theatre /><Agent /><Sites /><Steps /><Questions />
    </>
  );
}
