import { readdir, rename, rm, rmdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { Config } from "@react-router/dev/config";

const SITE_URL = "https://stabalp.fr";
const NOT_IN_SITEMAP = ["404", "mentions-legales", "politique-de-confidentialite"];

export default {
  appDirectory: "src",
  buildDirectory: "dist",
  // Pas de serveur : chaque page est générée en HTML au moment du build
  ssr: false,
  // "/404" n'est pas une vraie route : elle tombe sur la route "*" (NotFound)
  prerender: ({ getStaticPaths }) => [...getStaticPaths(), "/404"],
  // contact/index.html -> contact.html : Netlify sert alors /contact directement,
  // sans rediriger vers /contact/, et utilise 404.html pour les pages inconnues.
  async buildEnd({ reactRouterConfig }) {
    const client = join(reactRouterConfig.buildDirectory, "client");
    const pages = (await readdir(client, { recursive: true }))
      .filter((file) => /[\\/]index\.html$/.test(file));
    for (const page of pages) {
      const folder = join(client, page, "..");
      await rename(join(client, page), `${folder}.html`);
      await rmdir(folder).catch(() => {}); // dossier conservé s'il contient des sous-pages
    }
    await rm(join(client, "__spa-fallback.html"), { force: true });

    const paths = pages
      .map((page) => page.replace(/\\/g, "/").replace(/\/index\.html$/, ""))
      .filter((path) => !NOT_IN_SITEMAP.includes(path))
      .sort();
    const urls = ["", ...paths].map((path) => `  <url><loc>${SITE_URL}/${path}</loc></url>`);
    await writeFile(
      join(client, "sitemap.xml"),
      `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`,
    );
  },
} satisfies Config;
