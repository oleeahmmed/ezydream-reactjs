import { Icon } from "../icons";
import { Sites } from "../parts";
import { Head } from "../shared";

const KINDS = [
  { icon: "globe", name: "Company website", text: "Who you are, what you sell and how to reach you. Quick to open on a phone." },
  { icon: "cart", name: "Online shop", text: "Products, basket, delivery and payment. The orders can go into your ERP." },
  { icon: "users", name: "School and office site", text: "Notices, teachers, forms and results that you change yourself." },
  { icon: "wrench", name: "Custom software", text: "Your work is different? Tell us the problem. We build what is missing." },
];
export default function Websites() {
  return <><Sites big /><section className="pale"><div className="wrap"><Head title="What we can make for you" text="Tell us what it should do. We build it." /><ul className="ruled services four">{KINDS.map((k) => <li key={k.name}><Icon name={k.icon} size={22} /><b>{k.name}</b><span>{k.text}</span></li>)}</ul></div></section></>;
}
