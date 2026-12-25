import type { W } from "./lang";

export const CONTACT = {
  phones: ["+880 1711-757385", "+880 1953-664967"], mail: "info@ezydream.com", support: "support@ezydream.com", whatsapp: "8801711757385",
  street: ["FIZ Tower (Ground Floor), Plot 12, Road 01", "FIZ টাওয়ার (নিচতলা), প্লট ১২, রোড ০১"] as W, area: ["Section 7, Mirpur I/A, Dhaka 1216", "সেকশন ৭, মিরপুর আই/এ, ঢাকা ১২১৬"] as W, map: "https://www.google.com/maps/search/?api=1&query=FIZ+Tower+Mirpur+Dhaka+1216",
  hours: [[["Monday to Friday", "সোম থেকে শুক্র"], ["9:00 to 18:00", "সকাল ৯টা থেকে সন্ধ্যা ৬টা"]], [["Saturday", "শনিবার"], ["10:00 to 14:00", "সকাল ১০টা থেকে দুপুর ২টা"]]] as [W, W][],
};

/** Pictures behind the list of all parts: public/sys. */
export const WALL = [["inventory-1", "helpdesk-1", "accounting-1", "hotel-2"], ["crm-3", "project-1", "hr-1", "restaurant-2"], ["production-3", "erp-3", "hr-2", "production-1"]];

/** Every part of the ERP: icon, name, what it is for, and its page. */
export const APPS: { group: W; list: [string, W, W, string?][] }[] = [
  { group: ["Sell", "বিক্রি"], list: [
    ["store", ["Shop counter", "দোকানের কাউন্টার"], ["Bills, barcode, payments", "বিল, বারকোড, টাকা নেওয়া"], "pos"], ["handshake", ["Sales", "সেলস"], ["Customers, quotes, orders", "কাস্টমার, কোটেশন, অর্ডার"], "crm"], ["truck", ["Dealer orders", "ডিলার অর্ডার"], ["Dealers order by themselves", "ডিলার নিজেই অর্ডার দেয়"], "crm"], ["globe", ["Website and shop", "ওয়েবসাইট ও শপ"], ["Sell online", "অনলাইনে বিক্রি"], "websites"],
    ["mail", ["Email marketing", "ইমেইল মার্কেটিং"], ["Send offers to customers", "কাস্টমারকে অফার পাঠান"]], ["repeat", ["Subscriptions", "সাবস্ক্রিপশন"], ["Bill every month", "প্রতি মাসের বিল"], "crm"], ["lifebuoy", ["Helpdesk", "সাপোর্ট"], ["Customer complaints", "কাস্টমারের অভিযোগ"], "helpdesk"]] },
  { group: ["Stock and factory", "স্টক ও ফ্যাক্টরি"], list: [
    ["package", ["Stock", "স্টক"], ["What you have, and where", "কী আছে, কোথায় আছে"], "inventory"], ["cart", ["Purchase", "কেনাকাটা"], ["Buy from suppliers", "সাপ্লায়ার থেকে কেনা"], "inventory"], ["factory", ["Factory", "ফ্যাক্টরি"], ["Recipes and daily work", "ফর্মুলা ও প্রতিদিনের কাজ"], "production"], ["check", ["Quality", "মান যাচাই"], ["Check before you send", "পাঠানোর আগে দেখা"], "production"],
    ["clipboard", ["Requests", "চাহিদা"], ["Shops ask for goods", "দোকান মাল চায়"], "inventory"], ["wrench", ["Repairs", "মেরামত"], ["Keep machines running", "মেশিন সচল রাখা"], "fleet"], ["car", ["Vehicles", "গাড়ি"], ["Fuel, trips and papers", "তেল, ট্রিপ ও কাগজ"], "fleet"]] },
  { group: ["Money and staff", "টাকা ও কর্মী"], list: [
    ["wallet", ["Accounts", "হিসাব"], ["Bills, cash and bank", "বিল, ক্যাশ ও ব্যাংক"], "accounting"], ["percent", ["VAT", "ভ্যাট"], ["Mushak forms", "মূসক ফর্ম"], "accounting"], ["users", ["Staff", "কর্মী"], ["Names, jobs and leave", "নাম, পদ ও ছুটি"], "hr"], ["money", ["Salary", "বেতন"], ["Salary sheet and advance", "বেতন শিট ও অগ্রিম"], "hr"],
    ["fingerprint", ["Attendance", "হাজিরা"], ["Fingerprint or phone", "ফিঙ্গারপ্রিন্ট বা ফোন"], "hr"], ["userplus", ["Hiring", "নিয়োগ"], ["From advert to first day", "বিজ্ঞপ্তি থেকে প্রথম দিন"], "hr"]] },
  { group: ["Office and more", "অফিস ও অন্যান্য"], list: [
    ["chart", ["Dashboard", "ড্যাশবোর্ড"], ["All shops on one page", "সব দোকান এক পাতায়"], "erp"], ["kanban", ["Projects", "প্রজেক্ট"], ["Who does what, by when", "কে কী করবে, কবে"], "project"], ["folder", ["Documents", "কাগজপত্র"], ["Papers in one safe place", "সব কাগজ নিরাপদ জায়গায়"]], ["pen", ["Sign", "ডিজিটাল সই"], ["Sign papers on the phone", "ফোনেই কাগজে সই"]],
    ["pot", ["Kitchen screen", "কিচেন স্ক্রিন"], ["Orders for the cook", "শেফের কাছে অর্ডার"], "restaurant"], ["bed", ["Hotel rooms", "হোটেল রুম"], ["Booking and check-in", "বুকিং ও চেক-ইন"], "hotel"]] },
];

/** The sample call. "fills" says which line of the order is written at that moment. */
export type Line = { who: "agent" | "caller" | "system"; text: W; ms: number; fills?: number };
export const CALL: Line[] = [
  { who: "agent", text: ["Good morning, Fresh Bakery. How can I help you?", "আসসালামু আলাইকুম, ফ্রেশ বেকারি। কীভাবে সাহায্য করতে পারি?"], ms: 2900 },
  { who: "caller", text: ["Hi, this is Rina from North Road Cafe. I need 40 milk breads tomorrow.", "আমি রিনা, নর্থ রোড ক্যাফে থেকে। কাল ৪০টা মিল্ক ব্রেড লাগবে।"], ms: 3900, fills: 2 },
  { who: "system", text: ["Looked at the stock: 92 milk breads", "স্টক দেখা হলো: ৯২টা মিল্ক ব্রেড"], ms: 1500, fills: 3 },
  { who: "agent", text: ["Yes, we have them. 40 milk breads are 3,000 taka. When do you need them?", "জি, আছে। ৪০টা মিল্ক ব্রেড ৩,০০০ টাকা। কখন লাগবে?"], ms: 4100 },
  { who: "caller", text: ["Before 8 in the morning. I will pay by bKash.", "সকাল ৮টার আগে। বিকাশে টাকা দেব।"], ms: 3000, fills: 5 },
  { who: "system", text: ["Order saved", "অর্ডার সেভ হলো"], ms: 1500, fills: 6 },
  { who: "agent", text: ["Done. Your order is saved. Thank you, Rina.", "হয়ে গেছে, অর্ডার লিখে রাখলাম। ধন্যবাদ, রিনা।"], ms: 3300 },
];
export const ORDER: [W, W][] = [[["Customer", "কাস্টমার"], ["North Road Cafe", "নর্থ রোড ক্যাফে"]], [["Product", "পণ্য"], ["Milk bread, 40 pcs", "মিল্ক ব্রেড, ৪০ পিস"]], [["Total", "মোট"], ["Tk 3,000.00", "৩,০০০ টাকা"]], [["Delivery", "ডেলিভারি"], ["Tomorrow, before 8:00", "কাল সকাল ৮টার আগে"]], [["Payment", "পেমেন্ট"], ["bKash", "বিকাশ"]]];

export const HELPERS: { icon: string; job: W; does: W; you: W }[] = [
  { icon: "phone", job: ["Answer phone calls", "ফোন ধরা"], does: ["Talks to the customer and takes the order.", "কাস্টমারের সাথে কথা বলে অর্ডার নেয়।"], you: ["Pack the goods", "মাল প্যাক করেন"] },
  { icon: "receipt", job: ["Type in supplier bills", "সাপ্লায়ারের বিল তোলা"], does: ["Reads a photo of the bill and fills in the form.", "বিলের ছবি পড়ে ফর্ম পূরণ করে।"], you: ["Check and save", "দেখে সেভ করেন"] },
  { icon: "chat", job: ["Reply on WhatsApp and Messenger", "WhatsApp ও Messenger-এ উত্তর"], does: ["Tells people the price, the stock and the delivery day.", "দাম, স্টক আর ডেলিভারির দিন জানায়।"], you: ["Join any chat you want", "চাইলে যেকোনো চ্যাটে ঢোকেন"] },
  { icon: "handshake", job: ["Call back old customers", "পুরোনো কাস্টমার ফেরানো"], does: ["Finds who you forgot and writes a message for them.", "কাকে ভুলে গেছেন খুঁজে মেসেজ লেখে।"], you: ["Read and send", "পড়ে পাঠান"] },
  { icon: "chart", job: ["Find a number", "হিসাব খুঁজে দেওয়া"], does: ["Ask it: which shop sold less this week?", "জিজ্ঞেস করুন: এই সপ্তাহে কোন দোকানে কম বিক্রি?"], you: ["Just ask", "শুধু জিজ্ঞেস করেন"] },
  { icon: "lifebuoy", job: ["Sort complaints", "অভিযোগ ভাগ করা"], does: ["Reads the complaint and gives it to the right person.", "অভিযোগ পড়ে ঠিক লোকের কাছে দেয়।"], you: ["Solve it", "সমাধান করেন"] },
];

export const SITES: { key: string; name: string; url: string; text: W }[] = [
  { key: "fresh", name: "Amar Fresh", url: "https://www.amarfreshbd.com/", text: ["An online shop for nuts and dry food.", "বাদাম ও শুকনো খাবারের অনলাইন শপ।"] },
  { key: "ns", name: "NS Safety Tools", url: "https://nssafetytools.com/", text: ["A website for a maker of fire safety tools.", "ফায়ার সেফটি পণ্যের কোম্পানির ওয়েবসাইট।"] },
  { key: "rvcbs", name: "Riverview Cantonment Board School", url: "https://rvcbs.edu.bd/teachers/", text: ["A school website with teachers and notices.", "শিক্ষক ও নোটিশসহ স্কুলের ওয়েবসাইট।"] },
];

const SAUDI: W = ["Saudi Arabia", "সৌদি আরব"], INDIA: W = ["India", "ভারত"], VIETNAM: W = ["Vietnam", "ভিয়েতনাম"], DUTCH: W = ["Netherlands", "নেদারল্যান্ডস"];
export interface Client { name: string; work: W; place?: W; year?: string; logo: string; tall?: boolean }
export const CLIENTS: Client[] = [
  { name: "LSI Industries Ltd", work: ["Industrial ERP", "ইন্ডাস্ট্রি ERP"], year: "2015", logo: "lsi" },
  { name: "Karupannya Rangpur Ltd", work: ["Garment ERP", "গার্মেন্টস ERP"], year: "2016", logo: "karupanya-rangpur-ltd", tall: true },
  { name: "Womens World", work: ["Retail POS and CRM", "দোকানের POS ও CRM"], year: "2017", logo: "womens-world", tall: true },
  { name: "Ejabiah", place: SAUDI, work: ["Construction ERP", "কনস্ট্রাকশন ERP"], year: "2018", logo: "ejabiah-saudi", tall: true },
  { name: "BPDB", work: ["Billing", "বিলিং"], year: "2019", logo: "bpdb", tall: true },
  { name: "Laptop Rental", place: INDIA, work: ["Rental software", "ভাড়ার সফটওয়্যার"], year: "2020", logo: "laptop-rentan-india" },
  { name: "Macbook Rental", place: INDIA, work: ["Rental software", "ভাড়ার সফটওয়্যার"], year: "2021", logo: "macbookonrentindia", tall: true },
  { name: "Mesh Work Space", place: VIETNAM, work: ["Desk booking", "ডেস্ক বুকিং"], year: "2022", logo: "meshvietnam", tall: true },
  { name: "Botflow", place: DUTCH, work: ["AI agents", "AI এজেন্ট"], year: "2023", logo: "botflow" },
  { name: "Artisan Ceramics Ltd", work: ["Production ERP", "প্রোডাকশন ERP"], logo: "artisan-ceramics" },
  { name: "Cherry Button Ltd", work: ["Manufacturing ERP", "ম্যানুফ্যাকচারিং ERP"], logo: "cherrybutton", tall: true },
  { name: "Dtech Corp Ltd", work: ["Data software", "ডেটা সফটওয়্যার"], logo: "dtech" },
  { name: "JR Recycling Solutions Ltd", work: ["Recycling software", "রিসাইক্লিং সফটওয়্যার"], logo: "jrrecycle" },
  { name: "Nafisa Cattle House", work: ["Farm software", "খামারের সফটওয়্যার"], logo: "nafisa-cattle", tall: true },
  { name: "SCS Express", work: ["Courier software", "কুরিয়ার সফটওয়্যার"], logo: "scsexp", tall: true },
  { name: "Lexunion", work: ["Law office software", "ল অফিস সফটওয়্যার"], logo: "lexunion", tall: true },
];

export const STEPS: { name: W; text: W }[] = [
  { name: ["We visit you", "আমরা আপনার কাছে যাই"], text: ["We sit with your people and see how you work now.", "আপনার লোকের সাথে বসে দেখি এখন কাজ কীভাবে চলে।"] },
  { name: ["You try it", "আপনি চালিয়ে দেখেন"], text: ["We put your products and prices in. You tell us what to change.", "আপনার পণ্য আর দাম বসিয়ে দিই। কী বদলাতে হবে আপনি বলেন।"] },
  { name: ["We start", "কাজ শুরু"], text: ["We bring your data from Excel or the old software, and teach your staff.", "এক্সেল বা পুরোনো সফটওয়্যার থেকে ডেটা আনি, কর্মীদের শেখাই।"] },
  { name: ["We stay with you", "সব সময় পাশে"], text: ["You call, we answer. We fix problems and add new things.", "ফোন দিলে আমরা ধরি। সমস্যা ঠিক করি, নতুন জিনিস যোগ করি।"] },
];

export const LEADERS: { name: string; role: W }[] = [
  { name: "Shaikh Ferdous", role: ["Founder and Chairman", "প্রতিষ্ঠাতা ও চেয়ারম্যান"] }, { name: "Hasan Molla", role: ["Managing Director", "ব্যবস্থাপনা পরিচালক"] }, { name: "Olee Ahmmed", role: ["Director, products and innovation", "পরিচালক, প্রোডাক্ট ও উদ্ভাবন"] }, { name: "Muhammad Mahmudul Hoq FCA", role: ["Consultant, accounts and tax", "পরামর্শক, হিসাব ও কর"] },
];
export const TEAM: { group: W; people: [string, W][] }[] = [
  { group: ["Software", "সফটওয়্যার"], people: [["Md. Ariful Hoque", ["ERP specialist and server engineer", "ERP বিশেষজ্ঞ ও সার্ভার ইঞ্জিনিয়ার"]], ["Muhammad Fahim", ["Full stack developer, finance and accounting", "ফুল স্ট্যাক ডেভেলপার, ফাইন্যান্স ও হিসাব"]], ["Hujaifa Bashar", ["Software engineer, HRM and payroll", "সফটওয়্যার ইঞ্জিনিয়ার, HR ও বেতন"]], ["Kazi Atik Foysal", ["Frontend developer", "ফ্রন্টএন্ড ডেভেলপার"]], ["Sabiha Ohi", ["Web developer, Node.js", "ওয়েব ডেভেলপার, Node.js"]], ["Jahidul Hasan", ["Server engineer", "সার্ভার ইঞ্জিনিয়ার"]]] },
  { group: ["Design, testing and support", "ডিজাইন, টেস্ট ও সাপোর্ট"], people: [["Abia Zabran", ["UI/UX designer", "UI/UX ডিজাইনার"]], ["Sabbir Hossain", ["Graphics designer", "গ্রাফিক ডিজাইনার"]], ["Rakibul Hasan", ["Software quality tester", "সফটওয়্যার টেস্টার"]], ["Rakib Hasan Rafi", ["Web research and automation", "ওয়েব রিসার্চ ও অটোমেশন"]], ["Kazi Humira Haque", ["Support officer, digital media", "সাপোর্ট অফিসার, ডিজিটাল মিডিয়া"]]] },
];

export const QUESTIONS: { q: W; a: W }[] = [
  { q: ["What does it cost?", "দাম কত?"], a: ["It depends on which parts you take and how many people will use it. Tell us about your business and you get a written offer. Seeing the demo costs nothing.", "কোন কোন অংশ নেবেন আর কতজন ব্যবহার করবেন, তার উপর নির্ভর করে। আপনার ব্যবসার কথা বলুন, আমরা লিখিত অফার দেব। ডেমো দেখতে কোনো টাকা লাগে না।"] },
  { q: ["Do I have to take the whole ERP?", "পুরো ERP কি নিতেই হবে?"], a: ["No. Start with one part, such as the shop counter or salary. Add the others later, and your data stays where it is.", "না। একটা অংশ দিয়ে শুরু করুন, যেমন দোকানের কাউন্টার বা বেতন। পরে বাকিগুলো যোগ করবেন, ডেটা আগের জায়গাতেই থাকবে।"] },
  { q: ["How long does it take?", "চালু করতে কত দিন লাগে?"], a: ["It depends on the size. A big ERP for a whole company takes 3 to 12 months. We go part by part, so you start using the first part early.", "কোম্পানি কত বড় তার উপর। পুরো কোম্পানির বড় ERP-তে ৩ থেকে ১২ মাস লাগে। আমরা এক এক অংশ করে এগোই, তাই প্রথম অংশ আগেই ব্যবহার শুরু করতে পারবেন।"] },
  { q: ["My staff do not know computers well. Can they use it?", "আমার কর্মীরা কম্পিউটার কম জানে, পারবে তো?"], a: ["We teach them. Setup and basic training are part of every project, and each person learns only what they need for their job.", "আমরা শিখিয়ে দেব। প্রতি প্রজেক্টে সেটআপ ও ট্রেনিং থাকে, আর যার যতটুকু কাজ সে ততটুকুই শেখে।"] },
  { q: ["We already use other software. Can they work together?", "আমাদের অন্য সফটওয়্যার আছে, একসাথে চলবে?"], a: ["Yes. We can connect it to your accounts software, your website, your payment service and your fingerprint machine.", "হ্যাঁ। আপনার হিসাবের সফটওয়্যার, ওয়েবসাইট, পেমেন্ট সার্ভিস আর ফিঙ্গারপ্রিন্ট মেশিনের সাথে যুক্ত করা যায়।"] },
  { q: ["We have many shops. Will it work?", "আমাদের অনেক দোকান, চলবে?"], a: ["Yes. Each shop has its own counter, stock and staff. You see all of them together, or one by one.", "হ্যাঁ। প্রতি দোকানের নিজের কাউন্টার, স্টক আর কর্মী থাকে। সব একসাথে বা আলাদা দেখতে পারবেন।"] },
  { q: ["Can we use our own logo and colour?", "নিজের লোগো ও রং দেওয়া যাবে?"], a: ["Yes. Your logo is on every page and every printed bill, and you can pick the colour in the settings.", "হ্যাঁ। প্রতি পাতায় আর প্রিন্ট করা বিলে আপনার লোগো থাকবে, রং সেটিংস থেকে বদলাতে পারবেন।"] },
];

/** One sale and what happens after it: system, picture, title, text. */
export const STORY: { key: string; name: W; text: W }[] = [
  { key: "pos", name: ["The shop sells", "দোকানে বিক্রি হলো"], text: ["The cashier scans the products and takes the money. Nobody has to type it again.", "ক্যাশিয়ার স্ক্যান করে টাকা নিল। আর কাউকে লিখতে হবে না।"] },
  { key: "inventory", name: ["The stock goes down", "স্টক নিজেই কমল"], text: ["The store room sees what is left in every shop, and what to buy.", "কোন দোকানে কত আছে আর কী কিনতে হবে, গুদাম দেখছে।"] },
  { key: "production", name: ["The factory makes more", "ফ্যাক্টরি বানাতে শুরু করল"], text: ["The baker sees what to make today, and if there is enough flour.", "আজ কী বানাতে হবে, কাঁচামাল আছে কি না, সব লেখা।"] },
  { key: "accounting", name: ["The books are written", "হিসাব লেখা হয়ে গেল"], text: ["Sales, cost and VAT are in the accounts. Nobody writes them again.", "বিক্রি, খরচ আর ভ্যাট নিজেই খাতায় বসে গেল।"] },
  { key: "erp", name: ["You see it all", "আপনি সব দেখলেন"], text: ["How much you sold and what you earned, on your screen and on your phone.", "কত বিক্রি, কত লাভ, কম্পিউটারে আর ফোনে।"] },
];

/** Where our customers are. The number of companies comes from CLIENTS. */
export const PLACES: { name: W; lat: number; lon: number }[] = [
  { name: ["Bangladesh", "বাংলাদেশ"], lat: 23.8, lon: 90.4 }, { name: INDIA, lat: 28.6, lon: 77.2 }, { name: SAUDI, lat: 24.7, lon: 46.7 }, { name: VIETNAM, lat: 10.8, lon: 106.7 }, { name: DUTCH, lat: 52.1, lon: 5.3 },
];
