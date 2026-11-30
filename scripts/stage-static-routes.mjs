// Next prerenders these routes. Publish them alongside the Worker so requests
// can use the deployment's assets without consulting the incremental cache.
import { copyFile } from "node:fs/promises";

const app = ".next/server/app";
const assets = ".open-next/assets";

await copyFile(`${app}/index.html`, `${assets}/index.html`);
for (const route of ["robots.txt", "sitemap.xml", "opengraph-image"]) {
  await copyFile(`${app}/${route}.body`, `${assets}/${route}`);
}
