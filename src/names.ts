import { t, type W } from "./lang";

/** The live demo. Every system has a user with its own name, and the password is the name with 1234. */
export const DEMO = "https://erp.ezydream.com";
export const demoLink = (key: string) => `${DEMO}/?demo=${key}`;
export const password = (key: string) => `${key}1234`;

/** The systems, in the order of the menu. What the page of each one says is in systems.ts. How to add one is in the README. */
export interface Name { key: string; icon: string; name: W; /** One line for lists. */ line: W; /** Another user of the same demo who sees other pages. */ also?: [user: string, name: W] }
export const NAMES: Name[] = [
  { key: "erp", icon: "chart", name: ["Full ERP", "সম্পূর্ণ ERP"], line: ["Your whole company in one software", "পুরো কোম্পানি এক সফটওয়্যারে"] },
  { key: "crm", icon: "handshake", name: ["CRM and sales", "সেলস ও CRM"], line: ["From the first call to the paid bill", "প্রথম ফোন থেকে টাকা পাওয়া পর্যন্ত"] },
  { key: "pos", icon: "store", name: ["Shop POS", "দোকানের POS"], line: ["A fast counter for shops and super stores", "দোকান ও সুপার শপের দ্রুত কাউন্টার"] },
  { key: "fashion", icon: "shirt", name: ["Clothes and shoe shop", "কাপড় ও জুতার দোকান"], line: ["Sizes, colours, barcodes and exchange", "সাইজ, রং, বারকোড আর বদল"] },
  { key: "pharmacy", icon: "pill", name: ["Pharmacy", "ফার্মেসি"], line: ["Batches, expiry, strips and prescriptions", "ব্যাচ, মেয়াদ, পাতা আর প্রেসক্রিপশন"] },
  { key: "distribution", icon: "route", name: ["Dealers and sales reps", "ডিলার ও SR"], line: ["Orders from the market, vans and dues", "মার্কেটের অর্ডার, গাড়ি আর বাকি"], also: ["sr", ["Sales rep", "SR"]] },
  { key: "school", icon: "student", name: ["School and college", "স্কুল, কলেজ ও মাদ্রাসা"], line: ["Fees, attendance, exams and results", "বেতন, হাজিরা, পরীক্ষা আর রেজাল্ট"], also: ["teacher", ["Teacher", "শিক্ষক"]] },
  { key: "build", icon: "wall", name: ["Rod, cement and hardware", "রড, সিমেন্ট ও হার্ডওয়্যার"], line: ["Tons, bags, trucks and dues of each site", "টন, বস্তা, ট্রাক আর সাইটের বাকি"] },
  { key: "isp", icon: "wifi", name: ["Internet and dish", "ইন্টারনেট ও ডিশ"], line: ["Monthly bills, collectors and lines", "মাসের বিল, কালেক্টর আর লাইন"] },
  { key: "showroom", icon: "bike", name: ["Showroom", "মোবাইল ও বাইক শোরুম"], line: ["Installments, IMEI and warranty", "কিস্তি, IMEI আর ওয়ারেন্টি"] },
  { key: "accounting", icon: "wallet", name: ["Accounting", "হিসাব ও ভ্যাট"], line: ["Money, dues, VAT and real profit", "টাকা, বাকি, ভ্যাট আর আসল লাভ"] },
  { key: "inventory", icon: "package", name: ["Stock and purchase", "স্টক ও কেনাকাটা"], line: ["What you have, where it is, what to buy", "কী আছে, কোথায় আছে, কী কিনতে হবে"] },
  { key: "production", icon: "factory", name: ["Production", "প্রোডাকশন"], line: ["Recipes, daily work, cost and quality", "কাঁচামাল, প্রতিদিনের কাজ, খরচ ও মান"] },
  { key: "restaurant", icon: "fork", name: ["Restaurant", "রেস্টুরেন্ট"], line: ["Tables, bills and the kitchen screen", "টেবিল, বিল আর কিচেনের স্ক্রিন"] },
  { key: "hotel", icon: "bed", name: ["Hotel", "হোটেল"], line: ["Rooms, bookings, check-in and bills", "রুম, বুকিং, চেক-ইন আর বিল"] },
  { key: "hr", icon: "users", name: ["HR and payroll", "HR ও বেতন"], line: ["Attendance, leave, salary and hiring", "হাজিরা, ছুটি, বেতন আর নিয়োগ"] },
  { key: "project", icon: "kanban", name: ["Project management", "প্রজেক্ট ও কাজ"], line: ["Who does what, and by when", "কে কী করবে, কবে শেষ করবে"] },
  { key: "helpdesk", icon: "lifebuoy", name: ["Helpdesk", "কাস্টমার সাপোর্ট"], line: ["Answer every customer, on time", "সব কাস্টমারকে সময়মতো উত্তর"] },
  { key: "fleet", icon: "car", name: ["Vehicles and repairs", "গাড়ি ও মেরামত"], line: ["Cars, fuel, papers and machines", "গাড়ি, তেল, কাগজপত্র আর মেশিন"] },
];
/** The last thing a page says, above the buttons at the end. */
export const LAST: Record<string, W> = {
  "garments-erp": ["Your next order can run in it. Shall we show you how?", "পরের অর্ডারটা এক্সেলে না চালিয়ে এখানে চালাবেন? দেখিয়ে দিই।"], "erp-implementation": ["Tell us which department hurts most. We start there.", "কোন বিভাগ সবচেয়ে ভোগাচ্ছে বলুন। ওখান থেকেই শুরু করি।"],
  erp: ["Which part hurts most today? Let us start there.", "আজ সবচেয়ে ভোগাচ্ছে কোনটা? ওটা দিয়েই শুরু করি।"], crm: ["Somebody called you today. Will you remember them tomorrow?", "আজ যিনি ফোন দিলেন, কাল তাঁকে মনে থাকবে তো?"], pos: ["Shall the cash match tonight?", "আজ রাতে ক্যাশটা মিলুক, চান?"], school: ["See it with your own classes and fees", "আপনার স্কুলের ক্লাস আর বেতন বসিয়ে দেখুন"], fashion: ["Which size will be gone before Eid?", "ঈদের আগে কোন সাইজটা শেষ হয়ে যাবে, জানেন?"], pharmacy: ["Which medicine on your shelf expires next month?", "আপনার তাকের কোন ওষুধের মেয়াদ সামনের মাসে শেষ?"], distribution: ["What did your sales reps sell today?", "আজ আপনার SR-রা কত টাকার অর্ডার পেলেন?"], build: ["How much do your building sites owe you today?", "আজ কোন সাইটে কত টাকা বাকি, বলতে পারবেন?"], isp: ["Who has not paid this month and is still online?", "এই মাসে কে বিল দেয়নি, অথচ লাইন চলছে?"], showroom: ["Whose installment is late today?", "আজ কার কিস্তি দেওয়ার কথা ছিল?"], why: ["You checked us. Shall we talk now?", "যাচাই তো হলো। এবার কথা বলি?"], accounting: ["Do you know what you earned this month?", "এই মাসে কত লাভ হলো, এখন বলতে পারবেন?"], inventory: ["What is running out in your store right now?", "গুদামে এখন কোন মালটা শেষ হয়ে আসছে, জানেন?"], production: ["Shall we find out what one piece costs you?", "এক পিসের আসল খরচটা বের করে দেখি?"], restaurant: ["See it with your own menu and tables", "আপনার মেনু আর টেবিল বসিয়ে দেখুন"], hotel: ["See it with your own rooms", "আপনার রুমগুলো বসিয়ে দেখুন"], hr: ["The next salary day can be a quiet one", "সামনের বেতনের দিনটা শান্তিতে কাটুক"], project: ["What is late today? The board would tell you.", "আজ কোন কাজটা দেরি হচ্ছে, বোর্ড থাকলে জানতেন"], helpdesk: ["Who is still waiting for your answer?", "কোন কাস্টমার এখনো উত্তরের অপেক্ষায়?"], fleet: ["Which paper of your cars ends next?", "এরপর কোন গাড়ির কাগজের মেয়াদ শেষ, জানেন?"], "ai-agents": ["Who picks up your phone tonight?", "আজ রাতে আপনার ফোনটা কে ধরবে?"], websites: ["Shall we open your own shop online?", "অনলাইনে নিজের দোকানটা খুলি?"],
};
export const nameOf = (key: string) => NAMES.find((n) => n.key === key);

/** The thumbnails. Words between stars are yellow. The picture is public/art/<key>. "to" is the page when it is not the key. */
export interface Ad { key: string; to?: string; name?: W; icon?: string; head: W; ticks: [W, W, W] }
export const ADS: Ad[] = [
  { key: "erp", head: ["Your whole company, *in your hand*", "পুরো কোম্পানি এখন *আপনার হাতে*"], ticks: [["All shops on one page", "সব শাখা এক পাতায়"], ["Sales, stock, salary in one", "বিক্রি, স্টক, বেতন একসাথে"], ["See it on your phone", "ফোন থেকেই দেখুন"]] },
  { key: "pos", head: ["Put the paper book away. *Sell faster.*", "দোকানের হিসাব আর *খাতায় নয়*"], ticks: [["Scan and print the bill", "স্ক্যান করলেই বিল"], ["bKash, Nagad, card, due", "বিকাশ, নগদ, কার্ড, বাকি"], ["Works without internet", "নেট না থাকলেও চলে"]] },
  { key: "fashion", head: ["Size M in blue? *One look.*", "নীল রঙের M সাইজ আছে? *এক নজরেই*"], ticks: [["Stock by size and colour", "সাইজ ও রং ধরে স্টক"], ["Barcode stickers", "বারকোড স্টিকার প্রিন্ট"], ["Exchange in a moment", "বদল হয় এক মিনিটে"]] },
  { key: "pharmacy", head: ["Know it *before it expires*", "ওষুধের মেয়াদ শেষের *আগেই জানুন*"], ticks: [["Sell a piece, a strip or a box", "পিস, পাতা বা বক্সে বিক্রি"], ["Search by brand or generic", "ব্র্যান্ড বা জেনেরিক দিয়ে খোঁজ"], ["Order list for each company", "কোম্পানি ধরে অর্ডার লিস্ট"]] },
  { key: "distribution", head: ["The rep is in the market, *the order is with you*", "SR মার্কেটে, *অর্ডার আপনার হাতে*"], ticks: [["Orders from the phone", "ফোন থেকেই অর্ডার"], ["What each shop owes", "কোন দোকানে কত বাকি"], ["Targets and commission", "টার্গেট ও কমিশন"]] },
  { key: "school", head: ["Your whole school, *without paper books*", "পুরো স্কুল চলবে *খাতা ছাড়াই*"], ticks: [["See who has not paid", "কার বেতন বাকি, এক নজরে"], ["Results and GPA by themselves", "রেজাল্ট ও GPA নিজেই তৈরি"], ["Parents see it on the phone", "অভিভাবক ফোনেই সব দেখেন"]] },
  { key: "build", head: ["Buy by the ton, *sell by the piece*", "টনে কিনুন, *পিসে বেচুন*"], ticks: [["The price of today for all", "আজকের দাম এক জায়গায়"], ["What each site owes", "কোন সাইটে কত বাকি"], ["Rod weight without a table", "রডের ওজন নিজেই হিসাব"]] },
  { key: "isp", head: ["Not paid? *The line stops by itself*", "বিল বাকি? *লাইন নিজেই বন্ধ*"], ticks: [["Bills are made every month", "প্রতি মাসের বিল নিজেই তৈরি"], ["Collectors use their phone", "কালেক্টর ফোনেই টাকা তোলে"], ["Paid, and the line is on", "টাকা দিলেই লাইন চালু"]] },
  { key: "showroom", head: ["Installments, *none forgotten*", "কার কিস্তি কবে, *এক নজরে*"], ticks: [["IMEI and chassis numbers", "IMEI ও চেসিস নম্বর ধরে স্টক"], ["Warranty and service", "ওয়ারেন্টি ও সার্ভিস"], ["Registration papers of bikes", "বাইকের রেজিস্ট্রেশনের কাগজ"]] },
  { key: "accounting", head: ["What did you *really earn* this month?", "মাস শেষে আসল *লাভ কত?*"], ticks: [["Profit is ready every day", "লাভ-ক্ষতি প্রতিদিন তৈরি"], ["See who has to pay you", "কে কত বাকি, এক নজরে"], ["VAT and Mushak forms", "ভ্যাট ও মূসক ফর্ম"]] },
  { key: "inventory", head: ["What is in the store? *Look at your phone.*", "গুদামে কী আছে, *ফোনেই দেখুন*"], ticks: [["Warning when stock is low", "মাল কমলে আগেই জানাবে"], ["Expiry dates and batches", "মেয়াদ ও ব্যাচের হিসাব"], ["Orders to suppliers", "সাপ্লায়ারের অর্ডার"]] },
  { key: "production", head: ["What does *one piece cost* you?", "এক পিস বানাতে *খরচ কত?*"], ticks: [["Real cost of each product", "প্রতি পণ্যের আসল খরচ"], ["See what is missing first", "কী কম আছে আগেই জানুন"], ["Quality checks", "প্রতি ধাপে মান যাচাই"]] },
  { key: "hr", head: ["The salary sheet *makes itself*", "বেতন শিট এখন *নিজেই তৈরি*"], ticks: [["Fingerprint or phone", "ফিঙ্গারপ্রিন্ট বা ফোনে হাজিরা"], ["Leave without paper", "কাগজ ছাড়াই ছুটির আবেদন"], ["Payslips and advances", "পে-স্লিপ ও অগ্রিমের হিসাব"]] },
  { key: "crm", head: ["Never *forget a customer* again", "কাস্টমার আর *ভুলে যাবেন না*"], ticks: [["Who to call today", "আজ কাকে ফোন দিতে হবে"], ["Quote to order in one click", "কোটেশন থেকে অর্ডার এক ক্লিকে"], ["Dealers and their dues", "ডিলার ও তাদের বাকি"]] },
  { key: "restaurant", head: ["Order at the table, *already in the kitchen*", "অর্ডার টেবিলে, *সাথে সাথে কিচেনে*"], ticks: [["Orders from the phone", "ফোন দিয়েই অর্ডার"], ["A screen for the cook", "শেফের জন্য কিচেন স্ক্রিন"], ["Split the bill", "বিল ভাগ করা যায়"]] },
  { key: "hotel", head: ["Which room is free? *One look.*", "কোন রুম খালি, *এক নজরে*"], ticks: [["Book on the calendar", "ক্যালেন্ডারে বুকিং"], ["No double booking", "এক রুম দুইজনকে নয়"], ["Food goes to the room bill", "খাবারের বিল রুমের বিলে"]] },
  { key: "project", head: ["Who does what, *on one board*", "কে কী করছে, *সব এক বোর্ডে*"], ticks: [["A person and date per task", "প্রতি কাজের লোক ও তারিখ"], ["Late work shows early", "দেরি হলে আগেই দেখাবে"], ["Files stay with the task", "ফাইল কাজের সাথেই থাকে"]] },
  { key: "helpdesk", head: ["*No complaint* gets lost", "একটা অভিযোগও *হারাবে না*"], ticks: [["A number for each complaint", "প্রতি অভিযোগের নম্বর"], ["Time limits", "উত্তরের সময় বাঁধা"], ["Customers follow it by link", "কাস্টমার লিংকে দেখতে পারে"]] },
  { key: "fleet", head: ["Know *before the papers end*", "গাড়ির কাগজ শেষের *আগেই জানুন*"], ticks: [["Fitness, tax token, insurance", "ফিটনেস, ট্যাক্স টোকেন, বিমা"], ["Fuel and service cost", "তেল ও সার্ভিসের খরচ"], ["Repair list for machines", "মেশিন মেরামতের তালিকা"]] },
  { key: "agents", to: "ai-agents", name: ["AI agents", "AI এজেন্ট"], icon: "headset", head: ["AI *picks up* your phone", "কাস্টমারের ফোন *ধরবে AI*"], ticks: [["Talks and takes the order", "কথা বলে অর্ডার নেয়"], ["Looks at your stock", "স্টক দেখে উত্তর দেয়"], ["Passes the call to you", "দরকারে কল আপনাকে দেয়"]] },
  { key: "web", to: "websites", name: ["Websites and online shops", "ওয়েবসাইট ও অনলাইন শপ"], icon: "globe", head: ["Open your *shop online*", "অনলাইনে *দোকান খুলুন*"], ticks: [["Quick on a phone", "ফোনে দ্রুত খোলে"], ["Basket and payment", "কার্ট ও পেমেন্ট"], ["Orders go into your ERP", "অর্ডার সরাসরি ERP-তে"]] },
];
export const adOf = (key: string) => ADS.find((a) => a.key === key || a.to === key);
export const adName = (a: Ad) => t(a.name ?? nameOf(a.key)!.name);
export const adIcon = (a: Ad) => a.icon ?? nameOf(a.key)!.icon;
