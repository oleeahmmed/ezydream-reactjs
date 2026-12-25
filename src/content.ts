export const CONTACT = {
  phones: ["+880 1711-757385", "+880 1953-664967"], mail: "info@ezydream.com", support: "support@ezydream.com", whatsapp: "8801711757385",
  street: "FIZ Tower (Ground Floor), Plot 12, Road 01", area: "Section 7, Mirpur I/A, Dhaka 1216", map: "https://www.google.com/maps/search/?api=1&query=FIZ+Tower+Mirpur+Dhaka+1216",
  hours: [["Monday to Friday", "9:00 to 18:00"], ["Saturday", "10:00 to 14:00"]],
} as const;

export interface Part { key: string; name: string; text: string; shot: string; alt: string; cards: { src: string; w: number; at: string; alt: string }[] }
export const PARTS: Part[] = [
  { key: "owner", name: "Owner dashboard", text: "Sales, cash, stock and staff of every outlet on one page, with a list of what needs your attention today.", shot: "month", alt: "Owner dashboard with sales of the month, cash, bank and three outlets",
    cards: [{ src: "ring", w: 336, at: "a", alt: "Sales target reached, 138 percent" }, { src: "attention", w: 330, at: "b", alt: "List of things that need attention" }] },
  { key: "pos", name: "Point of sale", text: "Barcodes, kitchen tickets, bKash, Nagad, card or due. The counter keeps selling when the internet is down.", shot: "pos", alt: "Sales counter with products, a bill and the payment methods",
    cards: [{ src: "bill", w: 330, at: "c", alt: "Bill summary with a total of 1,470 taka" }, { src: "payment", w: 320, at: "b", alt: "Payment by bKash" }] },
  { key: "crm", name: "CRM and sales", text: "Leads, quotations and orders on one board, from the first call to the paid invoice.", shot: "opp", alt: "Board with sales opportunities in four stages",
    cards: [{ src: "deal", w: 260, at: "c", alt: "An opportunity of 128,000 taka" }] },
  { key: "accounts", name: "Accounting and VAT", text: "Invoices, bills, expenses, cheques and the Mushak 9.1 VAT return. See the profit of each outlet, not only of the company.", shot: "acc", alt: "Accounting page with bills to pay and invoices to receive",
    cards: [{ src: "money", w: 340, at: "b", alt: "Money in cash and in the bank" }, { src: "paidby", w: 320, at: "a", alt: "Sales by payment method" }] },
  { key: "factory", name: "Manufacturing", text: "Recipes, the plan for today and what is being made now. Materials leave the stock by themselves.", shot: "mrp", alt: "Manufacturing orders of today",
    cards: [{ src: "made", w: 340, at: "b", alt: "Products made today" }] },
  { key: "hr", name: "HR and payroll", text: "Attendance by fingerprint or phone location, shifts, leave, advances and the salary sheet.", shot: "pay", alt: "Salary sheet of 26 employees", cards: [] },
];

export const WALL = [["inv", "help", "rep", "room"], ["ord", "prj", "hr", "vat"], ["bom", "sales", "pay", "mrp"]];
export const APPS = ["Owner dashboard", "Point of sale", "CRM and sales", "Dealer orders", "Purchase", "Inventory", "Manufacturing", "Quality", "Requisitions", "Kitchen screen", "Hotel rooms", "Accounting", "VAT", "Subscriptions", "HR", "Payroll", "Attendance", "Recruitment", "Projects", "Helpdesk", "Documents", "Sign", "Maintenance", "Vehicles", "Email marketing", "Website and shop"];

export const LOOKS = [
  { key: "month", name: "Indigo", color: "#2b3990" }, { key: "t-green", name: "Bottle green", color: "#0e5c45" }, { key: "t-wine", name: "Wine", color: "#9f1239" }, { key: "t-orange", name: "Orange", color: "#b9500a" }, { key: "t-dark", name: "Night", color: "#0e131c" },
];

export type Line = { who: "agent" | "caller" | "system"; text: string; ms: number };
export const CALL: Line[] = [
  { who: "agent", text: "Good morning, Shapla Foods. How can I help?", ms: 2900 },
  { who: "caller", text: "Hi, I need forty milk breads for tomorrow, delivered to Uttara.", ms: 3700 },
  { who: "system", text: "Checked stock: 92 milk breads free", ms: 1500 },
  { who: "agent", text: "We have them. Forty milk breads come to 3,000 taka. Is morning delivery fine?", ms: 4100 },
  { who: "caller", text: "Before eight, please. I'll pay by bKash.", ms: 2800 },
  { who: "system", text: "Wrote sales order S00226 and told the driver", ms: 1700 },
  { who: "agent", text: "Done. You will get a message with the order number and the bKash link.", ms: 3800 },
];

export const HELPERS = [
  { job: "Typing in supplier bills", does: "Reads the photo of a bill and fills in supplier, items and VAT.", you: "Check it and confirm" },
  { job: "Chasing quiet leads", does: "Finds leads nobody has called and writes the next message for each.", you: "Read it and send" },
  { job: "Answering the same questions", does: "Replies on WhatsApp and Messenger about prices, stock and delivery.", you: "Take over any chat" },
  { job: "Looking for a number", does: "Answers questions like “which outlet sold less than last week?” from your own data.", you: "Just ask" },
  { job: "Sorting complaints", does: "Opens a ticket, sets how urgent it is and gives it to the right team.", you: "Solve the problem" },
];

export const SITES = [
  { key: "fresh", name: "Amar Fresh", url: "https://www.amarfreshbd.com/", text: "Online shop in Bangla for nuts and dry food, with offers, cart and customer accounts.", h: 2 },
  { key: "ns", name: "NS Safety Tools", url: "https://nssafetytools.com/", text: "Product website for a British maker and supplier of fire sprinklers.", h: 1 },
  { key: "rvcbs", name: "Riverview Cantonment Board School", url: "https://rvcbs.edu.bd/teachers/", text: "School website with teachers, notices and admission, in Bangla and English.", h: 2 },
];

export interface Client { name: string; work: string; year?: string; logo?: string; tall?: boolean }
export const CLIENTS: Client[] = [
  { name: "LSI Industries Ltd", work: "Industrial ERP", year: "2015", logo: "lsi" },
  { name: "Karupannya Rangpur Ltd", work: "Garment ERP", year: "2016", logo: "karupanya-rangpur-ltd", tall: true },
  { name: "Womens World", work: "Retail POS and CRM", year: "2017", logo: "womens-world", tall: true },
  { name: "Ejabiah, Saudi Arabia", work: "Construction ERP", year: "2018", logo: "ejabiah-saudi", tall: true },
  { name: "BPDB, Bangladesh", work: "Billing and operations", year: "2019", logo: "bpdb", tall: true },
  { name: "Laptop Rental, India", work: "Asset management", year: "2020", logo: "laptop-rentan-india" },
  { name: "Macbook Rental, India", work: "Rental management", year: "2021", logo: "macbookonrentindia", tall: true },
  { name: "Mesh Work Space, Vietnam", work: "Workspace booking", year: "2022", logo: "meshvietnam", tall: true },
  { name: "Botflow, Netherlands", work: "AI automation", year: "2023", logo: "botflow" },
  { name: "Artisan Ceramics Ltd", work: "Production ERP", logo: "artisan-ceramics" },
  { name: "Cherry Button Ltd", work: "Manufacturing ERP", logo: "cherrybutton", tall: true },
  { name: "Dtech Corp Ltd", work: "Data management", logo: "dtech" },
  { name: "JR Recycling Solutions Ltd", work: "Recycling management", logo: "jrrecycle" },
  { name: "Nafisa Cattle House", work: "Farm management", logo: "nafisa-cattle", tall: true },
  { name: "SCS Express", work: "Logistics and shipping", logo: "scsexp", tall: true },
  { name: "Lexunion", work: "Legal case management", logo: "lexunion", tall: true },
];

export const STEPS = [
  { name: "We visit", text: "We sit with the people who do the work and write down how an order really moves through your company." },
  { name: "You see it", text: "We show the system with your own products, outlets and prices in it. You say what is wrong." },
  { name: "We move you in", text: "Customers, stock and balances come over from Excel or the old software. Each team is trained on its own part." },
  { name: "We stay", text: "After the first day we answer the phone, fix what comes up and add what you need next." },
];

export const LEADERS = [
  { name: "Shaikh Ferdous", role: "Founder and Chairman" }, { name: "Hasan Molla", role: "Managing Director" }, { name: "Olee Ahmmed", role: "Director, products and innovation" }, { name: "Muhammad Mahmudul Hoq FCA", role: "Consultant, accounts and tax" },
];
export const TEAM = [
  { group: "Software", people: [["Md. Ariful Hoque", "ERP specialist and server engineer"], ["Muhammad Fahim", "Full stack developer, finance and accounting"], ["Hujaifa Bashar", "Software engineer, HRM and payroll"], ["Kazi Atik Foysal", "Frontend developer"], ["Sabiha Ohi", "Web developer, Node.js"], ["Jahidul Hasan", "Server engineer"]] },
  { group: "Design, testing and support", people: [["Abia Zabran", "UI/UX designer"], ["Sabbir Hossain", "Graphics designer"], ["Rakibul Hasan", "Software quality tester"], ["Rakib Hasan Rafi", "Web research and automation"], ["Kazi Humira Haque", "Support officer, digital media"]] },
];

export const QUESTIONS = [
  { q: "How long until we can use it?", a: "Most projects take 3 to 12 months, depending on the size of the company. We do it in parts, so the first part is in use long before the last one is ready." },
  { q: "Can it work with the software we already have?", a: "Yes. We connect it to accounting software, websites, payment services and machines such as fingerprint readers, and we build the connection when there is none." },
  { q: "We have several outlets and warehouses. Is that a problem?", a: "No. Each outlet has its own counter, stock and staff. The owner sees all of them together or one at a time." },
  { q: "Who trains our staff?", a: "We do. Setup and basic training are part of every project, and each person learns only the screens of their own job." },
];
