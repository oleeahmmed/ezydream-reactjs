import { createRoot } from "react-dom/client";
import "@fontsource-variable/ibm-plex-sans";
import "@fontsource-variable/anek-bangla";
import "../src/styles.css";
import { CONTACT } from "../src/content";
import { Icon } from "../src/icons";
import { speak, t } from "../src/lang";
import { ADS } from "../src/names";
import { Poster } from "../src/poster";

// ?key=pos&lang=bn&tall=1. Tall is 1080 x 1350 for Facebook and Instagram, the other one is 1200 x 630 for shared links.
const q = new URLSearchParams(location.search), tall = q.has("tall"), lang = q.get("lang") === "en" ? "en" : "bn"; speak(lang); document.documentElement.lang = lang;
const phone = CONTACT.phones[0]!.replace("+880 ", "0"), logo = <span className="own"><img src="/mark.webp" alt="" />EzyDream</span>;
createRoot(document.getElementById("root")!).render(
  <div className={tall ? "sheet-tall" : "sheet-wide"}><Poster ad={ADS.find((a) => a.key === q.get("key"))!} tone="blue" wide={!tall} foot={tall
    ? <div className="band"><div>{logo}<span>{t("Free demo", "ফ্রি ডেমো")}: ezydream.com</span></div><b><Icon name="whatsapp" weight="bold" size={56} />{phone}</b></div>
    : <div className="band">{logo}<span>{t("Open the free demo", "ফ্রি ডেমো দেখুন")}</span></div>} /></div>);
