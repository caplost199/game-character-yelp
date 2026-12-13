import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const line =
  "★☆☆☆☆ He skipped every cutscene, chose “betray everyone,” then asked chat why I was crying — sir, YOU are the plot twist.";

if (line.length < 1 || line.length > 199 || /[\r\n]/.test(line)) {
  console.error(`Invalid entry: ${line.length} characters, must be one line of 1-199 characters.`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line, "utf8");
