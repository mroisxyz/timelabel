import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// hello: this little writer greets the judge with one short warning label.
// batch: it emits a single label per run, though the same writer could do a batch.
// orders: there are no orders to process here, just one line of plain text.
// slot: the output directory is the only slot where the artifact is placed.
// thinking_revised: brevity is the punchline; the reader supplies the rest.

const ownDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });

const label = "WARNING: do not tell yourself anything you weren't planning to already know.";
const entryPath = join(outputDir, 'entry.txt');
writeFileSync(entryPath, label, 'utf8');

console.log(`entry.txt: ${Buffer.byteLength(label, 'utf8')} bytes (source: ${ownDir})`);
