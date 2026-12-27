import { createRoot, hydrateRoot } from "react-dom/client";
import "./font.css";
import "./styles.css";
import "./phone.css";
import "./parts.css";
import "./trust.css";
import "./price.css";
import "./erp.css";
import "./fresh.css";
import "./depth.css";
import { speak } from "./lang";
import { Layout } from "./layout";
import { measure } from "./measure";
import { motion } from "./motion";
import { isEnglish, pageAt, ROUTES } from "./routes";

const lang = isEnglish(location.pathname) ? "en" : "bn"; speak(lang); document.documentElement.lang = lang;
const root = document.getElementById("root")!, at = pageAt(location.pathname), { default: Page } = await ROUTES[at]!.load();
const app = <Layout at={at}><Page at={at} /></Layout>;
// The build already wrote the page into the file. While developing it is made here.
if (root.firstElementChild) hydrateRoot(root, app); else createRoot(root).render(app);
motion();
measure();
