import { Agent } from "../agent";
import { HELPERS } from "../content";
import { Icon } from "../icons";
import { t, type W } from "../lang";
import { adOf } from "../names";
import { Head } from "../shared";
import { InWriting } from "../promise";
import { Build, Talk } from "../talk";
import { Top } from "../top";

const COLUMNS: W[] = [["The job", "কাজ"], ["What it does", "AI যা করে"], ["What you do", "আপনি যা করেন"]];
export default function Agents() {
  return (
    <>
      <Top at="ai-agents" kind={["AI agents", "AI এজেন্ট"]} icon="headset" title={adOf("agents")!.head} text={["It talks to your customer, looks at your stock and writes the order, also when your people are busy.", "আপনার লোক ব্যস্ত থাকলেও কাস্টমারের সাথে কথা বলে, স্টক দেখে, আর অর্ডার লিখে রাখে।"]} picture="agents" />
      <Talk at="ai-agents" />
      <Agent more={false} />
      <section>
        <div className="wrap">
          <Head title={["More work that AI can do for you", "AI আরও যা করতে পারে"]} text={["You stay the boss. The AI prepares the work, and you say yes or no.", "সিদ্ধান্ত আপনার। AI কাজ তৈরি করে, আপনি হ্যাঁ বা না বলেন।"]} />
          <div className="card table" role="table" aria-label={t("Work that AI can do for you", "AI যে কাজ করতে পারে")}>
            <div role="row" className="th">{COLUMNS.map((c) => <span role="columnheader" key={c[0]}>{t(c)}</span>)}</div>
            {HELPERS.map((h) => <div role="row" key={h.job[0]}><b role="cell"><Icon name={h.icon} size={20} />{t(h.job)}</b><span role="cell">{t(h.does)}</span><em role="cell">{t(h.you)}</em></div>)}
          </div>
        </div>
      </section>
      <Build at="ai-agents" />
      <InWriting at="ai-agents" />
    </>
  );
}
