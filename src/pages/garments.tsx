import { BigTop, Phases } from "../company";
import { CLIENTS } from "../content";
import { GarmentRooms, Journey } from "../garments";
import { Icon } from "../icons";
import { num, t, to, type W } from "../lang";
import { Meet } from "../meet";
import { Fixes } from "../parts";
import { Asks, InWriting } from "../promise";

const HURTS: [W, W][] = [
  [["You hear that an order is late when the shipment is near", "অর্ডার যে পিছিয়ে, জানা যায় শিপমেন্টের আগে আগে"], ["The TNA counts back from the shipment, and shows early what is behind.", "শিপমেন্টের তারিখ ধরে TNA চলে, পিছিয়ে পড়া কাজ আগেই চোখে পড়ে।"]],
  [["Costing is in Excel, and nobody knows the real profit", "কস্টিং এক্সেলে, আসল লাভ কেউ জানে না"], ["The planned and the real cost of each order stand next to each other.", "প্রতি অর্ডারের প্ল্যান আর আসল খরচ পাশাপাশি দেখুন।"]],
  [["What a line made today is known in the evening", "কোন লাইনে কত হলো, জানা যায় সন্ধ্যায়"], ["Target, pieces and efficiency of every line, hour by hour.", "ঘণ্টায় ঘণ্টায় প্রতি লাইনের টার্গেট, পিস আর এফিসিয়েন্সি।"]],
  [["The dates of LCs and payments are kept in the head", "LC আর পেমেন্টের তারিখ মাথায় রাখতে হয়"], ["The limit of the LC, the back-to-back and the day to pay, on one page.", "LC-র লিমিট, ব্যাক-টু-ব্যাক আর পেমেন্টের দিন, এক পাতায়।"]],
];
const ASKS: { icon: string; q: W; a: W }[] = [
  { icon: "monitor", q: ["Where can I open the demo?", "ডেমোটা কোথায় খুলব?"], a: ["This one we show ourselves, because every factory works in its own way. Tell us your kind of garments and the number of lines. We show it online, at your office or at ours in Mirpur.", "এটা আমরা নিজেরাই দেখাই, কারণ একেক ফ্যাক্টরির কাজ একেক রকম। কী পোশাক বানান আর কয়টা লাইন, জানান। অনলাইনে, আপনার অফিসে বা মিরপুরে আমাদের অফিসে দেখাব।"] },
  { icon: "wallet", q: ["Are salary and attendance in it?", "বেতন আর হাজিরা কি এর ভিতরে?"], a: ["They are a separate system of ours, HR and salary. You can take both together, or only the one you need.", "ওটা আমাদের আলাদা সফটওয়্যার, HR ও বেতন। দুটো একসাথে নিতে পারেন, আবার যেটা দরকার শুধু সেটাও।"] },
  { icon: "route", q: ["Can we start with one department?", "এক বিভাগ দিয়ে শুরু করা যাবে?"], a: ["Yes. Begin with merchandising, for example, and add the store and the floor later. The data stays where it is.", "যাবে। যেমন আগে মার্চেন্ডাইজিং, পরে স্টোর আর ফ্লোর। আগের ডেটা জায়গাতেই থাকবে।"] },
  { icon: "shield", q: ["Can we choose who sees what?", "কে কোনটা দেখবে, সেটা কি ঠিক করা যায়?"], a: ["Yes, by job. The floor, the store and quality see no prices of buyers and no profit.", "যায়, পদ অনুযায়ী। ফ্লোর, স্টোর আর কোয়ালিটির লোকজন বায়ারের দাম বা লাভ দেখতে পায় না।"] },
  { icon: "wrench", q: ["Our factory has rules of its own. Can you build them?", "আমাদের নিজস্ব নিয়ম আছে, বানিয়ে দেবেন?"], a: ["Yes. We write it into the agreement, build it, show it to you, and then you check your own list.", "হ্যাঁ। চুক্তিতে লিখে নিই, বানিয়ে দেখাই, তারপর আপনি তালিকা মিলিয়ে বুঝে নেন।"] },
  { icon: "tag", q: ["What does it cost?", "খরচ কত?"], a: ["It depends on the lines, the people and what we build for you. After we have seen your work, you get the whole price in writing, before you pay.", "কয়টা লাইন, কতজন ব্যবহার করবে আর কী কী বানাতে হবে, তার উপর। কাজ দেখার পর পুরো দাম লিখে জানাই, টাকা দেওয়ার আগেই।"] },
];
const FIRST = CLIENTS.find((c) => c.work[0] === "Garment ERP")!;

/** For garment factories. We show this one ourselves, so all ways lead to the form. */
export default function Garments({ at }: { at: string }) {
  return (
    <>
      <BigTop title={["Garments ERP: from the order of the buyer to the money in the bank", "গার্মেন্টস ERP: বায়ারের অর্ডার থেকে ব্যাংকে টাকা আসা পর্যন্ত"]} text={["Merchandising, commercial, store, floor, quality and accounts work in one system. We put it in and teach your people.", "মার্চেন্ডাইজিং, কমার্শিয়াল, স্টোর, ফ্লোর, কোয়ালিটি আর হিসাব, সব এক সিস্টেমে। চালু করা আর শেখানো, দুটোই আমাদের কাজ।"]} rooms={<GarmentRooms />}>
        <a className="btn big gold" href="#meet"><Icon name="monitor" size={19} />{t("Ask for a demo", "ডেমোর সময় নিন")}</a><a className="btn big clear" href="#way">{t("See the whole way", "পুরো পথটা দেখুন")}<Icon name="down" size={16} weight="bold" /></a>
      </BigTop>
      <section className="proven"><div className="wrap"><i><img src={`/clients/${FIRST.logo}.webp`} alt="" loading="lazy" /></i><p><b>{t("This is not our first ERP for garments", "গার্মেন্টসের ERP আমাদের জন্য নতুন না")}</b>{t(`We made one for ${FIRST.name} in ${FIRST.year}.`, `${num(FIRST.year!)} সালে ${FIRST.name}-এর জন্য বানিয়েছি।`)}</p><a className="btn" href={to("clients")}>{t("All clients", "সব ক্লায়েন্ট")}<Icon name="right" size={15} /></a></div></section>
      <Fixes at={at} title={["What a garment factory loses sleep over", "যে চিন্তায় ফ্যাক্টরির ঘুম হয় না"]} pairs={HURTS} />
      <Journey /><Meet /><Phases /><InWriting at="erp" own /><Asks title={["What factories ask us", "ফ্যাক্টরি থেকে যা জানতে চান"]} list={ASKS} />
    </>
  );
}
