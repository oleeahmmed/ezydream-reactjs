# Automatic answers on WhatsApp and Messenger

Copy these texts into the apps. Both are free. The website opens the same WhatsApp number.

## WhatsApp Business app

Open the app, then **Settings → Business tools**.

**Greeting message** (goes out when somebody writes for the first time)

```
আসসালামু আলাইকুম, EzyDream-এ স্বাগতম!
আপনি কী করেন লিখুন: ১ স্কুল, ২ দোকান, ৩ রেস্টুরেন্ট, ৪ ফ্যাক্টরি, ৫ অফিস বা অন্য কিছু।
ততক্ষণে ফ্রি ডেমো চালিয়ে দেখতে পারেন: https://ezydream.com/demo
```

**Away message** (schedule: outside business hours)

```
ধন্যবাদ! আমাদের অফিস এখন বন্ধ।
সপ্তাহের ৭ দিনই খোলা, সকাল ৯টা থেকে সন্ধ্যা ৬টা।
আপনার নাম, প্রতিষ্ঠানের নাম আর কী লাগবে লিখে রাখুন, অফিস খুললে উত্তর দেব।
ডেমো এখনই খোলা: https://ezydream.com/demo
```

**Quick replies** (type `/` and the word while you are chatting)

| Word | Text |
| --- | --- |
| `/school` | স্কুল, কলেজ ও মাদ্রাসার জন্য: বেতন, হাজিরা, রেজাল্ট আর অভিভাবকের পাতা। এক ক্লিকে চালিয়ে দেখুন: https://erp.ezydream.com/?demo=school |
| `/pos` | দোকান ও সুপার শপের জন্য: বিল, স্টক, বাকি। নেট না থাকলেও বিল হয়। চালিয়ে দেখুন: https://erp.ezydream.com/?demo=pos |
| `/fashion` | কাপড় ও জুতার দোকানের জন্য: সাইজ, রং, বারকোড আর বদল। চালিয়ে দেখুন: https://erp.ezydream.com/?demo=fashion |
| `/pharmacy` | ফার্মেসির জন্য: ব্যাচ, মেয়াদ, পাতা আর অর্ডার লিস্ট। চালিয়ে দেখুন: https://erp.ezydream.com/?demo=pharmacy |
| `/dealer` | ডিলার ও SR দিয়ে বিক্রির জন্য: অর্ডার, গাড়ি, বাকি আর টার্গেট। চালিয়ে দেখুন: https://erp.ezydream.com/?demo=distribution |
| `/food` | রেস্টুরেন্টের জন্য: টেবিল, বিল আর কিচেনের স্ক্রিন। চালিয়ে দেখুন: https://erp.ezydream.com/?demo=restaurant |
| `/factory` | ফ্যাক্টরির জন্য: কাঁচামাল, প্রতিদিনের কাজ, খরচ। চালিয়ে দেখুন: https://erp.ezydream.com/?demo=production |
| `/hr` | হাজিরা, ছুটি আর বেতন এক জায়গায়। চালিয়ে দেখুন: https://erp.ezydream.com/?demo=hr |
| `/price` | ছোট সফটওয়্যার মাসে ৫০০ টাকা থেকে, ERP ২০,০০০ টাকা থেকে শুরু। ইউজার, শাখা বা মডিউল বেশি হলে একটু বাড়ে। সব দাম এখানে: https://ezydream.com/pricing |
| `/visit` | আপনার কাছে গিয়ে কাজটা দেখতে চাই। কবে আর কোন সময়ে আসলে সুবিধা? ঠিকানাটাও লিখে দিন। |
| `/address` | FIZ টাওয়ার (নিচতলা), প্লট ১২, রোড ০১, সেকশন ৭, মিরপুর আই/এ, ঢাকা ১২১৬। আসার আগে একটা ফোন দিন। |

## Messenger

In **Meta Business Suite → Inbox → Automations**:

- **Instant reply**: the greeting above.
- **Away message**: the away message above.
- **Frequently asked questions**: "স্কুলের সফটওয়্যার আছে?", "দাম কত?", "ডেমো কোথায়?", "অফিস কোথায়?" with the answers from the table.

Then put the name of the page into `CHAT.messenger` in `src/content.ts`, and the website shows a Messenger button.

## Chatwoot

Since 27 December 2026 the website chat uses Chatwoot's cloud (app.chatwoot.com, account of info@ezydream.com). The steps below are for moving it to our own server later.

Chatwoot puts the website chat, WhatsApp and Messenger into one inbox for the team. The Community Edition is free on your own server.

1. Install Chatwoot on the server and make your account there.
2. **Settings → Inboxes → Add inbox → Website**, with `ezydream.com`. Copy the website token.
3. Put the address and the token into `CHAT.chatwoot` in `src/content.ts` and build the website.

WhatsApp in Chatwoot needs the WhatsApp API of Meta, which can cost money for each message. The WhatsApp Business app does not. Look at the current prices of Meta first.
