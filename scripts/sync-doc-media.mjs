// Copies screenshots from content/docs/<section>/img/ to public/docs-media/<section>/
// (gitignored), so docs and their images live together in content/docs/.
import fs from "node:fs";
import path from "node:path";

const src = path.join(process.cwd(), "content", "docs");
const out = path.join(process.cwd(), "public", "docs-media");
fs.rmSync(out, { recursive: true, force: true });
let n = 0;
for (const section of fs.readdirSync(src, { withFileTypes: true })) {
  if (!section.isDirectory()) continue;
  const img = path.join(src, section.name, "img");
  if (!fs.existsSync(img)) continue;
  fs.mkdirSync(path.join(out, section.name), { recursive: true });
  for (const f of fs.readdirSync(img)) {
    if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) continue;
    fs.copyFileSync(path.join(img, f), path.join(out, section.name, f));
    n++;
  }
}
console.log(`[docs] copied ${n} images to public/docs-media/`);
