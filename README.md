# EzyDream website

React 19, TypeScript, Vite and three.js. 32 pages, each in Bangla (`/crm`) and in English (`/en/crm`): the first page, one for each of the 12 systems, one for each of 10 kinds of business (such as `/for-shop`), and software, demo, ai-agents, websites, clients, about, contact, terms and privacy. The build writes every page as its own HTML file, so no server is needed and a page loads only its own code.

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

- Every text is written twice, next to each other: `["English", "বাংলা"]`. See `src/lang.ts`.
- `src/buyers.ts`: the kinds of business, their problems and the software for them.
- `src/names.ts`: the systems, and the headline and ticks of every thumbnail (`ADS`). `src/poster.tsx` draws the thumbnail.
- `src/content.ts`: every text about products, clients, websites, team, contact and questions. Change it here.
- `src/systems.ts`: the texts of the 12 systems.
- `src/routes.ts`: the list of pages with their titles and descriptions for Google. `src/pages/`: the pages. `src/pages/home.tsx` has the order of the parts on the first page.
- `src/pages/terms.tsx`, `src/pages/privacy.tsx`: the rules. Change the date when you change the text.
- `src/layout.tsx`: the menu, the bar at the bottom of a phone, and the footer.
- `src/top.tsx`: the blue opening of a page. `src/studio.ts`: the 3D laptop, phone and things in it, live on the first page. `src/globe.ts`: the globe. `src/voice.ts`: the ball of dots of the voice agent. They load after the page.
- `src/theatre.tsx`, `src/motion.ts`: what moves while you scroll. It all stands still for people who asked their device for less motion.
- `src/styles.css`: the look. Colours, sizes and corners are the same as in the ERP (theme "Daylight").
- `pages.mjs`: runs after the build and writes the pages, the sitemap and `404.html`.
- `public/sys`: screens of the ERP with the demo, where EzyDream itself is the company. `crm-1` to `crm-4` are the four pictures of CRM, `crm-m` is the phone.
- `public/sites`, `public/clients`: client websites and logos.
- `public/art`: the 3D pictures without background. `public/share`: what Facebook and WhatsApp show for a link. `social/`: posts of 1080 x 1350 for Facebook and Instagram, not part of the website.

## New pictures

While `npm run dev` runs, open `/tools/studio.html?key=pos` for the 3D picture, `/tools/poster.html?key=pos&lang=bn` for the picture of a link (1200 x 630) and `/tools/poster.html?key=pos&tall=1` for a post. After changing a headline, take the pictures again.

The contact form has no server. It opens WhatsApp or the email program with the message filled in.
