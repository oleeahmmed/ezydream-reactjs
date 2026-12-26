import type { ComponentType } from "react";
import { BUYERS, buyerOf } from "./buyers";
import type { W } from "./lang";
import { nameOf, NAMES } from "./names";

type Page = Promise<{ default: ComponentType<{ at: string }> }>;
/** Every page: what Google and WhatsApp show, and the code for it. A device only gets the code of the page it opens. "art" is the picture for sharing. */
export const ROUTES: Record<string, { title: W; text: W; art?: string; load: () => Page }> = {
  "": { title: ["EzyDream: school, POS, ERP, accounting and HR software in Bangladesh", "EzyDream: স্কুল, POS, ERP, হিসাব ও HR সফটওয়্যার, বাংলাদেশ"], text: ["Software for shops, showrooms, rod and cement, internet, schools and factories. Own office in Dhaka since 2015, a written agreement and 24-hour support. Open the free demo.", "দোকান, শোরুম, রড-সিমেন্ট, ইন্টারনেট, স্কুল ও ফ্যাক্টরির সফটওয়্যার। ২০১৫ থেকে ঢাকায় নিজস্ব অফিস, লিখিত চুক্তি, ২৪ ঘণ্টা সাপোর্ট। ফ্রি ডেমো চালিয়ে দেখুন।"], load: () => import("./pages/home") },
  software: { title: ["All business software | EzyDream", "সব ব্যবসার সফটওয়্যার | EzyDream"], text: [`${NAMES.length} systems that work together: ${NAMES.map((n) => n.name[0]).join(", ")}.`, `${NAMES.length}টা সফটওয়্যার একসাথে চলে: ${NAMES.map((n) => n.name[1]).join(", ")}।`], load: () => import("./pages/software") },
  demo: { title: ["Free live demo | EzyDream", "ফ্রি লাইভ ডেমো | EzyDream"], text: ["Open the ERP, POS, accounting, hotel and restaurant software with one click. No account needed.", "ERP, POS, হিসাব, হোটেল ও রেস্টুরেন্ট সফটওয়্যার এক ক্লিকে খুলে দেখুন। অ্যাকাউন্ট লাগে না।"], load: () => import("./pages/demo") },
  "ai-agents": { title: ["AI that answers your phone | EzyDream", "কাস্টমারের ফোন ধরবে AI | EzyDream"], text: ["AI that talks to your customers, looks at your stock and writes the order.", "কাস্টমারের সাথে কথা বলে, স্টক দেখে, অর্ডার লিখে রাখে।"], art: "agents", load: () => import("./pages/agents") },
  websites: { title: ["Websites and online shops | EzyDream", "ওয়েবসাইট ও অনলাইন শপ | EzyDream"], text: ["Websites and online shops that we made, and software that is built for one company.", "আমাদের বানানো ওয়েবসাইট ও অনলাইন শপ, আর আপনার কোম্পানির মতো সফটওয়্যার।"], art: "web", load: () => import("./pages/websites") },
  clients: { title: ["Our clients | EzyDream", "আমাদের ক্লায়েন্ট | EzyDream"], text: ["Companies in Bangladesh, India, Saudi Arabia, Vietnam and the Netherlands use our software.", "বাংলাদেশ, ভারত, সৌদি আরব, ভিয়েতনাম ও নেদারল্যান্ডসের কোম্পানি আমাদের সফটওয়্যার ব্যবহার করে।"], load: () => import("./pages/clients") },
  about: { title: ["About us | EzyDream Limited, Dhaka", "আমাদের কথা | EzyDream Limited, ঢাকা"], text: ["Who we are, what we made since 2015, and how we work with you.", "আমরা কারা, ২০১৫ সাল থেকে কী বানিয়েছি, কীভাবে কাজ করি।"], load: () => import("./pages/about") },
  contact: { title: ["Contact | EzyDream", "যোগাযোগ | EzyDream"], text: ["Write on WhatsApp, call or visit us in Mirpur, Dhaka. The demo is free.", "WhatsApp করুন, ফোন দিন বা মিরপুরের অফিসে আসুন। ডেমো ফ্রি।"], load: () => import("./pages/contact") },
  why: { title: ["Do not buy software from an ad alone | EzyDream", "শুধু বিজ্ঞাপন দেখে সফটওয়্যার কিনবেন না | EzyDream"], text: ["Five questions to ask any software company before you pay, with our own answers: office, agreement, support, old data.", "টাকা দেওয়ার আগে যেকোনো সফটওয়্যার কোম্পানিকে এই পাঁচটা প্রশ্ন করুন। আমাদের উত্তরও সাথে আছে: অফিস, চুক্তি, সাপোর্ট, পুরোনো ডেটা।"], art: "why", load: () => import("./pages/why") },
  terms: { title: ["Terms and conditions | EzyDream", "শর্তাবলি | EzyDream"], text: ["The rules for this website, the live demo and our work.", "এই ওয়েবসাইট, ডেমো ও আমাদের কাজের নিয়ম।"], load: () => import("./pages/terms") },
  privacy: { title: ["Privacy | EzyDream", "গোপনীয়তা | EzyDream"], text: ["What we know about you when you use this website, and what we do with it.", "এই ওয়েবসাইট ব্যবহার করলে আমরা আপনার কী জানি, আর তা দিয়ে কী করি।"], load: () => import("./pages/privacy") },
  refund: { title: ["Refund and cancelling | EzyDream", "টাকা ফেরত ও বাতিল | EzyDream"], text: ["What happens when you change your mind, before and after the work has started.", "কাজ শুরুর আগে বা পরে মত বদলালে কী হবে।"], load: () => import("./pages/refund") },
  pricing: { title: ["Price | EzyDream", "দাম | EzyDream"], text: ["You pay only for the parts you use. Pick them and get the price in writing.", "যা চালাবেন শুধু তার দাম। কোনগুলো লাগবে বেছে দিন, দাম লিখে জানাব।"], load: () => import("./pages/pricing") },
  faq: { title: ["Questions and answers | EzyDream", "প্রশ্ন ও উত্তর | EzyDream"], text: ["Price, time, training, internet, data and support: short answers.", "দাম, সময়, ট্রেনিং, নেট, ডেটা ও সাপোর্ট নিয়ে সোজা উত্তর।"], load: () => import("./pages/faq") },
  support: { title: ["Support | EzyDream", "সাপোর্ট | EzyDream"], text: ["How to reach us when something does not work, and what to write.", "কিছু কাজ না করলে কীভাবে জানাবেন, কী লিখবেন।"], load: () => import("./pages/support") },
  ...Object.fromEntries(NAMES.map((s) => [s.key, { title: [`${s.name[0]} software in Bangladesh | EzyDream`, `${s.name[1]} সফটওয়্যার | EzyDream`] as W, text: [`${s.line[0]}. Take only the features you need, we build what is missing. Free demo.`, `${s.line[1]}। যতটুকু দরকার ততটুকুই নিন, যা নেই বানিয়ে দেব। ফ্রি ডেমো চালিয়ে দেখুন।`] as W, art: s.key, load: () => import("./pages/system") }])),
  ...Object.fromEntries(BUYERS.map((b) => [`for-${b.key}`, { title: [`Software for: ${b.name[0]} | EzyDream`, `${b.name[1]}: আপনার সফটওয়্যার | EzyDream`] as W, text: b.text, art: b.use[0], load: () => import("./pages/buyer") }])),
};
/** /en/crm is the page "crm" in English. */
export const isEnglish = (path: string) => /^\/en(\/|\.html|$)/.test(path);
export const pageAt = (path: string) => { const at = path.replace(/^\/en(?=\/|\.html|$)/, "").replace(/^\/+|(\.html)?\/*$/g, "").replace(/^index$/, ""); return at in ROUTES ? at : ""; };
/** The file in src/pages that draws it. */
export const codeOf = (at: string) => (nameOf(at) ? "system" : buyerOf(at) ? "buyer" : { "": "home", "ai-agents": "agents" }[at] ?? at);
