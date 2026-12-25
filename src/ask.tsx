import { lazy, Suspense, useEffect, useState } from "react";
import { buyerOf } from "./buyers";
import { Icon } from "./icons";
import { t } from "./lang";
import { nameOf } from "./names";

const Chat = lazy(() => import("./chat"));
/** The round button of the chat. The chat itself is fetched when it is opened. After half a minute it says hello once, on a computer only. */
export function Ask({ at }: { at: string }) {
  const [open, set] = useState(false), [first, ask] = useState(""), [hint, setHint] = useState(false), about = nameOf(at)?.name ?? buyerOf(at)?.name;
  useEffect(() => {
    const go = (e: Event) => { ask((e as CustomEvent<string>).detail); set(true); setHint(false); }; addEventListener("ask", go);
    let was = true; try { was = !!sessionStorage.getItem("hello"); } catch { /* Then no hello. */ }
    const w = was || innerWidth < 1100 ? 0 : setTimeout(() => { setHint(true); try { sessionStorage.setItem("hello", "1"); } catch { /* It may come again. */ } }, 30000);
    return () => { removeEventListener("ask", go); clearTimeout(w); };
  }, []);
  return (
    <>
      {hint && !open && <div className="hello"><button onClick={() => { setHint(false); set(true); }}>{about ? t(`Questions about: ${about[0]}? Ask here.`, `"${about[1]}" নিয়ে প্রশ্ন আছে? এখানে লিখুন।`) : t("Which one is right for you? Ask here.", "কোনটা আপনার জন্য ঠিক? এখানে জিজ্ঞেস করুন।")}</button><button onClick={() => setHint(false)} aria-label={t("Close", "বন্ধ করুন")}><Icon name="x" size={14} /></button></div>}
      <button className={open ? "float open" : "float"} aria-expanded={open} onClick={() => { setHint(false); set(!open); }}><Icon name={open ? "x" : "chat"} size={26} weight="bold" /><span>{t("Ask us", "প্রশ্ন করুন")}</span></button>
      {open && <Suspense fallback={null}><Chat at={at} first={first} close={() => set(false)} /></Suspense>}
    </>
  );
}
