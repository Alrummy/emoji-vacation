'use strict';

const fs = require('fs');
const path = require('path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
// The entry: a one-emoji vacation — no itinerary, no luggage, just a canoe and a day off.
const text = '🛶\n';

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text, 'utf8');
