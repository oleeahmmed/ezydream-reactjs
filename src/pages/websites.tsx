import { Icon } from "../icons";
import { t, type W } from "../lang";
import { adOf } from "../names";
import { Sites } from "../parts";
import { Head } from "../shared";
import { InWriting } from "../promise";
import { Build, Talk } from "../talk";
import { Top } from "../top";

const KINDS: { icon: string; name: W; text: W }[] = [
  { icon: "globe", name: ["Company website", "কোম্পানির ওয়েবসাইট"], text: ["Who you are, what you sell and how to reach you. Quick to open on a phone.", "আপনি কে, কী বিক্রি করেন, কীভাবে যোগাযোগ করবে। ফোনে দ্রুত খোলে।"] },
  { icon: "cart", name: ["Online shop", "অনলাইন শপ"], text: ["Products, basket, delivery and payment. The orders can go into your ERP.", "পণ্য, কার্ট, ডেলিভারি ও পেমেন্ট। অর্ডার সরাসরি আপনার ERP-তে যেতে পারে।"] },
  { icon: "student", name: ["School and office site", "স্কুল ও অফিসের সাইট"], text: ["Notices, teachers, forms and results that you change yourself.", "নোটিশ, শিক্ষক, ফর্ম ও রেজাল্ট, নিজেরাই বদলাতে পারবেন।"] },
  { icon: "wrench", name: ["Custom software", "নিজের মতো সফটওয়্যার"], text: ["Your work is different? Tell us the problem. We build what is missing.", "আপনার কাজ আলাদা? সমস্যাটা বলুন, আমরা বানিয়ে দেব।"] },
];
export default function Websites() {
  return <><Top at="websites" kind={["Websites and online shops", "ওয়েবসাইট ও অনলাইন শপ"]} icon="globe" title={adOf("web")!.head} text={["A website that is quick on a phone, shows what you sell and brings you orders.", "এমন ওয়েবসাইট যা ফোনে দ্রুত খোলে, আপনার পণ্য দেখায় আর অর্ডার নিয়ে আসে।"]} picture="web" /><Talk at="websites" /><Sites /><section className="pale"><div className="wrap"><Head title={["What we can make for you", "আপনার জন্য যা বানাতে পারি"]} text={["Tell us what it should do. We build it.", "কী দরকার বলুন, আমরা বানিয়ে দেব।"]} /><ul className="ruled services">{KINDS.map((k) => <li key={k.name[0]}><Icon name={k.icon} size={22} /><b>{t(k.name)}</b><span>{t(k.text)}</span></li>)}</ul></div></section><InWriting at="websites" /><Build at="websites" /></>;
}
