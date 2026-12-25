/** The live demo. Every system has a user with its own name, and the password is the name with 1234. */
export const DEMO = "https://erp.ezydream.com";
export const demoLink = (key: string) => `${DEMO}/?demo=${key}`;
export const password = (key: string) => `${key}1234`;

/** The 12 systems, in the order of the menu. What the page of each one says is in systems.ts. */
export interface Name { key: string; icon: string; name: string; /** One line for lists. */ line: string }
export const NAMES: Name[] = [
  { key: "erp", icon: "chart", name: "Full ERP", line: "Your whole company in one software" },
  { key: "crm", icon: "handshake", name: "CRM and sales", line: "From the first call to the paid bill" },
  { key: "pos", icon: "store", name: "POS", line: "A fast counter for shops and super stores" },
  { key: "accounting", icon: "wallet", name: "Accounting", line: "Money, dues, VAT and real profit" },
  { key: "inventory", icon: "package", name: "Stock and purchase", line: "What you have, where it is, what to buy" },
  { key: "production", icon: "factory", name: "Production", line: "Recipes, daily work, cost and quality" },
  { key: "restaurant", icon: "fork", name: "Restaurant", line: "Tables, bills and the kitchen screen" },
  { key: "hotel", icon: "bed", name: "Hotel", line: "Rooms, bookings, check-in and bills" },
  { key: "hr", icon: "users", name: "HR and payroll", line: "Attendance, leave, salary and hiring" },
  { key: "project", icon: "kanban", name: "Project management", line: "Who does what, and by when" },
  { key: "helpdesk", icon: "lifebuoy", name: "Helpdesk", line: "Answer every customer, on time" },
  { key: "fleet", icon: "car", name: "Vehicles and repairs", line: "Cars, fuel, papers and machines" },
];
export const nameOf = (key: string) => NAMES.find((n) => n.key === key);
