import { useState } from "react";
import { FAIR } from "./content";
import { Icon } from "./icons";
import { t, type W } from "./lang";
import { NAMES } from "./names";
import { chat, Head } from "./shared";

const PEOPLE: W[] = [["1 to 5", "১ থেকে ৫"], ["6 to 20", "৬ থেকে ২০"], ["21 to 50", "২১ থেকে ৫০"], ["More than 50", "৫০-এর বেশি"]], PLACES: W[] = [["1", "১টা"], ["2 to 5", "২ থেকে ৫টা"], ["More than 5", "৫টার বেশি"]];
/** Good software for a price that fits. The visitor picks parts and size, and asks for a written offer. No prices are shown, because they depend on exactly this. */
export function Offer({ big }: { big?: boolean }) {
  const [parts, set] = useState<string[]>([]), [people, setPeople] = useState(0), [places, setPlaces] = useState(0);
  const flip = (k: string) => set((x) => (x.includes(k) ? x.filter((y) => y !== k) : [...x, k])), names = NAMES.filter((n) => parts.includes(n.key)).map((n) => t(n.name));
  const message = [t("Hello EzyDream. I want a written offer.", "হ্যালো EzyDream, আমি লিখিত অফার চাই।"), `${t("Software", "সফটওয়্যার")}: ${names.join(", ") || t("please advise me", "আপনারা পরামর্শ দিন")}`, `${t("People who use it", "ব্যবহার করবে")}: ${t(PEOPLE[people]!)} ${t("", "জন")}`, `${t("Branches", "শাখা")}: ${t(PLACES[places]!)}`].join("\n");
  const row = (title: W, list: W[], at: number, pick: (i: number) => void) => <fieldset><legend>{t(title)}</legend><div>{list.map((x, i) => <button type="button" key={x[0]} aria-pressed={i === at} onClick={() => pick(i)}>{t(x)}</button>)}</div></fieldset>;
  return (
    <section className={big ? "offer top-one" : "offer"} id="price">
      <div className="wrap">
        <div>
          <Head big={big} title={["Software like the big companies have, at a price you can afford", "বড় কোম্পানির মানের সফটওয়্যার, আপনার সাধ্যের দামে"]} text={["We keep the price down by leaving out what you do not need, not by making it worse.", "মান কমিয়ে নয়, আপনার যা লাগবে না সেটা বাদ দিয়ে আমরা দাম কম রাখি।"]} />
          <ul>{FAIR.map((f) => <li key={f.name[0]}><Icon name={f.icon} size={24} /><span><b>{t(f.name)}</b>{t(f.text)}</span></li>)}</ul>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); open(chat(message), "_blank", "noopener"); }}>
          <h3>{t("Ask for your price", "আপনার দাম জেনে নিন")}</h3>
          <fieldset><legend>{t("What do you need?", "কোনগুলো লাগবে?")}</legend><div>{NAMES.map((n) => <button type="button" key={n.key} aria-pressed={parts.includes(n.key)} onClick={() => flip(n.key)}><Icon name={parts.includes(n.key) ? "tick" : n.icon} size={16} weight={parts.includes(n.key) ? "bold" : "regular"} />{t(n.name)}</button>)}</div></fieldset>
          {row(["How many people will use it?", "কতজন ব্যবহার করবে?"], PEOPLE, people, setPeople)}
          {row(["How many branches?", "কয়টা শাখা?"], PLACES, places, setPlaces)}
          <button className="btn big gold" type="submit"><Icon name="whatsapp" size={20} weight="bold" />{t("Send and get a price", "পাঠান, দাম জানুন")}</button>
          <small>{t("WhatsApp opens with your answers in it. You get the price in writing, and you do not have to buy.", "WhatsApp খুলবে, আপনার উত্তর লেখাই থাকবে। দাম লিখে জানাব, নিতেই হবে এমন না।")}</small>
        </form>
      </div>
    </section>
  );
}
