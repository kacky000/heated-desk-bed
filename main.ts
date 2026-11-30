import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A cat's one-line hotel review of its human.
const LIMIT = 159;
const text = "★★☆☆☆ Staff leave a heated bed on the desk, then shriek when a guest lies on it, and the all-inclusive bowl shows its bottom by noon.";

const n = [...text].length;
if (!text.trim() || n > LIMIT) throw new Error(`entry is ${n} characters, limit ${LIMIT}`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
