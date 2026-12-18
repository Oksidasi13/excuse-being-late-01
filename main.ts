import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `BlameWise turns "sorry, traffic" into an excuse your boss actually believes — in ten seconds. Say how late you are, pick your boss, and get three ready-to-send lines, from a burst pipe to a heroic bus rescue, tuned for text, email, or saying out loud.
• Boss memory: remembers what you told Sarah in March, so you never repeat an alibi
• Believability score on every line, before you send it
• One-tap copy into Messages or Mail
Download BlameWise and walk in late like you meant it.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
