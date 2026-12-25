import { to } from "../lang";
import { CONTACT } from "../content";
import { Paper } from "../paper";

export default function Terms() {
  return <Paper title="Terms and conditions" text="The rules for this website, for the live demo and for our work, in short words." day="25 December 2026" parts={[
    ["Who we are", <p>EzyDream Limited, {CONTACT.street[0]}, {CONTACT.area[0]}, Bangladesh. When we write "we", we mean this company. When we write "you", we mean everybody who uses this website, the demo or our software.</p>],
    ["This website", <><p>You may read this website and share links to it. The texts, pictures and the EzyDream logo belong to us. The names and logos of other companies belong to them.</p><p>We try to keep everything here correct, but there can be mistakes. What we promise you for a project is only what is written in our agreement with you.</p></>],
    ["The live demo", <><p>The demo is free and is only for trying the software. Please keep to these rules:</p><ul><li>Do not type real names, phone numbers, card numbers or secrets. Other visitors use the same demo and can see them.</li><li>Do not try to break it, to get into other systems from it, or to upload harmful files.</li><li>Do not run your business in it. Everything you type is deleted every night.</li></ul><p>We can stop or change the demo at any time.</p></>],
    ["Prices and orders", <p>There are no prices on this website. After we have talked with you, you get a written offer. An order starts when both sides have agreed to it in writing. That agreement says what we make, what it costs, when you pay and when it is ready.</p>],
    ["Changes and cancelling", <p>If you want to change or stop a project, or want money back, the written agreement between us decides. If something is not clear, call us first. Most things can be solved by talking.</p>],
    ["Your data", <p>What you put into your own system belongs to you. How we handle data is on the page <a href={to("privacy")}>Privacy</a>.</p>],
    ["Other websites", <p>This website has links to websites of our customers and to services such as WhatsApp and Google Maps. They have their own rules, and we do not decide what is on them.</p>],
    ["Law", <p>The law of Bangladesh applies to these terms.</p>],
    ["Questions", <p>Write to <a href={`mailto:${CONTACT.mail}`}>{CONTACT.mail}</a> or call {CONTACT.phones[0]}. When we change these terms, the new text and its date are on this page.</p>],
  ]} />;
}
