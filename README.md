# EzyDream website

React 19, TypeScript, Vite and three.js. 22 pages: the first page, one for each of the 12 systems (such as `/crm`), and software, demo, ai-agents, websites, clients, about, contact, terms and privacy. The build writes every page as its own HTML file, so no server is needed and a page loads only its own code.

```
npm install
npm run dev      # http://localhost:5300
npm run build    # the finished site is in dist/
```

## Put it online

In Dokploy: new **Application**, this repository, build type **Dockerfile**, then the domain `ezydream.com` on port **80** with HTTPS. The site then follows every push.

On another web host, put the contents of `dist/` there. The host has to show `crm.html` for `/crm`.

## The demo

The systems and the users of the demo are in `src/names.ts`. The buttons open `https://erp.ezydream.com/?demo=crm`, which signs in by itself. A user has the name of its system, and the password is that name with 1234. The demo itself is in the folder `demo/` of the ERP repository.

## Where things are

- `src/content.ts`: every text about products, clients, websites, team, contact and questions. Change it here.
- `src/systems.ts`: the texts of the 12 systems.
- `src/routes.ts`: the list of pages with their titles and descriptions for Google. `src/pages/`: the pages. `src/pages/home.tsx` has the order of the parts on the first page.
- `src/pages/terms.tsx`, `src/pages/privacy.tsx`: the rules. Change the date when you change the text.
- `src/layout.tsx`: the menu, the bar at the bottom of a phone, and the footer.
- `src/scene.ts`: the 3D floor in the opening. `src/globe.ts`: the globe. `src/voice.ts`: the ball of dots of the voice agent. They load after the page.
- `src/theatre.tsx`, `src/motion.ts`: what moves while you scroll. It all stands still for people who asked their device for less motion.
- `src/styles.css`: the look. Colours, sizes and corners are the same as in the ERP (theme "Daylight").
- `pages.mjs`: runs after the build and writes the pages, the sitemap and `404.html`.
- `public/sys`: screens of the ERP with a made-up company, Shapla Foods. `crm-1` to `crm-4` are the four pictures of CRM, `crm-m` is the phone.
- `public/sites`, `public/clients`: client websites and logos.

The contact form has no server. It opens WhatsApp or the email program with the message filled in.
