import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const distRoot = path.resolve("dist");

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map(async (entry) => {
        const absolute = path.join(directory, entry.name);
        return entry.isDirectory() ? walk(absolute) : [absolute];
      }),
    )
  ).flat();
}

const htmlFiles = (await walk(distRoot)).filter((file) => file.endsWith(".html"));
const problems = [];

for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  const relative = path.relative(distRoot, file);
  if (/lorem ipsum|127\.0\.0\.1|localhost|file:\/\//i.test(html)) problems.push(`${relative}: Demo- oder lokaler Inhalt gefunden`);
  const emptyMeaningfulAlts = Array.from(html.matchAll(/<img\b[^>]*alt=["']\s*["'][^>]*>/gi));
  if (emptyMeaningfulAlts.length > 0) problems.push(`${relative}: leeres Bild-alt-Attribut`);
}

const pagePath = path.join(distRoot, "alkoholfrei", "erdbeer-minze-mocktail", "index.html");
const page = await readFile(pagePath, "utf8");
const requirements = [
  "Erdbeer-Minze Mocktail",
  "Zutaten für 1 Glas",
  "Die passenden Tools für deinen Mocktail",
  "B09KH8KF7B?tag=epic05e-21",
  "B0034ZAML0?tag=epic05e-21",
  "B0C5W1WTGW?tag=epic05e-21",
  "B0071JWL7I?tag=epic05e-21",
  "nofollow sponsored noopener noreferrer",
  '"@type":"Recipe"',
  '"@type":"BreadcrumbList"',
];

for (const requirement of requirements) {
  if (!page.includes(requirement)) problems.push(`Neue Mocktail-Seite: ${requirement} fehlt`);
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}

console.log(`Quality checks passed for ${htmlFiles.length} HTML files, including the new Mocktail page.`);
