// After the build: one file for each page, with its own title, and the list of pages for Google.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const site = "https://ezydream.com", made = "node_modules/.pages";
const { pages } = await import(pathToFileURL(`${made}/server.js`));
const parts = JSON.parse(readFileSync("dist/.vite/manifest.json", "utf8"));
/** The code of a page and what it needs, asked for together with the page. The 3D parts come later by themselves. */
const early = (file, all = new Set()) => { const p = parts[file]; if (p && !p.isEntry && !all.has(p.file)) { all.add(p.file); (p.imports ?? []).forEach((i) => early(i, all)); } return [...all]; };
const font = Object.values(parts).flatMap((p) => p.assets ?? []).find((f) => /latin-wght-normal/.test(f) && !/latin-ext/.test(f));
const shell = readFileSync("dist/index.html", "utf8"), safe = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
for (const p of pages) {
  const at = `${site}/${p.key}`, picture = `${site}/${p.picture}`;
  const html = shell
    .replace(/<title>.*?<\/title>/, () => `<title>${safe(p.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + safe(p.text)).replace(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + safe(p.title))
    .replace(/(<meta property="og:description" content=")[^"]*/, (_, a) => a + safe(p.text)).replace(/(<meta property="og:image" content=")[^"]*/, (_, a) => a + picture)
    .replace("</head>", () => `  <meta property="og:url" content="${at}" />\n    <link rel="canonical" href="${at}" />\n${font ? `    <link rel="preload" as="font" type="font/woff2" href="/${font}" crossorigin />\n` : ""}${early(`src/pages/${p.code}.tsx`).map((f) => `    <link rel="modulepreload" crossorigin href="/${f}" />\n`).join("")}  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${p.html}</div>`);
  if (!html.includes(p.html)) throw new Error(`The page ${at} is empty`);
  writeFileSync(`dist/${p.key || "index"}.html`, html);
}
// A wrong address: a short page with the way back.
writeFileSync("dist/404.html", readFileSync("dist/index.html", "utf8").replace(/<title>.*?<\/title>/, "<title>Page not found | EzyDream</title>").replace(/<script type="module".*?<\/script>/s, "").replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex" />').replace(/<main id="main">.*<\/main>/s, '<main id="main"><section><div class="wrap"><div class="head"><div><h2>We cannot find this page</h2><p>The address may be old or have a small mistake in it.</p></div></div><a class="btn main big" href="/">Go to the first page</a></div></section></main>'));
writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${site}/${p.key}</loc></url>`).join("\n")}\n</urlset>\n`);
writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
rmSync("dist/.vite", { recursive: true });
rmSync(made, { recursive: true });
console.log(`${pages.length} pages`);
