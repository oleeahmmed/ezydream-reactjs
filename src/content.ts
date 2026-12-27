import type { W } from "./lang";

export const CONTACT = {
  /** The first one talks with customers every day and answers WhatsApp. The second one is the chairman. */ phones: ["+880 1953-664967", "+880 1711-757385"], who: [["Talk to us", "কথা বলুন"], ["Chairman", "চেয়ারম্যান"]] as W[], mail: "info@ezydream.com", support: "support@ezydream.com", whatsapp: "8801953664967",
  street: ["FIZ Tower (Ground Floor), Plot 12, Road 01", "FIZ টাওয়ার (নিচতলা), প্লট ১২, রোড ০১"] as W, area: ["Section 7, Mirpur I/A, Dhaka 1216", "সেকশন ৭, মিরপুর আই/এ, ঢাকা ১২১৬"] as W, map: "https://www.google.com/maps/search/?api=1&query=FIZ+Tower+Mirpur+Dhaka+1216",
  hours: [[["Open 7 days a week", "সপ্তাহের ৭ দিনই খোলা"], ["9:00 to 18:00", "সকাল ৯টা থেকে সন্ধ্যা ৬টা"]]] as [W, W][],
  /** Calls and WhatsApp when something does not work. The hours above are those of the office. */ help: [["Support by phone and WhatsApp", "ফোন ও WhatsApp সাপোর্ট"], ["24 hours, every day", "প্রতিদিন ২৪ ঘণ্টা"]] as [W, W],
  /** The same hours for the chat: Sunday to Saturday, from and to in Dhaka. */ open: [[9, 18], [9, 18], [9, 18], [9, 18], [9, 18], [9, 18], [9, 18]] as ([number, number] | null)[],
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
    ["wall", ["Rod and cement", "রড ও সিমেন্ট"], ["Tons, trucks and sites", "টন, ট্রাক ও সাইট"], "build"], ["wifi", ["Internet and dish", "ইন্টারনেট ও ডিশ"], ["Bills, collectors, lines", "বিল, কালেক্টর, লাইন"], "isp"], ["bike", ["Showroom", "শোরুম"], ["Installments and warranty", "কিস্তি ও ওয়ারেন্টি"], "showroom"],
    ["shirt", ["Clothes and shoes", "কাপড় ও জুতা"], ["Sizes, colours, exchange", "সাইজ, রং, বদল"], "fashion"], ["pill", ["Pharmacy", "ফার্মেসি"], ["Batch, expiry, strips", "ব্যাচ, মেয়াদ, পাতা"], "pharmacy"], ["route", ["Dealers and SR", "ডিলার ও SR"], ["Market orders and vans", "মার্কেটের অর্ডার ও গাড়ি"], "distribution"],
    ["student", ["School", "স্কুল"], ["Fees, roll call and results", "বেতন, হাজিরা ও রেজাল্ট"], "school"], ["pot", ["Kitchen screen", "কিচেন স্ক্রিন"], ["Orders for the cook", "শেফের কাছে অর্ডার"], "restaurant"], ["bed", ["Hotel rooms", "হোটেল রুম"], ["Booking and check-in", "বুকিং ও চেক-ইন"], "hotel"]] },
];

/** The sample calls. "fills" says how many lines of the paper are written at that moment; one more than there are means it is saved. */
export type Line = { who: "agent" | "caller" | "system"; text: W; ms: number; fills?: number };
export const CALLS: { key: string; icon: string; place: W; about: W; caller: W; form: W; lines: Line[]; paper: [W, W][] }[] = [
  { key: "shop", icon: "store", place: ["Fresh Bakery", "ফ্রেশ বেকারি"], about: ["A cafe orders bread", "ক্যাফে থেকে রুটির অর্ডার"], caller: ["Customer", "কাস্টমার"], form: ["Sales order", "সেলস অর্ডার"], lines: [
    { who: "agent", text: ["Good evening, Fresh Bakery. How can I help you?", "আসসালামু আলাইকুম, ফ্রেশ বেকারি। কীভাবে সাহায্য করতে পারি?"], ms: 2900 },
    { who: "caller", text: ["This is Rina from North Road Cafe. I need 40 milk breads tomorrow.", "আমি রিনা, নর্থ রোড ক্যাফে থেকে। কাল ৪০টা মিল্ক ব্রেড লাগবে।"], ms: 3900, fills: 2 },
    { who: "system", text: ["Looked at the stock: 92 milk breads", "স্টক দেখা হলো: ৯২টা মিল্ক ব্রেড"], ms: 1500, fills: 3 },
    { who: "agent", text: ["Yes, we have them. 40 milk breads are 3,000 taka. When do you need them?", "জি, আছে। ৪০টা মিল্ক ব্রেড ৩,০০০ টাকা। কখন লাগবে?"], ms: 4100 },
    { who: "caller", text: ["Before 8 in the morning. I will pay by bKash.", "সকাল ৮টার আগে। বিকাশে টাকা দেব।"], ms: 3000, fills: 5 },
    { who: "system", text: ["Order saved", "অর্ডার সেভ হলো"], ms: 1500, fills: 6 },
    { who: "agent", text: ["Done, I wrote down your order. Thank you, Rina.", "হয়ে গেছে, অর্ডার লিখে রাখলাম। ধন্যবাদ, রিনা।"], ms: 3300 },
  ], paper: [[["Customer", "কাস্টমার"], ["North Road Cafe", "নর্থ রোড ক্যাফে"]], [["Product", "পণ্য"], ["Milk bread, 40 pcs", "মিল্ক ব্রেড, ৪০ পিস"]], [["Total", "মোট"], ["Tk 3,000", "৩,০০০ টাকা"]], [["Delivery", "ডেলিভারি"], ["Tomorrow, before 8:00", "কাল সকাল ৮টার আগে"]], [["Payment", "পেমেন্ট"], ["bKash", "বিকাশ"]]] },
  { key: "school", icon: "student", place: ["Sunrise School", "সানরাইজ স্কুল"], about: ["A father asks about fees", "বাবা বেতনের কথা জানতে চান"], caller: ["Guardian", "অভিভাবক"], form: ["Note for the office", "অফিসের জন্য নোট"], lines: [
    { who: "agent", text: ["Good evening, Sunrise School. How can I help you?", "আসসালামু আলাইকুম, সানরাইজ স্কুল। কীভাবে সাহায্য করতে পারি?"], ms: 2900 },
    { who: "caller", text: ["I am the father of Tahmid, class five. How much do I have to pay?", "আমি ক্লাস ফাইভের তাহমিদের বাবা। কত টাকা বেতন বাকি?"], ms: 3800, fills: 2 },
    { who: "system", text: ["Looked at the fees: December is open", "বেতন দেখা হলো: ডিসেম্বর বাকি"], ms: 1500, fills: 3 },
    { who: "agent", text: ["Only December, 1,200 taka. The last day is the 31st.", "শুধু ডিসেম্বরের ১,২০০ টাকা। শেষ তারিখ ৩১।"], ms: 3600 },
    { who: "caller", text: ["I will come on Sunday. He is ill and cannot come tomorrow.", "রোববার এসে দেব। ওর জ্বর, কাল আসতে পারবে না।"], ms: 3400, fills: 5 },
    { who: "system", text: ["Note saved", "নোট সেভ হলো"], ms: 1500, fills: 6 },
    { who: "agent", text: ["I told the office about both. I hope Tahmid gets well soon.", "দুটোই অফিসকে জানিয়ে রাখলাম। তাহমিদ তাড়াতাড়ি সুস্থ হোক।"], ms: 3400 },
  ], paper: [[["Student", "ছাত্র"], ["Tahmid Hasan", "তাহমিদ হাসান"]], [["Class", "ক্লাস"], ["Five", "ফাইভ"]], [["Open fee", "বাকি বেতন"], ["December, Tk 1,200", "ডিসেম্বর, ১,২০০ টাকা"]], [["Pays on", "দেবেন"], ["Sunday", "রোববার"]], [["Leave", "ছুটি"], ["Tomorrow, fever", "কাল, জ্বর"]]] },
  { key: "restaurant", icon: "fork", place: ["Lake View Restaurant", "লেক ভিউ রেস্টুরেন্ট"], about: ["A family books a table", "পরিবারের জন্য টেবিল বুকিং"], caller: ["Guest", "গেস্ট"], form: ["Table booking", "টেবিল বুকিং"], lines: [
    { who: "agent", text: ["Good evening, Lake View Restaurant. Do you want a table?", "আসসালামু আলাইকুম, লেক ভিউ রেস্টুরেন্ট। টেবিল লাগবে?"], ms: 2900 },
    { who: "caller", text: ["Yes, tomorrow at 8 in the evening. We are ten. My name is Imran.", "হ্যাঁ, কাল রাত ৮টায়। আমরা ১০ জন। আমার নাম ইমরান।"], ms: 3800, fills: 3 },
    { who: "system", text: ["Looked at the tables: table 7 is free", "টেবিল দেখা হলো: ৭ নম্বর খালি"], ms: 1500, fills: 4 },
    { who: "agent", text: ["Table 7 by the window is free. Is it for a special day?", "জানালার পাশে ৭ নম্বর টেবিল খালি আছে। বিশেষ কোনো দিন?"], ms: 3700 },
    { who: "caller", text: ["My daughter's birthday. Please keep a place for the cake.", "আমার মেয়ের জন্মদিন। কেক রাখার জায়গা রাখবেন।"], ms: 3300, fills: 5 },
    { who: "system", text: ["Booking saved", "বুকিং সেভ হলো"], ms: 1500, fills: 6 },
    { who: "agent", text: ["It is booked, and there will be room for the cake. See you tomorrow.", "বুকিং হয়ে গেছে, কেকের জায়গাও থাকবে। কাল দেখা হবে।"], ms: 3400 },
  ], paper: [[["Name", "নাম"], ["Imran", "ইমরান"]], [["When", "কখন"], ["Tomorrow, 8:00 in the evening", "কাল রাত ৮টা"]], [["Guests", "কতজন"], ["10", "১০ জন"]], [["Table", "টেবিল"], ["7, by the window", "৭ নম্বর, জানালার পাশে"]], [["Note", "নোট"], ["Birthday, room for the cake", "জন্মদিন, কেকের জায়গা"]]] },
];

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

export const TOPICS: [string, W][] = [["money", ["Price", "দাম"]], ["start", ["Starting", "শুরু করা"]], ["use", ["Daily use", "প্রতিদিনের ব্যবহার"]], ["trust", ["Data and support", "ডেটা ও সাপোর্ট"]]];
/** "first" are the ones on the first page. "go" is the page with more about it. */
export const QUESTIONS: { topic: string; first?: boolean; q: W; a: W; go?: [string, W] }[] = [
  { topic: "money", first: true, q: ["What does it cost?", "দাম কত?"], a: ["Small software starts at Tk 500 a month. A large one, such as an ERP, starts at Tk 20,000. It gets a bit more with a bigger team, more branches or more parts. You get the whole price in writing before we start. The demo is free.", "ছোট সফটওয়্যার মাসে ৫০০ টাকা থেকে শুরু। ERP-র মতো বড় সফটওয়্যার ২০,০০০ টাকা থেকে। টিম, শাখা বা মডিউল বেশি হলে দাম একটু বাড়ে। কাজ শুরুর আগেই পুরো দাম লিখে জানাব। ডেমো ফ্রি।"], go: ["pricing", ["See the prices", "সব দাম দেখুন"]] },
  { topic: "money", first: true, q: ["Do I have to take the whole ERP?", "পুরো ERP কি নিতেই হবে?"], a: ["No. Start with one part, such as the shop counter or salary. Add the others later, and your data stays where it is.", "না। একটা অংশ দিয়ে শুরু করুন, যেমন দোকানের কাউন্টার বা বেতন। পরে বাকিগুলো যোগ করবেন, ডেটা আগের জায়গাতেই থাকবে।"], go: ["software", ["See all software", "সব সফটওয়্যার দেখুন"]] },
  { topic: "money", q: ["Do I have to buy new computers?", "নতুন কম্পিউটার কিনতে হবে?"], a: ["No. It opens in the browser of the computer or phone you already have. A shop counter can add a barcode scanner and a receipt printer.", "না। যে কম্পিউটার বা ফোন আছে, তার ব্রাউজারেই চলে। দোকানের কাউন্টারে চাইলে বারকোড স্ক্যানার ও রিসিট প্রিন্টার লাগাতে পারবেন।"] },
  { topic: "money", q: ["Do I have to pay to see it?", "দেখতে কি টাকা লাগে?"], a: ["No. Open the demo now, or ask us to show it with your own products. Both are free, and you do not have to buy.", "না। এখনই ডেমো খুলুন, বা আমাদের বলুন আপনার পণ্য দিয়ে দেখাতে। দুটোই ফ্রি, কিনতেই হবে এমন না।"], go: ["demo", ["Open the demo", "ডেমো খুলুন"]] },
  { topic: "start", first: true, q: ["How long does it take to start?", "চালু করতে কত দিন লাগে?"], a: ["It depends on the size. A big ERP for a whole company takes 3 to 12 months. We go part by part, so you start using the first part early.", "কোম্পানি কত বড় তার উপর। পুরো কোম্পানির বড় ERP-তে ৩ থেকে ১২ মাস লাগে। আমরা এক এক অংশ করে এগোই, তাই প্রথম অংশ আগেই ব্যবহার শুরু করতে পারবেন।"] },
  { topic: "start", first: true, q: ["My staff do not know computers well. Can they use it?", "আমার কর্মীরা কম্পিউটার কম জানে, পারবে তো?"], a: ["We teach them. Setup and basic training are part of every project, and each person learns only what they need for their job.", "আমরা শিখিয়ে দেব। প্রতি প্রজেক্টে সেটআপ ও ট্রেনিং থাকে, আর যার যতটুকু কাজ সে ততটুকুই শেখে।"] },
  { topic: "start", q: ["Can you bring our old data?", "পুরোনো হিসাব কি আনা যাবে?"], a: ["Yes, all of it: products, customers, students, staff, dues and old bills, from Excel or from the old software. You put the old totals next to the new ones and check them before you start.", "হ্যাঁ, পুরোটাই। পণ্য, কাস্টমার, ছাত্র, কর্মী, বাকি আর আগের বিল, এক্সেল বা পুরোনো সফটওয়্যার থেকে এনে দিই। চালু করার আগে পুরোনো আর নতুন যোগফল পাশাপাশি মিলিয়ে দেখবেন।"] },
  { topic: "start", first: true, q: ["Something I need is not in the demo. What now?", "আমার দরকারি একটা জিনিস ডেমোতে নেই, তাহলে?"], a: ["The demo is the simple version, so nobody gets lost in it. Tell us what is missing when you order. It goes into the agreement, we build it and show it to you, and then we hand the software over.", "ডেমোটা সহজ রাখা, যাতে কেউ হারিয়ে না যান। যা নেই, নেওয়ার সময় বলুন। সেটা চুক্তিতে লেখা হবে, আমরা বানিয়ে আপনাকে দেখাব, তারপর সফটওয়্যার বুঝিয়ে দেব।"], go: ["contact", ["Tell us what is missing", "কী নেই, বলুন"]] },
  { topic: "start", q: ["Our work is different. Can you change the software?", "আমাদের কাজ একটু আলাদা, বদলে দেওয়া যাবে?"], a: ["Yes. Much of our work is like that. Tell us how you work now, and we build what is missing.", "হ্যাঁ। আমাদের অনেক কাজই এমন। এখন কীভাবে কাজ করেন বলুন, যা নেই তা বানিয়ে দেব।"], go: ["contact", ["Tell us about it", "আমাদের বলুন"]] },
  { topic: "use", first: true, q: ["What if the internet is down?", "নেট না থাকলে কী হবে?"], a: ["The shop counter goes on selling and printing bills, and sends the sales when the internet is back. The other parts need the internet.", "দোকানের কাউন্টার চলতে থাকবে, বিলও প্রিন্ট হবে। নেট এলে বিক্রির হিসাব নিজেই চলে যাবে। বাকি অংশগুলোতে নেট লাগে।"], go: ["pos", ["See the shop counter", "দোকানের কাউন্টার দেখুন"]] },
  { topic: "use", q: ["Can I see everything on my phone?", "ফোন থেকে কি সব দেখা যায়?"], a: ["Yes. The phone has its own pages with big buttons. See the sales, say yes to a leave request, or collect a fee.", "হ্যাঁ। ফোনের জন্য আলাদা পাতা, বড় বড় বাটন। বিক্রি দেখুন, ছুটি মঞ্জুর করুন, বেতন নিন।"] },
  { topic: "use", q: ["Is it in Bangla?", "এটা কি বাংলায়?"], a: ["The buttons are in short, simple English. You can type names, products and notes in Bangla. The page that guardians of students see is in Bangla.", "বাটনগুলো ছোট, সহজ ইংরেজিতে। নাম, পণ্য, নোট বাংলায় লেখা যায়। স্কুলের অভিভাবক যে পাতা দেখেন সেটা বাংলায়।"] },
  { topic: "use", q: ["We have many shops. Will it work?", "আমাদের অনেক দোকান, চলবে?"], a: ["Yes. Each shop has its own counter, stock and staff. You see all of them together, or one by one.", "হ্যাঁ। প্রতি দোকানের নিজের কাউন্টার, স্টক আর কর্মী থাকে। সব একসাথে বা আলাদা দেখতে পারবেন।"] },
  { topic: "use", q: ["Can we use our own logo and colour?", "নিজের লোগো ও রং দেওয়া যাবে?"], a: ["Yes. Your logo is on every page and every printed bill, and you can pick the colour in the settings.", "হ্যাঁ। প্রতি পাতায় আর প্রিন্ট করা বিলে আপনার লোগো থাকবে, রং সেটিংস থেকে বদলাতে পারবেন।"] },
  { topic: "trust", first: true, q: ["What if your company closes after I pay?", "টাকা দেওয়ার পর আপনারা উধাও হয়ে গেলে?"], a: ["It is right to ask. We have been here since 2015, with our own office in Mirpur, and you can come in and see it. You also have a written agreement, and you can save your lists as Excel files at any time.", "প্রশ্নটা করাই উচিত। আমরা ২০১৫ সাল থেকে আছি, মিরপুরে নিজের অফিস, এসে দেখে যেতে পারেন। হাতে থাকবে লিখিত চুক্তি, আর নিজের তালিকাগুলো যেকোনো সময় এক্সেলে নামিয়ে রাখতে পারবেন।"], go: ["why", ["Check us first", "আগে যাচাই করুন"]] },
  { topic: "trust", q: ["Do I pay extra for every bit of support?", "সামান্য সাপোর্টেও কি আলাদা টাকা লাগবে?"], a: ["What is in your price is written in the agreement before you pay. If the software does not do what is written there, we correct it without extra money.", "কোন সাপোর্ট দামের ভেতরে, টাকা দেওয়ার আগেই চুক্তিতে লেখা থাকে। চুক্তিতে লেখা কাজ সফটওয়্যার না করলে বাড়তি টাকা ছাড়াই ঠিক করে দিই।"], go: ["support", ["How support works", "সাপোর্ট যেভাবে পাবেন"]] },
  { topic: "trust", first: true, q: ["Who owns my data?", "আমার ডেটা কার?"], a: ["You do. Each customer has a separate database, and every person sees only what their job needs. You can save your lists as Excel files at any time.", "আপনার। প্রতি কাস্টমারের ডেটা আলাদা জায়গায় থাকে, আর যার যতটুকু কাজ সে ততটুকুই দেখে। তালিকাগুলো যেকোনো সময় এক্সেল ফাইলে নামাতে পারবেন।"], go: ["privacy", ["How we treat data", "ডেটা নিয়ে আমাদের নিয়ম"]] },
  { topic: "trust", first: true, q: ["What if something goes wrong?", "সমস্যা হলে কী করব?"], a: ["Call or write on WhatsApp, day or night. You talk to our own team in Dhaka, who know the software from the inside.", "দিনে বা রাতে, ফোন দিন বা WhatsApp করুন। কথা হবে ঢাকায় আমাদের নিজের টিমের সাথে, যারা সফটওয়্যারটা ভিতর থেকে চেনে।"], go: ["support", ["How support works", "সাপোর্ট যেভাবে পাবেন"]] },
  { topic: "trust", q: ["We already use other software. Can they work together?", "আমাদের অন্য সফটওয়্যার আছে, একসাথে চলবে?"], a: ["Yes. We can connect it to your accounts software, your website, your payment service and your fingerprint machine.", "হ্যাঁ। আপনার হিসাবের সফটওয়্যার, ওয়েবসাইট, পেমেন্ট সার্ভিস আর ফিঙ্গারপ্রিন্ট মেশিনের সাথে যুক্ত করা যায়।"] },
  { topic: "trust", first: true, q: ["What do you guarantee?", "গ্যারান্টি কী?"], a: ["What the agreement says, the software does. If it does not, we correct it without extra money. And you check your own list before we call the work finished.", "চুক্তিতে যা লেখা, সফটওয়্যার তা করবে। না করলে বাড়তি টাকা ছাড়াই ঠিক করে দেব। আর কাজ শেষ বলার আগে আপনি নিজের তালিকা মিলিয়ে দেখবেন।"], go: ["refund", ["Read the rules", "নিয়মগুলো পড়ুন"]] },
  { topic: "trust", q: ["When are you open?", "আপনারা কবে খোলা থাকেন?"], a: ["7 days a week, from 9:00 to 18:00, also on Friday and Saturday. Support by phone and WhatsApp is there day and night.", "সপ্তাহের ৭ দিনই, সকাল ৯টা থেকে সন্ধ্যা ৬টা। শুক্র-শনিবারেও খোলা। ফোন আর WhatsApp-এ সাপোর্ট দিনে-রাতে সব সময়।"], go: ["contact", ["Phone and address", "ফোন ও ঠিকানা"]] },
  { topic: "trust", q: ["Can I visit your office?", "আপনাদের অফিসে আসা যাবে?"], a: ["Yes. We are in Mirpur, Dhaka. Call before you come, so the right person is there.", "অবশ্যই। আমরা মিরপুরে, ঢাকায়। আসার আগে একটা ফোন দিন, যাতে ঠিক মানুষটা থাকেন।"], go: ["contact", ["Address and map", "ঠিকানা ও ম্যাপ"]] },
];

/** One sale and who hears about it, for three kinds of business. Every press changes "from" by "step". */
export const RIPPLES: { key: string; icon: string; tab: W; place: W; what: W; note: W; sum: number; press: W; again: W; done: W; hears: { icon: string; who: W; what: W; from: number; step: number; unit: W }[] }[] = [
  { key: "pos", icon: "store", tab: ["Shop", "দোকান"], place: ["Shop counter, Mirpur", "মিরপুর দোকানের কাউন্টার"], what: ["Milk bread, 3 pcs", "মিল্ক ব্রেড, ৩টা"], note: ["The customer pays by bKash", "কাস্টমার বিকাশে দিচ্ছেন"], sum: 225, press: ["Sell", "বিক্রি করুন"], again: ["Sell once more", "আবার বিক্রি করুন"], done: ["Sold", "বিক্রি হয়েছে"], hears: [
    { icon: "package", who: ["Store room", "গুদাম"], what: ["Milk bread left", "মিল্ক ব্রেড আছে"], from: 92, step: -3, unit: ["pcs", "টা"] }, { icon: "factory", who: ["Factory", "ফ্যাক্টরি"], what: ["To make tomorrow", "কাল বানাতে হবে"], from: 240, step: 3, unit: ["pcs", "টা"] }, { icon: "wallet", who: ["Accounts", "হিসাব বিভাগ"], what: ["In bKash today", "আজ বিকাশে এসেছে"], from: 18450, step: 225, unit: ["৳", "৳"] }, { icon: "chart", who: ["You, at home", "আপনি, বাসায় বসে"], what: ["Sales today, on your phone", "ফোনে আজকের বিক্রি"], from: 86400, step: 225, unit: ["৳", "৳"] }] },
  { key: "school", icon: "student", tab: ["School", "স্কুল"], place: ["School office", "স্কুলের অফিস"], what: ["Tahmid, class five", "তাহমিদ, ক্লাস ফাইভ"], note: ["Fee of December", "ডিসেম্বরের বেতন"], sum: 1200, press: ["Take the fee", "বেতন নিন"], again: ["Take one more", "আরেকজনের বেতন নিন"], done: ["Paid", "বেতন জমা হয়েছে"], hears: [
    { icon: "clipboard", who: ["List of open fees", "বাকির তালিকা"], what: ["Students who have to pay", "বেতন বাকি আছে"], from: 121, step: -1, unit: ["", "জনের"] }, { icon: "phone", who: ["The guardian", "অভিভাবক"], what: ["Receipts on the phone", "ফোনে জমা হওয়া রিসিট"], from: 11, step: 1, unit: ["", "টা"] }, { icon: "wallet", who: ["Accounts", "হিসাব বিভাগ"], what: ["Fees of today", "আজকের আদায়"], from: 18600, step: 1200, unit: ["৳", "৳"] }, { icon: "chart", who: ["The head", "প্রধান শিক্ষক"], what: ["Fees of this month", "এই মাসের আদায়"], from: 635550, step: 1200, unit: ["৳", "৳"] }] },
  { key: "restaurant", icon: "fork", tab: ["Restaurant", "রেস্টুরেন্ট"], place: ["Table 5", "৫ নম্বর টেবিল"], what: ["Kacchi, 2 plates", "কাচ্চি, ২ প্লেট"], note: ["The waiter types it on the phone", "ওয়েটার ফোনে লিখছেন"], sum: 780, press: ["Send the order", "অর্ডার পাঠান"], again: ["Send one more", "আরেকটা অর্ডার পাঠান"], done: ["Sent to the kitchen", "কিচেনে চলে গেছে"], hears: [
    { icon: "pot", who: ["Kitchen screen", "কিচেনের স্ক্রিন"], what: ["Plates to cook", "রান্না করতে হবে"], from: 6, step: 2, unit: ["plates", "প্লেট"] }, { icon: "receipt", who: ["Cashier", "ক্যাশিয়ার"], what: ["Bill of table 5", "৫ নম্বর টেবিলের বিল"], from: 0, step: 780, unit: ["৳", "৳"] }, { icon: "wallet", who: ["Accounts", "হিসাব বিভাগ"], what: ["Orders of today", "আজকের অর্ডার"], from: 32150, step: 780, unit: ["৳", "৳"] }, { icon: "chart", who: ["The owner", "মালিক"], what: ["Kacchi sold today", "আজ কাচ্চি বিক্রি"], from: 58, step: 2, unit: ["plates", "প্লেট"] }] },
];

/** Why it is not expensive. */
export const FAIR: { icon: string; name: W; text: W }[] = [
  { icon: "stack", name: ["Pay for what you use", "যা চালাবেন, শুধু তার দাম"], text: ["Take one part now and another one next year.", "এখন একটা অংশ নিন, আরেকটা না হয় সামনের বছর।"] },
  { icon: "monitor", name: ["No new computers", "নতুন কম্পিউটার লাগে না"], text: ["It runs in the browser of what you have, also on a phone.", "যা আছে তার ব্রাউজারেই চলে, ফোনেও চলে।"] },
  { icon: "users", name: ["Setup and training are in it", "সেটআপ ও ট্রেনিং সাথেই"], text: ["We set it up and teach your people. It is part of every project.", "আমরা বসিয়ে দিই, আপনার লোককে শেখাই। প্রতি প্রজেক্টেই এটা থাকে।"] },
  { icon: "pen", name: ["The price is in writing first", "কাজের আগেই দাম লেখা থাকে"], text: ["You see the whole price before we start.", "শুরু করার আগেই পুরো খরচ দেখে নেবেন।"] },
];

/** What we stand for. On the page about us. */
export const BELIEFS: { name: W; text: W }[] = [
  { name: ["Short words", "সহজ কথা"], text: ["A cashier, a teacher or a store keeper must understand a page without a manual. If they do not, we made it wrong.", "ক্যাশিয়ার, শিক্ষক বা স্টোর কিপার যেন বই না পড়েই পাতা বোঝেন। না বুঝলে ভুল আমাদের।"] },
  { name: ["Try it before you buy", "আগে চালান, পরে কিনুন"], text: ["All our systems are open on this website. You press every button before you pay anything.", "আমাদের সব সফটওয়্যার এই ওয়েবসাইটেই খোলা। এক টাকা দেওয়ার আগে সব বাটন চেপে দেখুন।"] },
  { name: ["Start small", "ছোট করে শুরু"], text: ["Take the part that hurts most today. We would rather sell you one thing that works than ten that nobody opens.", "আজ যেটা সবচেয়ে বেশি ভোগাচ্ছে সেটা নিন। কেউ খোলে না এমন দশটা জিনিসের চেয়ে, কাজে লাগে এমন একটা ভালো।"] },
  { name: ["A person picks up", "মানুষ ফোন ধরে"], text: ["You call our own team in Dhaka, the same people who set up your software.", "ফোন দিলে পাবেন ঢাকায় আমাদের নিজের টিমকে, যারা আপনার সফটওয়্যার বসিয়েছে।"] },
];

/** The chat on the website. It answers by itself from src/chat.tsx and costs nothing.
    messenger: the name of the Facebook page, such as "ezydream". When it is here, the chat also shows Messenger.
    chatwoot: the address of your Chatwoot and the token of its website inbox. When both are here, "talk to a person" opens Chatwoot, and the page Privacy says so. */
export const CHAT: { messenger: string; chatwoot: { url: string; token: string } } = { messenger: "ezydreambd", chatwoot: { url: "https://app.chatwoot.com", token: "88Nd34fjgpHwd3St87tFEwxk" } };

/** Our pages elsewhere. In the footer. index.html has them too, for Google (sameAs). */
export const SOCIAL: { icon: string; name: string; url: string }[] = [{ icon: "facebook", name: "Facebook", url: "https://www.facebook.com/ezydreambd" }, { icon: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com/company/ezydream-com/" }];

/** Counting visitors. Empty means: nothing is loaded, and the page Privacy says so. With a number, that page changes by itself.
    google: Google Analytics, such as "G-XXXXXXX". pixel: the number of the Meta Pixel. linkedin: the partner ID of the Insight Tag. proof: the code of Google Search Console (the part in content="..."). */
export const MEASURE = { google: "G-HQQ4506CQQ", pixel: "787428447589246", linkedin: "", proof: "" };

/** Where our customers are. The number of companies comes from CLIENTS. */
export const PLACES: { name: W; lat: number; lon: number }[] = [
  { name: ["Bangladesh", "বাংলাদেশ"], lat: 23.8, lon: 90.4 }, { name: INDIA, lat: 28.6, lon: 77.2 }, { name: SAUDI, lat: 24.7, lon: 46.7 }, { name: VIETNAM, lat: 10.8, lon: 106.7 }, { name: DUTCH, lat: 52.1, lon: 5.3 },
];
