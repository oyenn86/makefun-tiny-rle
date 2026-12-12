// readable.js — Tiny RLE encoder, readable form of the entrypoint.
// Reads the single test file from the input directory, drops its
// first line (the case count T), run-length-encodes every remaining
// line as <count><letter> per maximal run, and writes the result
// to the output directory under the same case id with a .out suffix.
//
// Input layout (per the bounty rules): the grader mounts exactly one
// file, /input/<id>.in; outside a container the same directories
// arrive as MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR.

const fs = require('node:fs');
const path = require('node:path');

// Where the case file lives, and where the answer goes.
const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The input directory holds exactly one file: <id>.in.
const inputName = fs.readdirSync(inputDir).find((name) => name.endsWith('.in'));
const inputPath = path.join(inputDir, inputName);
const inputText = fs.readFileSync(inputPath, 'utf8');

// Split off the first line (the number T) and keep the rest.
// Splitting on '\n' keeps the trailing newline as a final empty
// piece, so joining later reproduces the input's line endings.
const lines = inputText.split('\n');
const dataLines = lines.slice(1);

// Encode one data line into run-length form.
//
// A "run" is a maximal block of one repeated letter. Each run is
// written as its decimal length followed by the letter itself:
// "AAABBC" becomes "3A2B1C", a lone "K" becomes "1K", and a run of
// ten thousand Zs becomes "10000Z" — long runs are never split.
// Runs never cross a line boundary because each line is encoded
// on its own, so a line ending in A and the next starting with A
// stay two separate runs.
function encodeLine(line) {
  let out = '';
  for (let i = 0; i < line.length; i++) {
    // Extend j to the end of the run of line[i] starting at i.
    let j = i;
    while (j < line.length && line[j] === line[i]) j++;
    out += (j - i) + line[i];
    i = j - 1;
  }
  return out;
}

// Encode every data line with the helper above.
const encoded = dataLines.map(encodeLine);

// Write <id>.out, preserving line breaks.
const outputName = inputName.replace(/\.in$/, '.out');
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, outputName), encoded.join('\n'));
