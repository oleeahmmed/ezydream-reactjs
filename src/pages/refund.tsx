import { CONTACT } from "../content";
import { t } from "../lang";
import { Paper } from "../paper";

export default function Refund() {
  return <Paper title={["Refund and cancelling", "টাকা ফেরত ও বাতিল"]} text={["What happens when you change your mind, before and after the work has started.", "কাজ শুরুর আগে বা পরে মত বদলালে কী হবে।"]} day={["26 December 2026", "২৬ ডিসেম্বর ২০২৬"]} parts={[
    [["Before you order", "অর্ডারের আগে"], ["The demo, talking about your work and the written offer cost nothing. You can say no at any time, and you do not have to say why.", "ডেমো, আপনার কাজ নিয়ে কথা বলা আর লিখিত অফার, কোনোটাতেই টাকা লাগে না। যেকোনো সময় না বলতে পারেন, কারণও বলতে হবে না।"]],
    [["When the work has started", "কাজ শুরু হলে"], ["Every project has a written agreement. It says which payments there are, what each one is for, and what comes back to you if the project stops early. Read this part before you agree, and ask us if a word is not clear.", "প্রতি প্রজেক্টের লিখিত চুক্তি থাকে। কোন কোন কিস্তি, কোনটা কিসের জন্য, আর মাঝপথে থামলে কত ফেরত পাবেন, সব সেখানে লেখা। রাজি হওয়ার আগে এই অংশটা পড়ুন, না বুঝলে জিজ্ঞেস করুন।"]],
    [["If something does not work", "কিছু কাজ না করলে"], ["Tell us first. If the software does not do what the agreement says, we correct it without extra money.", "আগে আমাদের জানান। চুক্তিতে যা লেখা আছে সফটওয়্যার তা না করলে আমরা বাড়তি টাকা ছাড়াই ঠিক করে দিই।"]],
    [["Services that you pay for every month or year", "মাসিক বা বার্ষিক সেবা"], ["Your agreement says how to stop such a service and from which day. Before it ends, save your lists as Excel files, or ask us for your data.", "এমন সেবা কীভাবে আর কবে থেকে বন্ধ হবে, চুক্তিতে লেখা থাকে। শেষ হওয়ার আগে তালিকাগুলো এক্সেলে নামিয়ে নিন, বা আমাদের কাছে ডেটা চেয়ে নিন।"]],
    [["How to ask", "কীভাবে জানাবেন"], () => <>{t("Write to", "লিখুন")} <a href={`mailto:${CONTACT.mail}`}>{CONTACT.mail}</a>{t(" with the name of your company, what you want to stop or get back, and why. You get our answer in writing.", ", সাথে কোম্পানির নাম, কী বাতিল করতে বা ফেরত পেতে চান আর কেন। উত্তর লিখেই পাবেন।")}</>],
    [["Something is not clear?", "বুঝতে সমস্যা?"], [`Call ${CONTACT.phones[0]}. Most things can be solved by talking.`, `${CONTACT.phones[0]} নম্বরে ফোন দিন। বেশির ভাগ জিনিস কথা বললেই মিটে যায়।`]],
  ]} />;
}
