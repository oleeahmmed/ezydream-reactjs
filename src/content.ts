export const CONTACT = {
  phones: ["+880 1711-757385", "+880 1953-664967"], mail: "info@ezydream.com", support: "support@ezydream.com", whatsapp: "8801711757385",
  street: "FIZ Tower (Ground Floor), Plot 12, Road 01", area: "Section 7, Mirpur I/A, Dhaka 1216", map: "https://www.google.com/maps/search/?api=1&query=FIZ+Tower+Mirpur+Dhaka+1216",
  hours: [["Monday to Friday", "9:00 to 18:00"], ["Saturday", "10:00 to 14:00"]],
} as const;

export const SERVICES = [
  { icon: "stack", name: "ERP software", text: "Sales, stock, accounts and staff in one place.", to: "software" },
  { icon: "headset", name: "AI agents", text: "They answer calls and do the typing.", to: "agents" },
  { icon: "globe", name: "Websites and shops", text: "A website that brings you orders.", to: "websites" },
  { icon: "wrench", name: "Custom software", text: "Tell us your problem. We build the answer.", to: "contact" },
] as const;

export interface Part { key: string; icon: string; name: string; text: string; points: [string, string][]; shot: string; alt: string; cards: { src: string; w: number; at: string; alt: string }[] }
export const PARTS: Part[] = [
  { key: "owner", icon: "chart", name: "Dashboard", text: "See your whole business on one page.", shot: "month", alt: "Owner dashboard with sales of the month, cash, bank and three shops",
    points: [["All your shops", "See how much each shop sold today."], ["Your money", "Cash, bank, and who has to pay you."], ["What is wrong", "Low stock, late bills and missed targets."]],
    cards: [{ src: "attention", w: 300, at: "b", alt: "List of things that need attention" }] },
  { key: "pos", icon: "store", name: "Shop counter", text: "Sell fast. Print the bill. Take any payment.", shot: "pos", alt: "Shop counter with products, a bill and the ways to pay",
    points: [["Scan and sell", "Use a barcode scanner or type the name."], ["bKash, Nagad, card, cash", "Or write it down as due."], ["No internet? Still works", "Bills are sent when the line is back."]],
    cards: [{ src: "payment", w: 300, at: "a", alt: "Payment by bKash" }] },
  { key: "crm", icon: "handshake", name: "Sales", text: "Never forget a customer again.", shot: "opp", alt: "Board with possible sales in four stages",
    points: [["New customers", "Keep every name, number and talk."], ["Price quotes and orders", "Make one, print it, send it."], ["Follow up", "The system tells you who to call today."]],
    cards: [{ src: "deal", w: 250, at: "c", alt: "A possible sale of 128,000 taka" }] },
  { key: "accounts", icon: "wallet", name: "Accounts", text: "Know where your money is.", shot: "acc", alt: "Accounts page with bills to pay and money to receive",
    points: [["Bills and invoices", "What you must pay and what you will get."], ["VAT return", "Mushak 9.1 is filled in for you."], ["Real profit", "See the profit of every shop."]],
    cards: [{ src: "money", w: 300, at: "a", alt: "Money in cash and in the bank" }] },
  { key: "factory", icon: "factory", name: "Factory", text: "Plan the work and know the cost.", shot: "mrp", alt: "Factory page with the work of today",
    points: [["Recipes", "What goes into each product, and how much."], ["Work of today", "Who makes what, and how much is done."], ["Raw materials", "Stock goes down by itself."]],
    cards: [{ src: "made", w: 290, at: "a", alt: "Products made today" }] },
  { key: "hr", icon: "users", name: "Staff and salary", text: "Attendance, leave and salary without paper.", shot: "pay", alt: "Salary sheet of 26 people",
    points: [["Attendance", "By fingerprint or from the phone."], ["Leave", "Staff ask on the phone, you say yes or no."], ["Salary sheet", "Ready at the end of the month."]], cards: [] },
];

export const WALL = [["inv", "help", "rep", "room"], ["ord", "prj", "hr", "vat"], ["bom", "sales", "pay", "mrp"]];

/** Every part of the ERP: icon, name, what it is for, and the tab above that shows it. */
export const APPS: { group: string; list: [string, string, string, string?][] }[] = [
  { group: "Sell", list: [["store", "Shop counter", "Bills, barcode, payments", "pos"], ["handshake", "Sales", "Customers, quotes, orders", "crm"], ["truck", "Dealer orders", "Dealers order by themselves"], ["globe", "Website and shop", "Sell online"], ["mail", "Email marketing", "Send offers to customers"], ["repeat", "Subscriptions", "Bill every month"], ["lifebuoy", "Helpdesk", "Customer complaints"]] },
  { group: "Stock and factory", list: [["package", "Stock", "What you have, and where"], ["cart", "Purchase", "Buy from suppliers"], ["factory", "Factory", "Recipes and daily work", "factory"], ["check", "Quality", "Check before you send"], ["clipboard", "Requests", "Shops ask for goods"], ["wrench", "Repairs", "Keep machines running"], ["car", "Vehicles", "Fuel, trips and papers"]] },
  { group: "Money and staff", list: [["wallet", "Accounts", "Bills, cash and bank", "accounts"], ["percent", "VAT", "Mushak forms"], ["users", "Staff", "Names, jobs and leave", "hr"], ["money", "Salary", "Salary sheet and advance", "hr"], ["fingerprint", "Attendance", "Fingerprint or phone"], ["userplus", "Hiring", "From advert to first day"]] },
  { group: "Office and more", list: [["chart", "Dashboard", "All shops on one page", "owner"], ["kanban", "Projects", "Who does what, by when"], ["folder", "Documents", "Papers in one safe place"], ["pen", "Sign", "Sign papers on the phone"], ["pot", "Kitchen screen", "Orders for the cook"], ["bed", "Hotel rooms", "Booking and check-in"]] },
];

/** The sample call. "fills" says which line of the order is written at that moment. */
export type Line = { who: "agent" | "caller" | "system"; text: string; ms: number; fills?: number };
export const CALL: Line[] = [
  { who: "agent", text: "Good morning, Shapla Foods. How can I help you?", ms: 2900 },
  { who: "caller", text: "Hi, this is Rina from North End Cafe. I need 40 milk breads tomorrow.", ms: 3900, fills: 2 },
  { who: "system", text: "Looked at the stock: 92 milk breads", ms: 1500, fills: 3 },
  { who: "agent", text: "Yes, we have them. 40 milk breads are 3,000 taka. When do you need them?", ms: 4100 },
  { who: "caller", text: "Before 8 in the morning. I will pay by bKash.", ms: 3000, fills: 5 },
  { who: "system", text: "Order saved", ms: 1500, fills: 6 },
  { who: "agent", text: "Done. Your order is saved. Thank you, Rina.", ms: 3300 },
];
export const ORDER: [string, string][] = [["Customer", "North End Cafe"], ["Product", "Milk bread, 40 pcs"], ["Total", "৳ 3,000.00"], ["Delivery", "Tomorrow, before 8:00"], ["Payment", "bKash"]];

export const HELPERS = [
  { icon: "phone", job: "Answer phone calls", does: "Talks to the customer and takes the order.", you: "Pack the goods" },
  { icon: "receipt", job: "Type in supplier bills", does: "Reads a photo of the bill and fills in the form.", you: "Check and save" },
  { icon: "chat", job: "Reply on WhatsApp and Messenger", does: "Tells people the price, the stock and the delivery day.", you: "Join any chat you want" },
  { icon: "handshake", job: "Call back old customers", does: "Finds who you forgot and writes a message for them.", you: "Read and send" },
  { icon: "chart", job: "Find a number", does: "Ask it: which shop sold less this week?", you: "Just ask" },
  { icon: "lifebuoy", job: "Sort complaints", does: "Reads the complaint and gives it to the right person.", you: "Solve it" },
];

export const SITES = [
  { key: "fresh", name: "Amar Fresh", url: "https://www.amarfreshbd.com/", text: "An online shop for nuts and dry food.", h: 2 },
  { key: "ns", name: "NS Safety Tools", url: "https://nssafetytools.com/", text: "A website for a maker of fire safety tools.", h: 1 },
  { key: "rvcbs", name: "Riverview Cantonment Board School", url: "https://rvcbs.edu.bd/teachers/", text: "A school website with teachers and notices.", h: 2 },
];

export interface Client { name: string; work: string; place?: string; year?: string; logo?: string; tall?: boolean }
export const CLIENTS: Client[] = [
  { name: "LSI Industries Ltd", work: "Industrial ERP", year: "2015", logo: "lsi" },
  { name: "Karupannya Rangpur Ltd", work: "Garment ERP", year: "2016", logo: "karupanya-rangpur-ltd", tall: true },
  { name: "Womens World", work: "Retail POS and CRM", year: "2017", logo: "womens-world", tall: true },
  { name: "Ejabiah", place: "Saudi Arabia", work: "Construction ERP", year: "2018", logo: "ejabiah-saudi", tall: true },
  { name: "BPDB", work: "Billing", year: "2019", logo: "bpdb", tall: true },
  { name: "Laptop Rental", place: "India", work: "Rental software", year: "2020", logo: "laptop-rentan-india" },
  { name: "Macbook Rental", place: "India", work: "Rental software", year: "2021", logo: "macbookonrentindia", tall: true },
  { name: "Mesh Work Space", place: "Vietnam", work: "Desk booking", year: "2022", logo: "meshvietnam", tall: true },
  { name: "Botflow", place: "Netherlands", work: "AI agents", year: "2023", logo: "botflow" },
  { name: "Artisan Ceramics Ltd", work: "Production ERP", logo: "artisan-ceramics" },
  { name: "Cherry Button Ltd", work: "Manufacturing ERP", logo: "cherrybutton", tall: true },
  { name: "Dtech Corp Ltd", work: "Data software", logo: "dtech" },
  { name: "JR Recycling Solutions Ltd", work: "Recycling software", logo: "jrrecycle" },
  { name: "Nafisa Cattle House", work: "Farm software", logo: "nafisa-cattle", tall: true },
  { name: "SCS Express", work: "Courier software", logo: "scsexp", tall: true },
  { name: "Lexunion", work: "Law office software", logo: "lexunion", tall: true },
];

export const STEPS = [
  { name: "We visit you", text: "We sit with your people and see how you work now." },
  { name: "You try it", text: "We put your products and prices in. You tell us what to change." },
  { name: "We start", text: "We bring your data from Excel or the old software, and teach your staff." },
  { name: "We stay with you", text: "You call, we answer. We fix problems and add new things." },
];

export const LEADERS = [
  { name: "Shaikh Ferdous", role: "Founder and Chairman" }, { name: "Hasan Molla", role: "Managing Director" }, { name: "Olee Ahmmed", role: "Director, products and innovation" }, { name: "Muhammad Mahmudul Hoq FCA", role: "Consultant, accounts and tax" },
];
export const TEAM = [
  { group: "Software", people: [["Md. Ariful Hoque", "ERP specialist and server engineer"], ["Muhammad Fahim", "Full stack developer, finance and accounting"], ["Hujaifa Bashar", "Software engineer, HRM and payroll"], ["Kazi Atik Foysal", "Frontend developer"], ["Sabiha Ohi", "Web developer, Node.js"], ["Jahidul Hasan", "Server engineer"]] },
  { group: "Design, testing and support", people: [["Abia Zabran", "UI/UX designer"], ["Sabbir Hossain", "Graphics designer"], ["Rakibul Hasan", "Software quality tester"], ["Rakib Hasan Rafi", "Web research and automation"], ["Kazi Humira Haque", "Support officer, digital media"]] },
];

export const QUESTIONS = [
  { q: "How long does it take?", a: "Most projects take 3 to 12 months. It depends on how big your company is. We go part by part, so you start using the first part early." },
  { q: "We already use other software. Can they work together?", a: "Yes. We can connect it to your accounts software, your website, your payment service and your fingerprint machine." },
  { q: "We have many shops. Will it work?", a: "Yes. Each shop has its own counter, stock and staff. You see all of them together, or one by one." },
  { q: "Who will teach our staff?", a: "We will. Setup and basic training are part of every project. Each person learns only what they need for their job." },
  { q: "Can we use our own logo and colour?", a: "Yes. Your logo is on every page and every printed bill, and you can pick the colour in the settings." },
];
