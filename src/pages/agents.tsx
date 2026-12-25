import { Agent } from "../agent";
import { HELPERS } from "../content";
import { Icon } from "../icons";
import { Head } from "../shared";

export default function Agents() {
  return (
    <>
      <Agent full />
      <section>
        <div className="wrap">
          <Head title="More work that AI can do for you" text="You stay the boss. The AI prepares the work, and you say yes or no." />
          <div className="card table" role="table" aria-label="Work that AI can do for you">
          <div role="row" className="th"><span role="columnheader">The job</span><span role="columnheader">What it does</span><span role="columnheader">What you do</span></div>
          {HELPERS.map((h) => <div role="row" key={h.job}><b role="cell"><Icon name={h.icon} size={20} />{h.job}</b><span role="cell">{h.does}</span><em role="cell">{h.you}</em></div>)}
        </div>
        </div>
      </section>
    </>
  );
}
