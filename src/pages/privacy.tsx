import { CONTACT } from "../content";
import { Paper } from "../paper";

export default function Privacy() {
  return <Paper title="Privacy" text="What we know about you when you use this website, and what we do with it." day="25 December 2026" parts={[
    ["In short", <ul><li>This website sets no cookies and has no advertising and no visitor counting.</li><li>The form does not send anything to us by itself.</li><li>The demo is open to everybody, so never type real data there.</li></ul>],
    ["When you visit", <p>Like every website, our server sees the internet address of your device, the page and the time. We use this only to keep the website running and safe.</p>],
    ["When you write to us", <p>The form on the contact page opens WhatsApp or your email program with your message in it. Nothing is sent before you press send there. Then we have your name, your number and what you wrote, and use it to answer you and to prepare your demo. WhatsApp and your email service have their own privacy rules.</p>],
    ["The live demo", <><p>The demo needs one cookie, so that you stay signed in, and keeps a few settings on your device. What you type can be seen by other visitors, and is deleted every night.</p><p>All people and companies in the demo are made up.</p></>],
    ["If you are our customer", <p>The data in your own system belongs to you. We look at it only to set up the system, to solve a problem or to help you. The details are in our agreement with you.</p>],
    ["Who else gets it", <p>We do not sell your data. We give it to others only when the law says so, or when you ask us to.</p>],
    ["Your choice", <p>You can ask what we know about you, and you can ask us to correct or delete it. Write to <a href={`mailto:${CONTACT.mail}`}>{CONTACT.mail}</a> or call {CONTACT.phones[0]}.</p>],
  ]} />;
}
