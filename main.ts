'use strict';

const fs = require('node:fs');
const path = require('node:path');

const RECIPE =
  '100g coarse coffee, 800g cold water, 16h in the fridge, then filter. Dilute 1:2 with water. Secret: stir once at hour 2, so the bed never over-extracts.';

function main() {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  const outDir = override && override.trim() !== '' ? path.resolve(override) : path.resolve('/output');

  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'entry.txt'), RECIPE, 'utf8');

  process.stdout.write('Wrote ' + path.join(outDir, 'entry.txt') + '\n');
  return 0;
}

process.exitCode = main();
