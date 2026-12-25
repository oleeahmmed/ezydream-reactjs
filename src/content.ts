export const CONTACT = {
  phones: ["+880 1711-757385", "+880 1953-664967"], mail: "info@ezydream.com", support: "support@ezydream.com", whatsapp: "8801711757385",
  street: "FIZ Tower (Ground Floor), Plot 12, Road 01", area: "Section 7, Mirpur I/A, Dhaka 1216", map: "https://www.google.com/maps/search/?api=1&query=FIZ+Tower+Mirpur+Dhaka+1216",
  hours: [["Monday to Friday", "9:00 to 18:00"], ["Saturday", "10:00 to 14:00"]],
} as const;

export const SERVICES = [
  { icon: "stack", name: "ERP software", text: "Sales, stock, accounts and staff in one place.", to: "/software" },
  { icon: "headset", name: "AI agents", text: "They answer calls and do the typing.", to: "/ai-agents" },
  { icon: "globe", name: "Websites and shops", text: "A website that brings you orders.", to: "/websites" },
  { icon: "wrench", name: "Custom software", text: "Tell us your problem. We build the answer.", to: "/contact" },
] as const;

/** Pictures behind the list of all parts: public/sys. */
export const WALL = [["inventory-1", "helpdesk-1", "accounting-1", "hotel-2"], ["crm-3", "project-1", "hr-1", "restaurant-2"], ["production-3", "erp-3", "hr-2", "production-1"]];

/** Every part of the ERP: icon, name, what it is for, and its page. */
export const APPS: { group: string; list: [string, string, string, string?][] }[] = [
  { group: "Sell", list: [["store", "Shop counter", "Bills, barcode, payments", "pos"], ["handshake", "Sales", "Customers, quotes, orders", "crm"], ["truck", "Dealer orders", "Dealers order by themselves", "crm"], ["globe", "Website and shop", "Sell online"], ["mail", "Email marketing", "Send offers to customers"], ["repeat", "Subscriptions", "Bill every month", "crm"], ["lifebuoy", "Helpdesk", "Customer complaints", "helpdesk"]] },
  { group: "Stock and factory", list: [["package", "Stock", "What you have, and where", "inventory"], ["cart", "Purchase", "Buy from suppliers", "inventory"], ["factory", "Factory", "Recipes and daily work", "production"], ["check", "Quality", "Check before you send", "production"], ["clipboard", "Requests", "Shops ask for goods"], ["wrench", "Repairs", "Keep machines running", "fleet"], ["car", "Vehicles", "Fuel, trips and papers", "fleet"]] },
  { group: "Money and staff", list: [["wallet", "Accounts", "Bills, cash and bank", "accounting"], ["percent", "VAT", "Mushak forms", "accounting"], ["users", "Staff", "Names, jobs and leave", "hr"], ["money", "Salary", "Salary sheet and advance", "hr"], ["fingerprint", "Attendance", "Fingerprint or phone", "hr"], ["userplus", "Hiring", "From advert to first day", "hr"]] },
  { group: "Office and more", list: [["chart", "Dashboard", "All shops on one page", "erp"], ["kanban", "Projects", "Who does what, by when", "project"], ["folder", "Documents", "Papers in one safe place"], ["pen", "Sign", "Sign papers on the phone"], ["pot", "Kitchen screen", "Orders for the cook", "restaurant"], ["bed", "Hotel rooms", "Booking and check-in", "hotel"]] },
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

/** One sale and what happens after it: system, picture, title, text. */
export const STORY = [
  { key: "pos", name: "The shop sells", text: "The cashier scans the products and takes the money. Nobody has to type it again." },
  { key: "inventory", name: "The stock goes down", text: "The store room sees what is left in every shop, and what to buy." },
  { key: "production", name: "The factory makes more", text: "The baker sees what to make today, and if there is enough flour." },
  { key: "accounting", name: "The books are written", text: "Sales, cost and VAT are in the accounts. Nobody writes them again." },
  { key: "erp", name: "You see it all", text: "How much you sold and what you earned, on your screen and on your phone." },
];

/** Where our customers are. The number of companies comes from CLIENTS. */
export const PLACES = [
  { name: "Bangladesh", lat: 23.8, lon: 90.4 }, { name: "India", lat: 28.6, lon: 77.2 }, { name: "Saudi Arabia", lat: 24.7, lon: 46.7 }, { name: "Vietnam", lat: 10.8, lon: 106.7 }, { name: "Netherlands", lat: 52.1, lon: 5.3 },
];
