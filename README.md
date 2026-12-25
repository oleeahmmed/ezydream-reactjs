# EzyDream website

React 19, TypeScript, Vite and three.js. One page, no server needed.

```
npm install
npm run dev      # http://localhost:5300
npm run build    # the finished site is in dist/
```

Put the contents of `dist/` on any web host.

- `src/content.ts`: every text about products, clients, websites, team, contact and questions. Change it here.
- `src/scene.ts`: the 3D floor in the opening. It is loaded after the page; until then `public/floor*.webp` shows.
- `src/voice.ts`: the ball of dots of the voice agent.
- `src/styles.css`: the look. Colours, sizes and corners are the same as in the ERP (theme "Daylight").
- `public/erp`, `public/phone`, `public/cut`: screens of the ERP with a made-up company, Shapla Foods.
- `public/sites`, `public/clients`: client websites and logos.

The contact form has no server. It opens WhatsApp or the email program with the message filled in.
