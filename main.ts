'use strict';

const fs = require('node:fs');
const path = require('node:path');

const RECIPE =
  '100g coarse coffee, 800g cold water, 16h in the fridge, then filter. Dilute 1:2 with water. Secret: stir once at hour 2, so the bed never over-extracts.';

/**
 * Writes the recipe to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
 * as UTF-8 with NO trailing newline: the grader reads exact bytes.
 * Output contract: 1-180 chars; exits with code 1 otherwise.
 */
function main() {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  const outDir = override && override.trim() !== '' ? path.resolve(override) : path.resolve('/output');
  const outFile = path.join(outDir, 'entry.txt');

  try {
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(outFile, RECIPE, 'utf8');
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    process.stderr.write('Cannot write entry to ' + outFile + ': ' + reason + '\n');
    return 1;
  }

  let written;
  try {
    written = fs.readFileSync(outFile, 'utf8');
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    process.stderr.write('Cannot read back entry from ' + outFile + ': ' + reason + '\n');
    return 1;
  }

  if (written !== RECIPE || written.length < 1 || written.length > 180) {
    process.stderr.write(
      'Output contract violated in ' + outFile + ': length=' + written.length + ' (expected 1-180, exact recipe)\n'
    );
    return 1;
  }

  process.stdout.write('Wrote ' + outFile + ' (' + written.length + ' chars)\n');
  return 0;
}

process.exitCode = main();
