import type { W } from "./lang";

/** What we tell a buyer about one product, as if we sat next to them. The words between stars stand out. */
export interface Pitch {
  title: W;
  /** 1: what they know from other software or from their day. 2: what is wrong with that. 3: what they get from us. */ says: [W, W, W];
  /** Things that are not in the demo and that we add when somebody needs them. */ more: [W, W, W, W];
  /** Only for pages without a list in systems.ts. */ has?: W[];
}

export const PITCHES: Record<string, Pitch> = {
  crm: {
    title: ["There are many big CRMs. *Do you need one that big?*", "বাজারে বড় CRM অনেক আছে। *আপনার কি এত বড়টা লাগবে?*"],
    says: [
      ["The famous CRM programs are good, no doubt about it. The trouble starts after you buy one. It has so many features that your seller is back at the notebook a few weeks later.", "নামকরা CRM সফটওয়্যারগুলো নিঃসন্দেহে ভালো। ঝামেলা শুরু হয় কেনার পর। এত ফিচার যে সেলসের লোক কদিন চালিয়ে আবার খাতায় ফিরে যান।"],
      ["How many of those features do you really need? Why pay every month for something you will never open?", "ওই ফিচারগুলোর কয়টা আপনার আসলেই দরকার? যেটা কোনোদিন খুলবেন না, তার জন্য প্রতি মাসে টাকা দেবেন কেন?"],
      ["From us you get *exactly as much as you need*: leads, daily tasks, email campaigns, quotes, orders, invoices and the reports of your sales team, all in one place. Do you need WhatsApp marketing too? Tell us, and we add it.", "আমাদের কাছে পাবেন *ঠিক যতটুকু আপনার দরকার*। লিড, প্রতিদিনের কাজ, ইমেইল ক্যাম্পেইন, কোটেশন, অর্ডার, ইনভয়েস আর সেলস টিমের রিপোর্ট, সব এক জায়গায়। WhatsApp মার্কেটিং লাগবে? বলুন, যোগ করে দেব।"],
    ],
    more: [["WhatsApp marketing", "WhatsApp মার্কেটিং"], ["Commission for each seller", "সেলসের লোকের কমিশন"], ["Leads from Facebook forms", "ফেসবুক ফর্ম থেকে লিড"], ["SMS when the order leaves", "মাল বের হলে কাস্টমারকে SMS"]],
  },
  pos: {
    title: ["The counter needs three things. *Why learn thirty?*", "কাউন্টারে লাগে তিনটা কাজ। *ত্রিশটা শিখবেন কেন?*"],
    says: [
      ["You have seen the big POS of the super stores. It works well. But the person at your counter does three things all day: scan, take the money, print the bill. Every other button only makes them nervous.", "সুপার শপের বড় POS নিশ্চয়ই দেখেছেন। জিনিস ভালো। কিন্তু আপনার কাউন্টারে যিনি বসেন, তাঁর সারা দিনের কাজ তিনটা: স্ক্যান, টাকা নেওয়া, বিল। বাকি বাটনগুলো দেখলে শুধু ভয় লাগে।"],
      ["The paper book is no better. The cash does not match at night, nobody remembers who took what on credit, and when you are not in the shop, your mind still is.", "খাতাতেও শান্তি নেই। রাতে ক্যাশ মেলে না, কে কত বাকি নিল মনে থাকে না। আর দোকানে না থাকলেও মনটা দোকানেই পড়ে থাকে।"],
      ["Here one scan makes the bill. bKash, Nagad, cash and due are counted apart, and the stock goes down by itself. When the internet stops, you go on selling. *And you sit at home and see what came in today.*", "এখানে স্ক্যান করলেই বিল। বিকাশ, নগদ, ক্যাশ, বাকি আলাদা থাকে, স্টক নিজেই কমে। নেট গেলেও বিক্রি থামে না। *আর আপনি বাসায় বসেই দেখেন আজ কত হলো।*"],
    ],
    more: [["Digital scale for loose goods", "খোলা মালের জন্য ডিজিটাল স্কেল"], ["Second screen for the customer", "কাস্টমারের জন্য আলাদা স্ক্রিন"], ["Bill by SMS", "SMS-এ বিল"], ["Warranty cards", "ওয়ারেন্টি কার্ড"]],
  },
  school: {
    title: ["Your work is to run a school, *not to search the fee book*", "আপনার কাজ স্কুল চালানো, *বকেয়ার খাতা ঘাঁটা না*"],
    says: [
      ["Perhaps you know this story. A school buys software. After a few months one person in the office uses it, and the results are made in Excel again.", "এমন গল্প হয়তো আপনিও শুনেছেন। স্কুল সফটওয়্যার কিনল। কয়েক মাস পর অফিসের একজন ছাড়া কেউ চালায় না, রেজাল্ট আবার সেই এক্সেলেই।"],
      ["It is not the fault of the teachers. Nobody thought of them when the software was made.", "দোষ শিক্ষকদের না। বানানোর সময় তাঁদের কথা কেউ ভাবেইনি।"],
      ["With ours, a teacher calls the roll on the phone and types only the marks. GPA, places and progress reports are made from them. Guardians see fees and results on their own phone. *A kindergarten and a madrasah do not need the same thing, so we do not give them the same thing.*", "আমাদেরটায় শিক্ষক ফোনেই হাজিরা নেন, আর শুধু নম্বর লেখেন। GPA, মেধাক্রম, প্রগ্রেস রিপোর্ট নিজে তৈরি হয়। অভিভাবক নিজের ফোনে বেতন আর রেজাল্ট দেখেন। *কিন্ডারগার্টেন আর মাদ্রাসার দরকার এক না, তাই দুজনকে এক জিনিস দিই না।*"],
    ],
    more: [["SMS to guardians", "অভিভাবককে SMS"], ["Fees by bKash on the internet", "অনলাইনে বিকাশে বেতন"], ["Library", "লাইব্রেরি"], ["School bus and routes", "স্কুল বাস ও রুট"]],
  },
  erp: {
    title: ["An ERP that follows your company, *not the other way round*", "কোম্পানি ERP-র নিয়মে নয়, *ERP চলবে কোম্পানির নিয়মে*"],
    says: [
      ["The well-known ERP programs are strong, but your people have to learn their way of working. In a factory or a group with its own rules, that is where most of the trouble starts.", "নামকরা ERP গুলো শক্তিশালী, কিন্তু আপনার লোককে তাদের নিয়মে কাজ শিখতে হয়। নিজের নিয়মে চলা ফ্যাক্টরি বা গ্রুপে ঝামেলার শুরু সেখানেই।"],
      ["We begin at your place. We sit with production, store, accounts and HR, and write down how a purchase is approved, how cost is counted and which report the management reads.", "আমরা শুরু করি আপনার অফিস থেকে। প্রোডাকশন, স্টোর, হিসাব আর HR-এর সাথে বসে লিখে নিই কেনাকাটা কে অনুমোদন করেন, খরচ কীভাবে ধরা হয়, ম্যানেজমেন্ট কোন রিপোর্ট দেখে।"],
      ["Then the ERP is set up that way. *It goes live one department after the other,* so the work never stops. And if you have three branches and one accountant, you start with just the part that hurts most.", "তারপর ERP সাজাই সেভাবে। *এক এক বিভাগ করে চালু হয়,* তাই কাজ থামে না। আর আপনার যদি তিনটা শাখা আর একজন হিসাবরক্ষক থাকে, তাহলে যেটা সবচেয়ে ভোগাচ্ছে শুধু সেটা দিয়ে শুরু করুন।"],
    ],
    more: [["Your own approval steps", "নিজের নিয়মে অনুমোদনের ধাপ"], ["A report just as you draw it", "আপনার আঁকা ছকেই রিপোর্ট"], ["A link to software you already use", "এখনকার সফটওয়্যারের সাথে সংযোগ"], ["Your own forms and papers", "নিজের ফর্ম ও কাগজের নকশা"]],
  },
  fashion: {
    title: ["The shirt is there. *But is the size?*", "শার্ট তো আছে। *সাইজটা আছে?*"],
    says: [
      ["A customer likes a panjabi and asks for size 42. The boy goes to the store, looks for ten minutes and comes back without it. By then the customer is in the shop next door.", "কাস্টমারের পাঞ্জাবি পছন্দ, চাইলেন ৪২ সাইজ। দোকানের ছেলেটা গুদামে গিয়ে দশ মিনিট খুঁজে খালি হাতে ফিরল। ততক্ষণে কাস্টমার পাশের দোকানে।"],
      ["An ordinary shop software says: 30 panjabis. It does not say that 20 of them are size 38.", "সাধারণ সফটওয়্যার বলে পাঞ্জাবি আছে ৩০টা। তার ২০টাই যে ৩৮ সাইজ, সেটা বলে না।"],
      ["With ours you see the sizes and colours in one table. Each one has its own sticker, so the counter only scans. *And before Eid you know which size to buy more of.*", "আমাদেরটায় এক টেবিলে সব সাইজ আর রং। প্রতিটার আলাদা স্টিকার, কাউন্টারে শুধু স্ক্যান। *আর ঈদের আগেই জানবেন কোন সাইজ বেশি আনতে হবে।*"],
    ],
    more: [["Your shop on the internet", "অনলাইনেও আপনার দোকান"], ["Commission of each seller", "সেলসম্যানের কমিশন"], ["SMS when new goods arrive", "নতুন মাল এলে কাস্টমারকে SMS"], ["Your own design for the sticker", "নিজের ডিজাইনের স্টিকার"]],
  },
  pharmacy: {
    title: ["You sell medicine. *Who watches the expiry?*", "ওষুধ বেচেন আপনি। *মেয়াদ দেখে কে?*"],
    says: [
      ["A pharmacy has thousands of medicines, and each box has another date. Nobody can keep that in mind, and nobody has the time to turn every box around.", "একটা ফার্মেসিতে হাজার হাজার ওষুধ, প্রতি বক্সের আলাদা তারিখ। এত কিছু মনে রাখা যায় না, প্রতিটা বক্স উল্টে দেখার সময়ও নেই।"],
      ["So it is found when it is too late. The company does not take it back any more, and the loss is yours.", "তাই চোখে পড়ে যখন, তখন দেরি হয়ে গেছে। কোম্পানি আর ফেরত নেয় না, লোকসান আপনার।"],
      ["Here you type the expiry once, when you buy. The batch that ends first is sold first, and you get a list of what has to go back. *An expired medicine does not go on a bill at all.*", "এখানে কেনার সময় একবার মেয়াদ লিখুন। যেটা আগে শেষ, সেটা আগে বিক্রি হয়, আর কোনটা ফেরত দেবেন তার তালিকা পাবেন। *মেয়াদ শেষ ওষুধ বিলেই উঠবে না।*"],
    ],
    more: [["Reminder for patients", "রোগীকে ওষুধ শেষের আগে মনে করানো"], ["Orders from home by phone", "বাসা থেকে ফোনে অর্ডার"], ["Bill by SMS", "SMS-এ বিল"], ["Discount card for customers", "কাস্টমারের ডিসকাউন্ট কার্ড"]],
  },
  distribution: {
    title: ["Your goods are in the market. *Where is the money?*", "মাল মার্কেটে। *টাকা কোথায়?*"],
    says: [
      ["Five sales reps go out in the morning. In the evening you get five papers, two of them wet from the rain, and one rep who switched the phone off.", "সকালে পাঁচজন SR বের হলেন। সন্ধ্যায় হাতে পেলেন পাঁচটা কাগজ, দুইটা বৃষ্টিতে ভেজা, আর একজনের ফোন বন্ধ।"],
      ["Then the van goes, some goods come back, some money is missing, and it takes until midnight to find out in which shop.", "এরপর গাড়ি গেল, কিছু মাল ফেরত এলো, কিছু টাকা কম। কোন দোকানে গরমিল, বের করতে রাত বারোটা।"],
      ["With ours the order comes from the phone of the rep, the van gets its load sheet, and each shop is settled by itself. *You see at any time what every shop, every dealer and every rep still owes you.*", "আমাদেরটায় অর্ডার আসে SR-এর ফোন থেকে, গাড়ির লোড শিট তৈরি, আর প্রতি দোকানের হিসাব আলাদা মেলে। *কোন দোকান, কোন ডিলার, কোন SR-এর কাছে কত টাকা, যেকোনো সময় দেখবেন।*"],
    ],
    more: [["Sales reps live on a map", "ম্যাপে SR কোথায়, লাইভ"], ["Stock of each van", "প্রতি গাড়ির আলাদা স্টক"], ["Orders without internet", "নেট ছাড়া অর্ডার নেওয়া"], ["SMS to the shop with its due", "দোকানদারকে বাকির SMS"]],
  },
  build: {
    title: ["The rod is sold. *Is the money in your hand?*", "রড তো বিক্রি হলো। *টাকা হাতে এলো?*"],
    says: [
      ["A contractor takes two tons today, sends half of the money, and takes one more ton next week for another site. After a month, both of you have a different number.", "ঠিকাদার আজ দুই টন নিলেন, অর্ধেক টাকা দিলেন। পরের সপ্তাহে আরেক সাইটের জন্য আরও এক টন। মাস শেষে আপনার হিসাব এক, তাঁর হিসাব আরেক।"],
      ["The software of a grocery shop does not help. It does not know a ton from a bundle, and the price of rod is another one every morning.", "মুদি দোকানের সফটওয়্যারে এর সমাধান নেই। সেটা টন আর বান্ডিলের তফাত বোঝে না, আর রডের দাম তো রোজ সকালে নতুন।"],
      ["This one was made for rod and cement. *The price of the day, the weight, the truck and the due of each site come from one bill.* You ask for your money with the right number.", "এটা রড-সিমেন্টের ব্যবসার জন্যই বানানো। *দিনের দাম, ওজন, ট্রাক আর সাইটের বাকি, সব আসে এক বিল থেকে।* পাওনা চাইতে গেলে সংখ্যাটা নিয়ে আর তর্ক হয় না।"],
    ],
    more: [["SMS for dues", "বাকির SMS"], ["Numbers from your weighing scale", "ওজনের স্কেল থেকে সরাসরি সংখ্যা"], ["Orders of dealers by phone", "ডিলার ফোনেই অর্ডার দেবে"], ["Your own bill design", "নিজের নকশার বিল"]],
  },
  isp: {
    title: ["The bill is due, the line is on. *Who pays for that?*", "বিল বাকি, লাইন চালু। *লোকসানটা কার?*"],
    says: [
      ["On the tenth, the collector goes out with a book. Some are not at home, some say they have paid. The line goes on for all of them.", "মাসের দশ তারিখ, কালেক্টর খাতা নিয়ে বের হলেন। কেউ বাসায় নেই, কেউ বলেন দিয়ে দিয়েছি। লাইন কিন্তু সবারই চলছে।"],
      ["To cut one line, somebody opens the router and looks for the name. When the money comes, somebody has to do it again.", "একটা লাইন কাটতে রাউটার খুলে নাম খুঁজতে হয়। টাকা এলে আবার খুঁজে চালু করতে হয়।"],
      ["Here the bills are made by themselves, and the collector takes the money on the phone. *Not paid: the line stops on the day that you choose. Paid: it is on again.* You see each area from your home.", "এখানে বিল নিজেই তৈরি হয়, কালেক্টর টাকা তোলেন ফোনে। *বাকি থাকলে আপনার ঠিক করা দিনে লাইন বন্ধ, টাকা এলে আবার চালু।* কোন এলাকায় কত উঠল, বাসায় বসেই দেখেন।"],
    ],
    more: [["Bills paid by bKash on the internet", "অনলাইনে বিকাশে বিল"], ["Accounts for your resellers", "রিসেলারের আলাদা হিসাব"], ["Link to your OLT", "OLT-র সাথে সংযোগ"], ["An app with your name", "আপনার নামে নিজের অ্যাপ"]],
  },
  showroom: {
    title: ["You sold the fridge. *When does the last installment come?*", "ফ্রিজ তো দিলেন। *শেষ কিস্তিটা কবে পাবেন?*"],
    says: [
      ["Selling by installments brings customers. It also brings a book with forty names, and each of them pays on another day.", "কিস্তিতে দিলে কাস্টমার বাড়ে। সাথে বাড়ে একটা খাতা, চল্লিশটা নাম, আর চল্লিশজনের চল্লিশ রকম তারিখ।"],
      ["Then somebody comes with a phone: it is under warranty, I bought it here. Now find the bill.", "এর মধ্যে একজন ফোন নিয়ে হাজির: ওয়ারেন্টি আছে, আপনার এখান থেকেই নিয়েছি। এবার বিল খুঁজুন।"],
      ["Type the IMEI or the chassis number and you see the bill, the warranty and the installments. *In the morning you know who has to pay today, and who is late.*", "IMEI বা চেসিস নম্বর লিখলেই বিল, ওয়ারেন্টি আর কিস্তি সামনে। *সকালেই জানবেন আজ কার দেওয়ার কথা, আর কে দেরি করছেন।*"],
    ],
    more: [["SMS before the installment", "কিস্তির আগের দিন SMS"], ["Your products on a website", "ওয়েবসাইটে আপনার পণ্য"], ["Installments by bank card", "ব্যাংক কার্ডে EMI"], ["Commission of each seller", "সেলসম্যানের কমিশন"]],
  },
  accounting: {
    title: ["Not at the end of the year. *Know today if you earn or lose.*", "বছর শেষে না, *আজই জানুন লাভ না লস*"],
    says: [
      ["There is famous accounting software, and your accountant probably knows it well. But when you ask what you earned, the answer is: sir, let the month end first.", "হিসাবের নামকরা সফটওয়্যার আছে, আপনার হিসাবরক্ষকও হয়তো ভালোই চেনেন। কিন্তু যখন জিজ্ঞেস করেন লাভ কত হলো, উত্তর আসে: স্যার, মাসটা শেষ হোক।"],
      ["It is your money, and you hear about it last. Is that right?", "টাকা আপনার, অথচ খবরটা পান সবার শেষে। এটা কি ঠিক?"],
      ["Here the accounts follow each bill. Who owes you, what is in the bank, and if this month is a gain or a loss: you see it on the phone. The numbers for the Mushak forms come from the same bills. *It has what your accountant asks for, in words that you understand.*", "এখানে বিল হলেই হিসাব হয়ে যায়। কে কত বাকি, ব্যাংকে কত, এই মাসে লাভ না লস, সব ফোনেই। মূসক ফর্মের হিসাবও আসে ওই বিল থেকে। *হিসাবরক্ষক যা চান সব আছে, আর লেখা এমন ভাষায় যা আপনিও বোঝেন।*"],
    ],
    more: [["Reports in the form of your bank", "ব্যাংক যেভাবে চায় সেই রিপোর্ট"], ["Loans and instalments", "ব্যাংক লোন ও কিস্তি"], ["Profit of each project", "প্রতি প্রজেক্টের লাভ-ক্ষতি"], ["Data from your old software", "পুরোনো সফটওয়্যারের হিসাব আনা"]],
  },
  inventory: {
    title: ["Goods that do not move *are money that does not move*", "গুদামে পড়ে থাকা মাল মানে *আটকে থাকা টাকা*"],
    says: [
      ["Something that has not moved for six months is cash on a shelf. And when the thing people want has run out, your customer is in the shop next door.", "যে মাল ছয় মাস নড়ে না, সেটা তাকে সাজিয়ে রাখা টাকা। আর যেটা শেষ, তার কাস্টমার এখন পাশের দোকানে।"],
      ["Big warehouse software can even give orders to robots. Your questions are simpler: what do I have, where is it, and what must I buy now?", "বড় গুদামের সফটওয়্যার রোবটও চালাতে পারে। আপনার প্রশ্ন আরও সোজা: কী আছে, কোথায় আছে, আর এখনই কোনটা কিনতে হবে?"],
      ["Take goods in, send them out and count them with a phone or a scanner. You hear about it before something ends or expires. *If your trade has no batches and no expiry dates, they are not on your screen either.*", "ফোন বা স্ক্যানার দিয়েই মাল নিন, পাঠান, গুনুন। স্টক কমলে বা মেয়াদ ফুরানোর আগে জানতে পারবেন। *আপনার ব্যবসায় ব্যাচ-মেয়াদ না লাগলে, স্ক্রিনেও ওগুলো থাকবে না।*"],
    ],
    more: [["Labels in your own size", "নিজের মাপে লেবেল"], ["Approval before buying", "কেনার আগে অনুমোদন"], ["Import costs in the price", "আমদানির খরচসহ আসল দাম"], ["Stock of your van sellers", "ভ্যান সেলসের মালের হিসাব"]],
  },
  production: {
    title: ["You guess the price. *Do you guess the profit too?*", "দাম ধরেন আন্দাজে। *লাভটাও কি আন্দাজে?*"],
    says: [
      ["You made a lot and you sold a lot, and still there is little money at the end of the month. Where did it go: materials, waste, or a price that was too low?", "অনেক মাল তৈরি হলো, বিক্রিও হলো। তবু মাস শেষে হাতে টাকা কম। গেল কোথায়? কাঁচামালে, নষ্টে, না কম দামে বেচায়?"],
      ["The software of big factories knows the answer. But it wants a team to set it up and a team to feed it.", "বড় ফ্যাক্টরির সফটওয়্যার এর উত্তর জানে। তবে সেটা বসাতে একটা টিম লাগে, চালাতে আরেকটা।"],
      ["We begin with one question: what does one piece really cost you? Then come the materials, the work of the day and the quality checks. *A bakery does not work like a ceramics factory, so we look at yours first and build it around that.*", "আমরা শুরু করি একটা প্রশ্ন দিয়ে: এক পিস বানাতে আসলে কত খরচ? তারপর কাঁচামাল, রোজকার কাজ, মান যাচাই। *বেকারির কাজ আর সিরামিকের কাজ এক না। তাই আগে আপনার ফ্যাক্টরি দেখি, তারপর সাজাই।*"],
    ],
    more: [["Wages by the piece", "পিস হিসাবে মজুরি"], ["Waste of each shift", "প্রতি শিফটের নষ্টের হিসাব"], ["Work that others do for you", "বাইরে করানো কাজের হিসাব"], ["Numbers from your machines", "মেশিন থেকে সরাসরি সংখ্যা"]],
  },
  restaurant: {
    title: ["The food is good. *Why are the guests angry?*", "রান্না তো ভালো। *গেস্ট বিরক্ত কেন?*"],
    says: [
      ["Nothing is wrong with the cooking. The paper got lost in the kitchen, the kacchi of table 4 went to table 7, and the bill took fifteen minutes.", "রান্নার দোষ না। অর্ডারের কাগজটা কিচেনে হারিয়েছে, ৪ নম্বর টেবিলের কাচ্চি গেছে ৭ নম্বরে, আর বিল আসতে লেগেছে পনেরো মিনিট।"],
      ["The software of the big chains would solve it. It also brings a hundred things that your twenty tables will never need.", "বড় চেইনের সফটওয়্যার কিনলে এগুলো মেটে। সাথে এমন অনেক কিছুও আসে, যা আপনার বিশটা টেবিলে কোনোদিন লাগবে না।"],
      ["The waiter taps the phone, the cook looks at the screen, the bill is ready. That is all. *The software follows the way your restaurant works, not the other way round.*", "ওয়েটার ফোনে চাপেন, শেফ স্ক্রিনে দেখেন, বিল তৈরি। ব্যস, এটুকুই। *আপনার রেস্টুরেন্ট যেভাবে চলে, সফটওয়্যার সেভাবেই চলবে। আপনাকে বদলাতে হবে না।*"],
    ],
    more: [["Guests order with a QR code", "QR কোডে গেস্ট নিজেই অর্ডার"], ["Table booking on the internet", "অনলাইনে টেবিল বুকিং"], ["List for the delivery riders", "ডেলিভারি রাইডারের তালিকা"], ["Service charge by your rules", "নিজের নিয়মে সার্ভিস চার্জ"]],
  },
  hotel: {
    title: ["One room, two families at the desk. *What does that cost you?*", "এক রুম, দাঁড়িয়ে দুই পরিবার। *ক্ষতিটা কত টাকার?*"],
    says: [
      ["Thursday night, every room is taken. Two families wait for the key of the same room, and the book has both names.", "বৃহস্পতিবার রাত, হোটেল ভরা। এক রুমের চাবির জন্য দাঁড়িয়ে দুই পরিবার, খাতায় দুজনেরই নাম।"],
      ["The software of a five star hotel does not let this happen. Its price has five stars too.", "পাঁচ তারকা হোটেলের সফটওয়্যার এটা হতে দেয় না। তার দামটাও পাঁচ তারকা।"],
      ["Ours does not let it happen either: one room, one night, one guest. Room, food and laundry are on one bill. *A guest house with ten rooms gets software for ten rooms, at a price for ten rooms.*", "আমাদেরটাও হতে দেয় না। এক রুম, এক রাত, একজনেরই। ভাড়া, খাবার, লন্ড্রি সব এক বিলে। *দশ রুমের গেস্ট হাউস পাবে দশ রুমের মতো সফটওয়্যার, দশ রুমের মতো দামে।*"],
    ],
    more: [["Booking on your own website", "নিজের ওয়েবসাইটে বুকিং"], ["Other prices in the season", "মৌসুম ধরে আলাদা ভাড়া"], ["Commission of travel agents", "ট্রাভেল এজেন্টের কমিশন"], ["Guest list in the form you must give", "থানায় দেওয়ার গেস্ট তালিকা"]],
  },
  hr: {
    title: ["Why is there a quarrel *on every salary day?*", "বেতনের দিন অফিসে *তর্ক হয় কেন?*"],
    says: [
      ["My two days of leave were approved. Where is my overtime? It may be right or wrong, and the attendance book cannot tell you.", "\"আমার তো দুই দিন ছুটি মঞ্জুর ছিল।\" \"ওভারটাইম কই?\" কথাটা ঠিক হতে পারে, ভুলও হতে পারে। হাজিরা খাতা দেখে বলার উপায় নেই।"],
      ["Foreign HR software has a lot in it. But the rules are the rules of somebody else. Yours are different: your shifts, your bonus for full attendance, your two Eid bonuses.", "বিদেশি HR সফটওয়্যারে অনেক কিছু আছে, তবে নিয়মগুলো অন্যের। আপনার শিফট আলাদা, হাজিরা বোনাস আলাদা, দুই ঈদের বোনাসও আছে।"],
      ["Here the attendance comes from the machine or the phone, leave is approved on the phone, and the salary sheet is ready at the end of the month. *Tell us your rules, and the salary is counted by them.*", "এখানে হাজিরা আসে মেশিন বা ফোন থেকে, ছুটি মঞ্জুর হয় ফোনে, মাস শেষে বেতন শিট তৈরি। *আপনার নিয়মটা বলুন, হিসাব সেই নিয়মেই হবে।*"],
    ],
    more: [["Wages by the piece", "পিস হিসাবে মজুরি"], ["Salary file for your bank", "ব্যাংকে পাঠানোর বেতন ফাইল"], ["Payslip by SMS", "SMS-এ বেতনের খবর"], ["Your own bonus rules", "নিজের বোনাসের নিয়ম"]],
  },
  project: {
    title: ["How far is it? *How often must you ask?*", "\"কাজটা কতদূর?\" *আর কতবার জিজ্ঞেস করবেন?*"],
    says: [
      ["You give the work in a WhatsApp group. It sinks under two hundred messages. The night before delivery you learn that nobody has started.", "কাজ দিলেন WhatsApp গ্রুপে। দুইশো মেসেজের নিচে সেটা হারাল। ডেলিভারির আগের রাতে জানলেন, কেউ ধরেইনি।"],
      ["The foreign tools for this are excellent. Many of them cost money for each person, every month, in dollars.", "এই কাজের বিদেশি সফটওয়্যারগুলো চমৎকার। তবে অনেকগুলোতেই মাথা গুনে টাকা, প্রতি মাসে, ডলারে।"],
      ["One board with all the work, and each task has one person and one date. You see what is late before the customer does. *The steps on the board are the steps of your work.*", "এক বোর্ডে সব কাজ, প্রতিটার একজন মানুষ আর একটা তারিখ। দেরি হলে কাস্টমারের আগে আপনি জানেন। *আপনার কাজের যে ধাপ, বোর্ডেও সেই ধাপ।*"],
    ],
    more: [["A page for your customer", "কাস্টমারের দেখার পাতা"], ["Hours of each person", "কে কত ঘণ্টা কাজ করল"], ["Daily report with photos from the site", "সাইট থেকে ছবিসহ দৈনিক রিপোর্ট"], ["Cost of each project", "প্রতি প্রজেক্টের খরচ"]],
  },
  helpdesk: {
    title: ["An angry customer calls. *A silent one just leaves.*", "রাগী কাস্টমার ফোন করেন। *চুপচাপ যিনি, তিনি চলে যান।*"],
    says: [
      ["Somebody who calls and shouts still gives you a chance. Somebody who says nothing and goes away is lost, and you never learn why.", "যিনি ফোন করে রাগ দেখান, তিনি অন্তত আপনাকে একটা সুযোগ দেন। যিনি কিছু না বলে চলে যান, তাঁর কথা আপনি জানতেই পারেন না।"],
      ["The big support programs are made for call centers with hundreds of people. Your team may have three.", "বড় সাপোর্ট সফটওয়্যার বানানো হয় কয়েকশো লোকের কল সেন্টারের জন্য। আপনার টিমে হয়তো তিনজন।"],
      ["So here is something for a team of three: each complaint has a number, one person and a time limit, and the customer sees with a link how far it is. *What is late turns red before the customer has to call again.*", "তাই তিনজনের টিমের মতো করেই বানানো: প্রতি অভিযোগের একটা নম্বর, একজন দায়িত্বে, একটা সময়সীমা। কতদূর হলো কাস্টমার লিংকেই দেখেন। *দেরি হলে লাল হয়ে যায়, কাস্টমার আবার ফোন করার আগেই।*"],
    ],
    more: [["Facebook messages as tickets", "ফেসবুকের মেসেজ থেকে টিকিট"], ["Warranty check by number", "নম্বর দিয়ে ওয়ারেন্টি দেখা"], ["Visits of your technicians", "টেকনিশিয়ানের ভিজিট"], ["SMS when it is solved", "সমাধান হলে SMS"]],
  },
  fleet: {
    title: ["Your money keeps the cars running. *Which one eats the most?*", "গাড়ি চলে আপনার টাকায়। *কোনটা বেশি খায়, জানেন?*"],
    says: [
      ["The fuel slip is in the pocket of the driver, nobody remembers the date of the fitness paper, and the service comes after the van has stopped.", "তেলের স্লিপ ড্রাইভারের পকেটে, ফিটনেসের তারিখ কারো মনে নেই, আর সার্ভিস হয় গাড়ি বসে যাওয়ার পর।"],
      ["There is huge software for companies with hundreds of cars. For your five vans and two ovens it is a cannon to kill a mosquito.", "শত শত গাড়ির কোম্পানির জন্য বিশাল সফটওয়্যার আছে। আপনার পাঁচটা ভ্যান আর দুইটা ওভেনের জন্য সেটা মশা মারতে কামান দাগা।"],
      ["Fuel, service and paper dates of each car are on one page, and you get a warning before a paper ends. *Your machines, fridges and generator go on the same list.*", "প্রতি গাড়ির তেল, সার্ভিস আর কাগজের তারিখ এক পাতায়, মেয়াদ শেষের আগেই জানাবে। *মেশিন, ফ্রিজ, জেনারেটরও রাখতে পারবেন একই তালিকায়।*"],
    ],
    more: [["Where each car is (GPS)", "গাড়ি এখন কোথায় (GPS)"], ["Trip money of the drivers", "ড্রাইভারের ট্রিপের টাকা"], ["Bills of the fuel station", "পাম্পের বিল মেলানো"], ["History of each tyre", "টায়ারের হিসাব"]],
  },
  web: {
    title: ["You have a Facebook page. *Do you have a shop of your own?*", "ফেসবুক পেজ তো আছে। *নিজের দোকান আছে?*"],
    says: [
      ["Selling on a page is fine. But you tell every single person the price, and if the page is closed one day, your customers are gone with it.", "পেজে বিক্রি হচ্ছে, ভালো কথা। কিন্তু দাম বলতে হয় প্রতিজনকে আলাদা করে। আর পেজটা কোনোদিন বন্ধ হলে কাস্টমারও সাথে যায়।"],
      ["A ready-made site is cheap, and it looks like all the others. When you want to change something later, whom do you ask?", "রেডিমেড সাইট সস্তা, তবে দেখতে সবার মতোই। পরে কিছু বদলাতে চাইলে বলবেন কাকে?"],
      ["We look at your products and your customers first, and then we design. It opens quickly on a phone, and the orders can go into your stock and accounts. *After it is online, you still have our phone number.*", "আমরা আগে আপনার পণ্য আর কাস্টমার দেখি, তারপর ডিজাইন করি। ফোনে দ্রুত খোলে, অর্ডার সরাসরি আপনার স্টক আর হিসাবে যেতে পারে। *সাইট চালু হওয়ার পরও ফোন দিলে আমাদেরই পাবেন।*"],
    ],
    has: [["Pages about your company", "কোম্পানির পরিচয়ের পাতা"], ["Products with photos and prices", "ছবি ও দামসহ পণ্য"], ["Basket and orders", "কার্ট ও অর্ডার"], ["Payment on the website", "ওয়েবসাইটেই পেমেন্ট"], ["Delivery charge by area", "এলাকা ধরে ডেলিভারি চার্জ"], ["Notices and news", "নোটিশ ও খবর"], ["Contact and WhatsApp", "যোগাযোগ ও WhatsApp"], ["Bangla and English", "বাংলা ও ইংরেজি"], ["Orders go into your ERP", "অর্ডার সরাসরি ERP-তে"]],
    more: [["Link to your courier", "কুরিয়ারের সাথে সংযোগ"], ["Wholesale prices for dealers", "ডিলারের আলাদা দাম"], ["Products in the Facebook shop", "ফেসবুক শপেও পণ্য"], ["A login for your customers", "কাস্টমারের নিজের লগইন"]],
  },
  agents: {
    title: ["It is ten at night. *Whom does your customer call?*", "রাত দশটায় কাস্টমার *কাকে ফোন দেবেন?*"],
    says: [
      ["The shop is closed or everybody is busy. The phone rang and nobody picked up. Your customer called the next number.", "দোকান বন্ধ, নয়তো সবাই ব্যস্ত। ফোন বাজল, কেউ ধরল না। কাস্টমার পরের নম্বরে ফোন দিলেন।"],
      ["Many chatbots only repeat what they have learned. You ask for the price, and they thank you for your message.", "অনেক চ্যাটবট মুখস্থ কথা বলে। দাম জিজ্ঞেস করলে উত্তর দেয়: মেসেজ দেওয়ার জন্য ধন্যবাদ।"],
      ["Ours looks at your stock and your prices before it answers, writes down the order and passes the call to you when it has to. *You decide which work the AI does and which work stays with people.*", "আমাদেরটা আপনার স্টক আর দাম দেখে উত্তর দেয়, অর্ডার লিখে রাখে, দরকার হলে কল আপনাকে দেয়। *কোন কাজ AI করবে আর কোনটা মানুষ, ঠিক করবেন আপনি।*"],
    ],
    has: [["Answer phone calls", "ফোন ধরা"], ["Reply on WhatsApp", "WhatsApp-এ উত্তর"], ["Reply on Messenger", "Messenger-এ উত্তর"], ["Write down orders", "অর্ডার লিখে রাখা"], ["Tell price and stock", "দাম ও স্টক জানানো"], ["Type in supplier bills", "সাপ্লায়ারের বিল তোলা"], ["Call back old customers", "পুরোনো কাস্টমার ফেরানো"], ["Sort complaints", "অভিযোগ ভাগ করা"], ["Find a number for you", "হিসাব খুঁজে দেওয়া"]],
    more: [["Book appointments", "সিরিয়াল বা অ্যাপয়েন্টমেন্ট"], ["Remind people of dues", "বাকি টাকা মনে করানো"], ["Report of the day every night", "রাতে সারা দিনের রিপোর্ট"], ["Work with your own software", "আপনার সফটওয়্যারের সাথে কাজ"]],
  },
};
export const pitchOf = (at: string) => PITCHES[{ websites: "web", "ai-agents": "agents" }[at] ?? at];

/** What we promise in writing. The same rules are on the page about refunds: change both. */
export const WORD: { icon: string; name: W; text: W }[] = [
  { icon: "pen", name: ["The price comes first", "দাম আগে লেখা থাকে"], text: ["You know the whole price before the work starts.", "কাজ শুরুর আগেই পুরো দাম জানবেন, লিখিত।"] },
  { icon: "clipboard", name: ["Nothing is left out", "দরকারি কিছু বাদ যায় না"], text: ["You check your list line by line. We are done when every line is done.", "নিজের তালিকা মিলিয়ে বুঝে নেবেন। সব লাইন মিললে তবেই কাজ শেষ।"] },
  { icon: "check", name: ["Not right? We correct it", "কথামতো না চললে ঠিক করে দিই"], text: ["If it does not do what the agreement says, we correct it without extra money.", "চুক্তিতে লেখা কাজ সফটওয়্যার না করলে ঠিক করে দেব, বাড়তি টাকা ছাড়াই।"] },
  { icon: "tag", name: ["Nothing you do not need", "বাড়তি কিছু চাপাই না"], text: ["What you do not need is not on your screen and not in your price.", "যা লাগবে না, তা স্ক্রিনেও থাকবে না, দামেও না।"] },
];

/** Work that is on no list here and that we made for somebody who asked. The names are in CLIENTS. */
export const ASKED: { icon: string; name: W; who: string }[] = [
  { icon: "truck", name: ["Courier", "কুরিয়ার"], who: "SCS Express" }, { icon: "pen", name: ["Law office", "ল অফিস"], who: "Lexunion" }, { icon: "home", name: ["Cattle farm", "গরুর খামার"], who: "Nafisa Cattle House" }, { icon: "monitor", name: ["Laptop rental", "ল্যাপটপ ভাড়া"], who: "Laptop Rental" }, { icon: "repeat", name: ["Recycling", "রিসাইক্লিং"], who: "JR Recycling Solutions" }, { icon: "buildings", name: ["Desk booking", "ডেস্ক বুকিং"], who: "Mesh Work Space" },
];
