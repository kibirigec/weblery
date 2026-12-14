import { mkdir } from "node:fs/promises";
import sharp from "sharp";
import { previewPath, publishedProjects } from "../src/config/projects.mjs";

// The ribbon and device frames only show the first screen. Keep the originals
// for the scrollable galleries, including phone captures over 12,000px tall.
await mkdir("public/portfolio/previews", { recursive: true });
for (const project of publishedProjects) {
  for (const item of project.gallery) {
    const source = item.poster || item.src;
    const [width, height] = item.type === "mobile" ? [540, 1160] : [1200, 660];
    await sharp("public" + source)
      .resize(width, height, { position: "top" })
      .webp({ quality: 86 })
      .toFile("public" + previewPath(project.slug, item.type));
  }
}
