# EzyDream website

React 19, TypeScript, Vite and three.js. 57 pages, each in Bangla (`/crm`) and in English (`/en/crm`): the first page, ERP for large companies (`/erp-implementation`), one for each of the 19 systems, one for each of 19 kinds of business (such as `/for-shop`), and why, software, demo, pricing, ai-agents, websites, clients, about, contact, faq, guides (and one page for each guide), support, terms, refund and privacy. The build writes every page as its own HTML file, so no server is needed and a page loads only its own code.

```
npm install
npm run dev      # http://localhost:5300
npm run build    # the finished site is in dist/
```

## Put it online

In Dokploy: new **Application**, this repository, build type **Dockerfile**, then the domain `ezydream.com` on port **80** with HTTPS. The site then follows every push.

On a web host with Apache, such as cPanel, put the contents of `dist/` into the folder of the domain, with the hidden file `.htaccess`: it makes `/crm` show `crm.html`.

## The demo

The systems and the users of the demo are in `src/names.ts`. The buttons open `https://erp.ezydream.com/?demo=crm`, which signs in by itself. A user has the name of its system, and the password is that name with 1234. The demo itself is in the folder `demo/` of the ERP repository.

## Where things are

- We are first a company that puts ERP into large companies, and also make small software. `src/company.tsx` has those parts (departments with real screens, projects, the five steps, what large companies ask), used on the first page and on `/erp-implementation`.
- The look is the ERP's own: `src/erp.css` has the header, the menus, the yellow cover, tables and cards. `src/tiles.tsx` draws the software as cards and as the list with a page beside it. Yellow (`--cover`) with black words and black buttons; blue only in the logo and in pictures of the software. `src/fresh.css` (loaded last) has the talk and the problems of a product page, the part about us on the first page, the garments ERP, the demo form and the window of the first visit.
- `src/pages/garments.tsx` and `src/garments.tsx`: the page `/garments-erp`. Its screens (`public/sys/garments-*`) are of our own garments ERP with made-up orders. It has no open demo: we show it ourselves.
- `src/meet.tsx`: the form in which a large company asks for a demo (`#meet`). It opens WhatsApp.
- `src/welcome.tsx`: the window of the first visit, for garments and large companies. The list `PAGES` there says where it opens; once a week for each visitor; a sheet at the bottom on a phone, because Google ranks pages lower that cover a whole phone screen.
- `src/font.css`: Google Sans, one font for Bangla and English, only the three alphabets we need.
- The top bar says "EzyDream" without "Limited". The full name stays in the footer and the legal pages.
- Search engines: titles and descriptions in `src/routes.ts`, the data for Google (JSON-LD) in `dataOf` of `src/server.tsx` and in `index.html`, the sitemap in `pages.mjs`. A title has at most 65 letters, a description 70 to 165. Skills for it: `.claude/skills/seo-*` and `openseo-*` (the last need the OpenSEO service for live numbers).
- Every text is written twice, next to each other: `["English", "বাংলা"]`. See `src/lang.ts`.
- `src/buyers.ts`: the kinds of business, their problems and the software for them.
- `src/names.ts`: the systems, and the headline and ticks of every thumbnail (`ADS`). `src/poster.tsx` draws the thumbnail.
- `src/content.ts`: every text about products, clients, websites, team, contact and questions. Change it here.
- `src/guides.ts`: the guides (articles). One entry is one page, and the list on `/guides` follows. Look here when a price changes.
- `src/price.ts`: the starting prices, and which system has which. Every page, the chat and the offer read them from here.
- `src/systems.ts`: the texts of the 19 systems.
- `src/pitch.ts`: what we say about each product (`PITCHES`), what we add on request (`more`), what we guarantee (`WORD`, the same as on the page about refunds) and work we made that is on no list (`ASKED`). `src/talk.tsx` draws it: the talk, the list the buyer makes and "not on our list". `src/promise.tsx` has the handover list that the visitor ticks, the four guarantees with their small pictures (`SCENES`, in the order of `WORD`) and the questions with a box for one more (`Asks`). `LAST` in `src/names.ts` is the last line of each page.
- `src/proof.tsx`: the warning about software from an ad (`Before`, on the first page and on `/why`) and the four facts next to the buttons (`Proof`). `src/pages/why.tsx`: the five questions, the old data, the office. `src/live.tsx`: the phone of the owner. `src/trust.css` is their look. They promise support for 24 hours: `CONTACT.help` in `src/content.ts` has the words.
- `src/routes.ts`: the list of pages with their titles and descriptions for Google. `src/pages/`: the pages. `src/pages/home.tsx` has the order of the parts on the first page.
- `src/pages/terms.tsx`, `privacy.tsx`, `refund.tsx`: the rules, drawn by `src/paper.tsx`. Change the date when you change the text.
- `src/layout.tsx`: the menu, the bar at the bottom of a phone, and the footer.
- `src/top.tsx`: the blue opening of a page. `src/studio.ts`: the 3D laptop, phone and things in it, for the pictures in `tools/` and, on a computer, live in the opening of a product page (`Show` in `src/top.tsx`: it follows the mouse and can be turned; a phone, a slow computer or less motion keeps the picture). `src/globe.ts`: the globe. `src/voice.ts`: the ball of dots of the voice agent. They load after the page.
- The parts of the first page: `src/guide.tsx` (what do you do?), `src/ripple.tsx` (one sale and who hears about it), `src/offer.tsx` (the price form), `src/faq.tsx` (questions). `src/agent.tsx` has the calls of the AI, on its own page. `src/parts.css` is their look.
- `src/ask.tsx`, `src/chat.tsx`: the chat.
- `src/motion.ts`: what moves while you scroll. It all stands still for people who asked their device for less motion. `src/depth.css` (loaded last) has the depth: the pile of ERP pages, the cubes, cards that lean to the mouse. Look at it with `npm run build` and `npm run preview`: in `npm run dev` these effects do not start.
- `src/styles.css`: the look. Colours, sizes and corners are the same as in the ERP (theme "Daylight").
- `pages.mjs`: runs after the build and writes the pages, the sitemap and `404.html`.
- `public/sys`: screens of the ERP with the demo, where EzyDream itself is the company. `crm-1` to `crm-4` are the four pictures of CRM, `crm-m` is the phone.
- `public/sites`, `public/clients`: client websites and logos.
- `public/art`: the 3D pictures without background. `public/share`: what Facebook and WhatsApp show for a link. `social/`: posts of 1080 x 1350 for Facebook and Instagram, not part of the website.

## The chat

The chat answers by itself, inside the browser: it looks for known words in the question (`SYSTEMS` and `ALL` in `src/chat.tsx`, in Bangla, English and Bangla with English letters). Add a word or an answer there. What it does not know goes to WhatsApp with the questions already in the message.

In `src/content.ts`, `CHAT` has two settings, both are set:

- `messenger`: the name of the Facebook page (`facebook.com/THIS`). Then the chat has a Messenger button.
- `chatwoot`: the address of your Chatwoot and the token of its website inbox. Then "Talk to a person" opens Chatwoot inside the website and our own box closes; if Chatwoot cannot load, WhatsApp opens. Nothing is loaded from it before that. We use the cloud, app.chatwoot.com, account of info@ezydream.com; greeting, office hours and notifications are set there, not in the code.

[docs/auto-reply.md](docs/auto-reply.md) has the texts for automatic answers in WhatsApp Business and Messenger.

## Counting visitors

`MEASURE` in `src/content.ts` holds the numbers of Google Analytics, the Meta Pixel, LinkedIn and Search Console. Empty means nothing is loaded. With a number, `src/measure.ts` counts pages and presses on WhatsApp, phone, Messenger, email, demo and forms, and the page Privacy says so. Build again after a change. `public/.htaccess` and `nginx.conf` send the addresses of the old website to the new pages.

## Add a system

1. `src/names.ts`: one line in `NAMES` and one in `ADS`. `src/systems.ts`: its page. `src/pitch.ts`: what we say about it. `src/content.ts`: `APPS`. `src/buyers.ts`: who it is for. `src/chat.tsx`: its words in `SYSTEMS`.
2. `src/studio.ts`: the things around the laptop. Then take the pictures (below) for `public/art`, `public/share` and `social`, and the screens for `public/sys`.
3. The demo needs a user with the same name.

## New pictures

While `npm run dev` runs, open `/tools/studio.html?key=pos` for the 3D picture, `/tools/poster.html?key=pos&lang=bn` for the picture of a link (1200 x 630) and `/tools/poster.html?key=pos&tall=1` for a post. After changing a headline, take the pictures again. `/tools/warning.html?lang=bn` and `&tall=1` make the pictures of the page `/why`. `/tools/garments.html?lang=bn` makes the one of `/garments-erp`. All pictures of links are yellow since 27 December 2026; those in `social/` are still blue.

The contact form has no server. It opens WhatsApp or the email program with the message filled in.
