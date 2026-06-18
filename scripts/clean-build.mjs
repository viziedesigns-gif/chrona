import { rmSync } from "node:fs";
import { resolve } from "node:path";

const outputDirectory = resolve(process.cwd(), ".next");

rmSync(outputDirectory, { recursive: true, force: true });
console.log(`Removed stale Next.js output at ${outputDirectory}`);
