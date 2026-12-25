import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/ibm-plex-sans";
import "./styles.css";
import { Layout } from "./layout";
import { motion } from "./motion";
import { pageAt, ROUTES } from "./routes";

const root = document.getElementById("root")!, at = pageAt(location.pathname), { default: Page } = await ROUTES[at]!.load();
const app = <Layout at={at}><Page at={at} /></Layout>;
// The build already wrote the page into the file. While developing it is made here.
if (root.firstElementChild) hydrateRoot(root, app); else createRoot(root).render(app);
motion();
