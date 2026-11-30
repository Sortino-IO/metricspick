import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

function htmlFiles(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) htmlFiles(path, out);
    else if (name.endsWith(".html")) out.push(path);
  }
  return out;
}

const files = htmlFiles("dist");
const hits = files.filter((file) => /style\s*=/i.test(readFileSync(file, "utf8")));

if (hits.length > 0) {
  console.error("Built HTML contains a style attribute. style-src is 'self' and blocks inline styles:");
  for (const file of hits) console.error(`  ${file}`);
  process.exit(1);
}

console.log(`No inline style attributes in ${files.length} HTML files.`);
