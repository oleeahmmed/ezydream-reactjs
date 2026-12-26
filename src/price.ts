import { num, type W } from "./lang";

/** The starting prices, in taka. Small and middle ones are paid each month, the large ones start at a sum. What it really costs is in the written offer. */
export const SMALL = 500, MIDDLE = 1000, LARGE = 20000;
const OF: Record<string, number> = { pos: SMALL, crm: SMALL, project: SMALL, helpdesk: SMALL, fleet: SMALL, erp: LARGE, production: LARGE };
/** Every other system is a middle one. Websites and AI are made to order, so they have no starting price. */
export const startOf = (key: string) => OF[key] ?? (key === "agents" || key === "web" ? 0 : MIDDLE);
const comma = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ",");
const bangla = (n: number) => comma(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]!);
export const taka = (n: number) => `৳ ${num(comma(n))}`;
/** "From Tk 500 a month". */
export const fromText = (n: number): W => (n >= LARGE ? [`From Tk ${comma(n)}`, `${bangla(n)} টাকা থেকে শুরু`] : [`From Tk ${comma(n)} a month`, `মাসে ${bangla(n)} টাকা থেকে শুরু`]);
