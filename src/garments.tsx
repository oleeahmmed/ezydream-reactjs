import { Rooms, type Room } from "./company";
import { Icon } from "./icons";
import { num, t, to, type W } from "./lang";
import { chat, GARMENTS, Head, hello, screen } from "./shared";

/* The ERP for garment factories. It is not in the live demo: we show it ourselves, so every button here asks for a demo. The pictures are the real software with made-up orders. */
export const FLOOR: Room[] = [
  { key: "garments", n: 1, phone: "m1", icon: "chart", name: ["Owner", "মালিক"], says: ["What was shipped, what was sewn today, and which money is on its way.", "কত শিপমেন্ট গেল, আজ কত সেলাই হলো, কোন টাকা আসার পথে।"] },
  { key: "garments", n: 2, phone: "m2", icon: "shirt", name: ["Merchandising", "মার্চেন্ডাইজিং"], says: ["Every order of a buyer, how far it is, and what comes next.", "বায়ারের প্রতিটা অর্ডার কত দূর, এরপর কী করতে হবে।"] },
  { key: "garments", n: 3, phone: "m3", icon: "factory", name: ["Production", "প্রোডাকশন"], says: ["Each line against its target, and what is cut, sewn and packed.", "কোন লাইন টার্গেটের কত কাছে, কত পিস কাটা, সেলাই ও প্যাক হলো।"] },
  { key: "garments", n: 4, phone: "m4", icon: "check", name: ["Quality", "কোয়ালিটি"], says: ["Defects by line and by kind, and the final inspection by AQL.", "কোন লাইনে কোন ডিফেক্ট বেশি, আর AQL ধরে ফাইনাল ইন্সপেকশন।"] },
  { key: "garments", n: 5, phone: "m5", icon: "truck", name: ["Commercial", "কমার্শিয়াল"], says: ["Shipments, bank papers, and the day the money comes.", "শিপমেন্ট, ব্যাংকের কাগজ, আর কোন টাকা কবে আসবে।"] },
  { key: "garments", n: 6, phone: "m6", icon: "money", name: ["Profit", "লাভ"], says: ["The costing next to what it really cost, for each order.", "প্রতি অর্ডারে কস্টিং কত ছিল আর আসলে কত লাগল, পাশাপাশি।"] },
];
export const GarmentRooms = () => <Rooms rooms={FLOOR} note={["Real pages, with made-up orders", "সফটওয়্যারের আসল পাতা, অর্ডারগুলো বানানো"]} />;

/** One order, from the question of the buyer to the money in the bank. */
const WAY: { icon: string; name: W; steps: [W, W][] }[] = [
  { icon: "pen", name: ["Before the order", "অর্ডারের আগে"], steps: [
    [["Style", "স্টাইল"], ["Picture, colours, sizes and SMV", "ছবি, রং, সাইজ আর SMV"]], [["Costing", "কস্টিং"], ["Fabric, trims and CM, and the FOB price", "ফেব্রিক, ট্রিমস, CM মিলিয়ে FOB দাম"]], [["Samples", "স্যাম্পল"], ["Lab dip, fit, size set, PP", "ল্যাব ডিপ, ফিট, সাইজ সেট, PP"]]] },
  { icon: "package", name: ["Order and material", "অর্ডার ও মাল"], steps: [
    [["Order and TNA", "অর্ডার ও TNA"], ["The plan is made by itself, counted back from the shipment", "শিপমেন্টের তারিখ ধরে প্ল্যান নিজেই তৈরি"]], [["LC and back-to-back", "LC ও ব্যাক-টু-ব্যাক"], ["Within the limit, with the day to pay", "লিমিটের মধ্যে, পেমেন্টের তারিখসহ"]], [["Store", "স্টোর"], ["Rolls, shades and the 4 point check", "রোল, শেড আর ৪ পয়েন্ট চেক"]]] },
  { icon: "factory", name: ["On the floor", "ফ্লোরে"], steps: [
    [["Cutting", "কাটিং"], ["Marker, lay and bundle cards", "মার্কার, লে আর বান্ডিল কার্ড"]], [["Print, embroidery, wash", "প্রিন্ট, এমব্রয়ডারি, ওয়াশ"], ["What went out, and what came back", "বাইরে কত গেল, কত ফেরত এল"]], [["Sewing", "সেলাই"], ["Target and efficiency, hour by hour", "ঘণ্টায় ঘণ্টায় টার্গেট আর এফিসিয়েন্সি"]], [["Quality", "কোয়ালিটি"], ["Inline, end of line and final by AQL", "ইনলাইন, এন্ড লাইন, AQL ফাইনাল"]]] },
  { icon: "truck", name: ["Out of the gate", "গেটের বাইরে"], steps: [
    [["Packing", "প্যাকিং"], ["Finishing and cartons", "ফিনিশিং আর কার্টন"]], [["Shipment", "শিপমেন্ট"], ["Invoice and bank papers, ready to print", "ইনভয়েস আর ব্যাংকের কাগজ, প্রিন্টের জন্য তৈরি"]], [["Money and profit", "টাকা ও লাভ"], ["What came, what the bank kept, what was left", "কত এল, ব্যাংক কত কাটল, লাভ কত রইল"]]] },
];
export const Journey = () => {
  let n = 0;
  return (
    <section className="journey pale" id="way"><div className="wrap">
      <Head title={["One order, all the way, in one system", "একটা অর্ডারের পুরো পথ, এক সিস্টেমে"]} text={["Nobody types the same thing twice. What one department saves, the next one already has.", "একই তথ্য দুবার লিখতে হয় না। এক বিভাগ যা সেভ করে, পরের বিভাগ সেটা তৈরি পায়।"]} />
      <ol>{WAY.map((g) => <li key={g.name[0]}><h3><i><Icon name={g.icon} size={22} /></i>{t(g.name)}</h3><ul>{g.steps.map(([a, b]) => <li key={a[0]}><i>{num(++n)}</i><b>{t(a)}</b><span>{t(b)}</span></li>)}</ul></li>)}</ol>
    </div></section>
  );
};

/** On the first page and on the page for large companies. */
export const GarmentBand = () => (
  <section className="band"><div className="wrap"><div className="slab">
    <div><h2>{t("A garment factory?", "গার্মেন্টস ফ্যাক্টরি?")} <mark>{t("There is an ERP made for it.", "তার জন্য আলাদা ERP আছে।")}</mark></h2>
      <p>{t("Not a shop program with a new name. It speaks the language of the factory, from costing to shipment.", "দোকানের সফটওয়্যারে নাম বদলে দেওয়া না। কস্টিং থেকে শিপমেন্ট, পুরোটা ফ্যাক্টরির ভাষায় বানানো।")}</p>
      <ul>{([["Costing and TNA", "কস্টিং ও TNA"], ["LC and back-to-back", "LC ও ব্যাক-টু-ব্যাক"], ["Cutting and sewing", "কাটিং ও সেলাই"], ["AQL inspection", "AQL ইন্সপেকশন"], ["Shipment papers", "শিপমেন্টের কাগজ"], ["Profit of each order", "প্রতি অর্ডারের লাভ"]] as W[]).map((x) => <li key={x[0]}><Icon name="tick" size={15} weight="bold" />{t(x)}</li>)}</ul>
      <div className="row"><a className="btn big gold" href={chat(hello(GARMENTS))} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={20} weight="bold" />{t("I want to see the demo", "ডেমো দেখতে চাই")}</a><a className="btn big line" href={to(GARMENTS)}>{t("See what is inside", "ভিতরে কী আছে দেখুন")}<Icon name="right" size={17} /></a></div>
    </div>
    <a className="shots" data-scroll data-tilt href={to(GARMENTS)} aria-label={t("Garments ERP", "গার্মেন্টস ERP")}><img {...screen("garments", 1)} sizes="(max-width: 1080px) 92vw, 760px" width="1440" height="900" alt={t("The dashboard of a garment factory", "গার্মেন্টস ফ্যাক্টরির ড্যাশবোর্ড")} loading="lazy" decoding="async" /><img src="/sys/garments-m3-420.webp" width="420" height="909" alt="" loading="lazy" decoding="async" /></a>
  </div></div></section>
);

/** On pages with the small systems: where a large company goes. */
export const Large = () => (
  <aside className="large"><div><b>{t("Garments or a large company?", "গার্মেন্টস বা বড় কোম্পানি?")}</b><span>{t("Your ERP is not on this list. We show it ourselves, with your own work in it.", "আপনার ERP এই তালিকায় নেই। সেটা আমরা নিজে দেখাই, আপনার কাজের সাথে মিলিয়ে।")}</span></div>
    <div className="row"><a className="btn big gold" href={to(GARMENTS)}><Icon name="shirt" size={19} />{t("Garments ERP", "গার্মেন্টস ERP")}</a><a className="btn big line" href={to("erp-implementation")}><Icon name="buildings" size={19} />{t("ERP for companies", "বড় কোম্পানির ERP")}</a></div></aside>
);
