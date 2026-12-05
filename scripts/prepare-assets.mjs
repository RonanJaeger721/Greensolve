import sharp from "sharp";
import { writeFile, mkdir } from "node:fs/promises";
await mkdir("public/brand", { recursive: true });
const geometry = `<path d="M49 8 18 26v39l19 11 16-10-18-10V36l31-18Z" fill="currentColor"/><path d="m69 24-27 16v13l19 11-26 15 15 9 31-18V49L62 38l-14 8 16 9v7l-6 3 15-9V39l-11-6Z" fill="currentColor"/><path d="M9 64C-2 35 21 6 54 5 30 12 10 34 9 64ZM39 91c27 1 49-17 53-42 6 30-22 48-53 42Z" fill="#82a65a"/><path d="M66 7c13-6 23 0 26 12-13 4-22 0-26-12Z" fill="#82a65a"/>`;
for (const [variant, color] of [
  ["light", "#174c3a"],
  ["dark", "#f8f8f4"],
]) {
  const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" style="color:${color}">${geometry}</svg>`;
  const horizontal = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="160" viewBox="0 0 720 160" style="color:${color}"><g transform="translate(10 12) scale(1.4)">${geometry}</g><path d="M164 30v100" stroke="${color}" stroke-width="1"/><text x="188" y="90" font-family="Georgia,serif" font-size="61" letter-spacing="1" fill="${color}">GREENSOLVE</text><text x="191" y="122" font-family="Arial,sans-serif" font-size="15" letter-spacing="5" fill="${color}">SUSTAINABLE INNOVATION</text></svg>`;
  await writeFile(`public/brand/brandmark-${variant}.svg`, mark);
  await writeFile(`public/brand/logo-horizontal-${variant}.svg`, horizontal);
  await sharp(Buffer.from(mark))
    .resize(512)
    .png()
    .toFile(`public/brand/brandmark-${variant}.png`);
  await sharp(Buffer.from(horizontal))
    .resize(1800)
    .png()
    .toFile(`public/brand/logo-horizontal-${variant}.png`);
}
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 112 112"><rect width="112" height="112" rx="16" fill="#174c3a"/><g transform="translate(8 8)" style="color:#f8f8f4">${geometry}</g></svg>`;
await writeFile("public/brand/favicon.svg", favicon);
await sharp(Buffer.from(favicon))
  .resize(180)
  .png()
  .toFile("public/brand/apple-touch-icon.png");
await sharp(Buffer.from(favicon))
  .resize(32)
  .png()
  .toFile("public/brand/favicon-32.png");
for (const name of ["construction", "architecture", "structure"]) {
  const source = sharp(`public/images/${name}.jpg`).rotate();
  const resized =
    name === "construction"
      ? source.resize(2000, 1450, { fit: "cover" })
      : source.resize({ width: 2000, withoutEnlargement: true });
  await resized.webp({ quality: 80 }).toFile(`public/images/${name}.webp`);
}
console.log("Logo variants, favicon and optimized photographs generated.");
