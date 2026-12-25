import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/** Every icon comes in six thicknesses. The site uses two, so the others are left out. The bar at the bottom of a phone also fills in the icon of the page you are on. */
const FILLED = /\/(House|Monitor)\.es\.js/;
const lightIcons = (): Plugin => ({
  name: "light-icons", apply: "build",
  transform(code, id) {
    if (!/@phosphor-icons\/react\/dist\/defs\/\w+\.es\.js/.test(id.replaceAll("\\", "/"))) return;
    const [head, ...entries] = code.split(/^ {2}\[$/m), last = entries.length - 1, end = entries[last]!.indexOf("\n  ]\n") + 5, tail = entries[last]!.slice(end);
    entries[last] = entries[last]!.slice(0, end); const use = FILLED.test(id.replaceAll("\\", "/")) ? ["regular", "bold", "fill"] : ["regular", "bold"];
    const kept = entries.filter((e) => use.includes(/"(\w+)"/.exec(e)![1]!));
    if (kept.length !== use.length) this.error("The icons look different from before. See lightIcons in vite.config.ts.");
    return { code: head + kept.map((e) => "  [" + e.trimEnd().replace(/,?$/, ",") + "\n").join("") + tail, map: null };
  },
});

export default defineConfig({ plugins: [react(), lightIcons()], base: "/", build: { manifest: true, chunkSizeWarningLimit: 700 }, server: { port: 5300 }, preview: { port: 5300 } });
