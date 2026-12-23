// Copies the skill the production EarnOrg MCP serves into skills/.
//   node scripts/sync-skills.mjs          write it
//   node scripts/sync-skills.mjs --check  exit 1 when the copy here differs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const SKILLS = [{ name: "manage-org", url: "https://mcp.earnorg.com/skill.md" }];
const check = process.argv.includes("--check");
let stale = false;

for (const { name, url } of SKILLS) {
  const file = fileURLToPath(new URL(`../skills/${name}/SKILL.md`, import.meta.url));
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  const served = await response.text();
  if (!served.startsWith(`---\nname: ${name}\n`)) throw new Error(`${url} is not the ${name} skill`);
  if (served === readFileSync(file, "utf8")) {
    console.log(`${name}: up to date`);
  } else if (check) {
    stale = true;
    console.error(`${name}: differs from ${url}. Run node scripts/sync-skills.mjs`);
  } else {
    writeFileSync(file, served);
    console.log(`${name}: updated`);
  }
}
if (stale) process.exitCode = 1;
