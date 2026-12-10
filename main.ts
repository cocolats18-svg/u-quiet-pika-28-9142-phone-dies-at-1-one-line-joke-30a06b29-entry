// Phone Dies at 1%: One-Line Joke Contest
// u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29
// Writes one funny line about a phone dying at 1% battery to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke = "At 1% I typed 'I love you' to Mum, hit send, and the phone died — now she thinks 'I lov' is a hostage note.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke + "\n", "utf8");
