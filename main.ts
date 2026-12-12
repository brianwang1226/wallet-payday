import { writeFileSync, mkdirSync } from "node:fs";

const line = "Friday I held $1,840. Today I hold $1.43 and a $200 envelope for a cousin I last saw in 2019 — thicker than our whole relationship.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line);
