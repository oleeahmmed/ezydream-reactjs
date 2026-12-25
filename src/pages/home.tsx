import { Agent } from "../agent";
import { SERVICES } from "../content";
import { Floor } from "../floor";
import { Icon } from "../icons";
import { Sites, Solutions, Steps } from "../parts";
import { Theatre } from "../theatre";
import { TryIt } from "../tryit";
import { Logos, World } from "../world";

const Hero = () => (
  <section className="hero">
    <div className="wrap">
      <div className="words">
        <h1>Easy software to run your business</h1>
        <p>Sales, stock, accounts, staff and salary in one place. And AI that picks up your phone and does the typing.</p>
        <div className="row"><a className="btn main big" href="/contact">Book a demo</a><a className="btn big" href="/demo"><Icon name="play" size={16} />Try the live demo</a></div>
      </div>
      <Floor />
    </div>
    <div className="wrap"><ul className="ruled services">{SERVICES.map((s) => <li key={s.name}><a href={s.to}><Icon name={s.icon} size={22} /><b>{s.name}</b><span>{s.text}</span></a></li>)}</ul></div>
  </section>
);

/** What is it, who uses it, how does it work, what is there, may I try it, what else do you do, where do we start. */
export default function Home() {
  return (
    <>
      <Hero /><Logos /><Theatre />
      <Solutions only={["erp", "crm", "pos", "accounting", "restaurant", "hotel"]} />
      <TryIt /><Agent />
      <Sites />
      <World title="Customers in five countries" text="Companies in Asia and Europe use what we make."><a className="more" href="/clients">See our clients<Icon name="right" size={16} /></a></World>
      <Steps />
    </>
  );
}
