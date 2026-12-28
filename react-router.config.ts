import { readdir, rename, rm, rmdir } from "node:fs/promises";
import { join } from "node:path";
import type { Config } from "@react-router/dev/config";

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
  },
} satisfies Config;
