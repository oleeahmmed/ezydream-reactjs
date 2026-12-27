// After the build: one file for each page, with its own title, and the list of pages for Google.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const site = "https://ezydream.com", made = "node_modules/.pages";
const { pages, proof } = await import(pathToFileURL(`${made}/server.js`));
const parts = JSON.parse(readFileSync("dist/.vite/manifest.json", "utf8"));
/** The code of a page and what it needs, asked for together with the page. The 3D parts come later by themselves. */
const early = (file, all = new Set()) => { const p = parts[file]; if (p && !p.isEntry && !all.has(p.file)) { all.add(p.file); (p.imports ?? []).forEach((i) => early(i, all)); } return [...all]; };
const files = Object.values(parts).flatMap((p) => p.assets ?? []), font = (test) => { const f = files.find((x) => test.test(x)); if (!f) throw new Error(`No font for ${test}`); return `    <link rel="preload" as="font" type="font/woff2" href="/${f}" crossorigin />\n`; };
const fonts = { en: font(/sans-latin-wght-normal/), bn: font(/sans-bengali-wght-normal/) + font(/sans-latin-wght-normal/) };
const shell = readFileSync("dist/index.html", "utf8"), safe = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
mkdirSync("dist/en", { recursive: true });
const twin = (p) => pages.find((x) => x.key === p.key && x.lang !== p.lang), full = (path) => (path === "/" ? `${site}/` : site + path);
for (const p of pages) {
  const at = full(p.path), bn = p.lang === "bn" ? at : full(twin(p).path), en = p.lang === "en" ? at : full(twin(p).path), t = (name, text) => [new RegExp(`(<meta (?:name|property)="${name}" content=")[^"]*`), (_, a) => a + safe(text)];
  if (!existsSync(`dist/${p.picture}`)) throw new Error(`No picture ${p.picture} for ${p.path}`);
  const html = shell
    .replace('<html lang="bn">', `<html lang="${p.lang}">`).replace(/<title>.*?<\/title>/, () => `<title>${safe(p.title)}</title>`)
    .replace(...t("description", p.text)).replace(...t("og:title", p.title)).replace(...t("og:description", p.text)).replace(...t("og:image", `${site}/${p.picture}`)).replace(...t("og:locale", p.lang === "bn" ? "bn_BD" : "en_US"))
    .replace("</head>", () => (p.data.length ? `    <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": p.data }).replace(/</g, "\\u003c")}</script>
` : "") + "</head>")
    .replace("</head>", () => `${proof ? `  <meta name="google-site-verification" content="${safe(proof)}" />\n  ` : ""}  <meta property="og:url" content="${at}" />\n    <link rel="canonical" href="${at}" />\n    <link rel="alternate" hreflang="bn" href="${bn}" />\n    <link rel="alternate" hreflang="en" href="${en}" />\n    <link rel="alternate" hreflang="x-default" href="${bn}" />\n${fonts[p.lang]}${early(`src/pages/${p.code}.tsx`).map((f) => `    <link rel="modulepreload" crossorigin href="/${f}" />\n`).join("")}  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${p.html}</div>`);
  if (!html.includes(p.html)) throw new Error(`The page ${at} is empty`);
  writeFileSync(`dist${p.path === "/" ? "/index" : p.path}.html`, html);
}
// A wrong address: a short page with the way back.
writeFileSync("dist/404.html", readFileSync("dist/index.html", "utf8").replace(/<title>.*?<\/title>/, "<title>Page not found | EzyDream</title>").replace(/<script type="module".*?<\/script>/s, "").replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex" />').replace(/\s*<link rel="alternate"[^>]*>/g, "").replace(/<main id="main">.*<\/main>/s, '<main id="main"><section><div class="wrap"><div class="head"><div><h2>পাতাটা পাওয়া যায়নি</h2><p>ঠিকানায় ছোট ভুল থাকতে পারে। We cannot find this page.</p></div></div><a class="btn main big" href="/">প্রথম পাতায় যান</a></div></section></main>'));
writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${pages.map((p) => { const bn = p.lang === "bn" ? p : twin(p), en = p.lang === "en" ? p : twin(p); return `  <url><loc>${full(p.path)}</loc><xhtml:link rel="alternate" hreflang="bn" href="${full(bn.path)}"/><xhtml:link rel="alternate" hreflang="en" href="${full(en.path)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${full(bn.path)}"/></url>`; }).join("\n")}\n</urlset>\n`);
writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
rmSync("dist/.vite", { recursive: true });
rmSync(made, { recursive: true });
console.log(`${pages.length} pages`);
