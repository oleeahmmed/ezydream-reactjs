import type { ComponentType } from "react";
import { nameOf, NAMES } from "./names";

type Page = Promise<{ default: ComponentType<{ at: string }> }>;
/** Every page: what Google and WhatsApp show, and the code for it. A device only gets the code of the page it opens. */
export const ROUTES: Record<string, { title: string; text: string; load: () => Page }> = {
  "": { title: "EzyDream Limited: ERP, POS, accounting, HR and AI agents", text: "Easy software to run your business: sales, stock, accounts, staff and salary in one place, AI that answers your phone, and websites. In Dhaka since 2015.", load: () => import("./pages/home") },
  software: { title: "Business software for every company | EzyDream", text: "12 systems that work together: ERP, CRM, POS, accounting, stock, production, restaurant, hotel, HR, projects, helpdesk and vehicles. Each one has a live demo.", load: () => import("./pages/software") },
  demo: { title: "Live demo of all systems | EzyDream", text: "Try the ERP, POS, accounting, hotel and restaurant software now. Users and passwords are on this page.", load: () => import("./pages/demo") },
  "ai-agents": { title: "AI agents that answer your phone | EzyDream", text: "AI that talks to your customers, looks at your stock and writes the order.", load: () => import("./pages/agents") },
  websites: { title: "Websites, online shops and custom software | EzyDream", text: "Websites and online shops that we made, and software that is built for one company.", load: () => import("./pages/websites") },
  clients: { title: "Companies that work with us | EzyDream", text: "Companies in Bangladesh, India, Saudi Arabia, Vietnam and the Netherlands use our software.", load: () => import("./pages/clients") },
  about: { title: "About us | EzyDream Limited, Dhaka", text: "Who we are, what we made since 2015, and how we work with you.", load: () => import("./pages/about") },
  contact: { title: "Contact and free demo | EzyDream", text: "Call, write on WhatsApp or visit us in Mirpur, Dhaka.", load: () => import("./pages/contact") },
  terms: { title: "Terms and conditions | EzyDream", text: "The rules for this website, the live demo and our work.", load: () => import("./pages/terms") },
  privacy: { title: "Privacy | EzyDream", text: "What we know about you when you use this website, and what we do with it.", load: () => import("./pages/privacy") },
  ...Object.fromEntries(NAMES.map((s) => [s.key, { title: `${s.name} software in Bangladesh | EzyDream`, text: `${s.line}. Look at the pictures and try the live demo.`, load: () => import("./pages/system") }])),
};
export const pageAt = (path: string) => { const at = path.replace(/^\/+|(\.html)?\/*$/g, "").replace(/^index$/, ""); return at in ROUTES ? at : ""; };
export const isSystem = (at: string) => !!nameOf(at);
