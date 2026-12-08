// $GOLDFISH — entrypoint.
// Writes one line to /output/entry.txt: the name of a memecoin
// that does not exist and a single straight-faced sentence that
// pitches it (1 to 160 characters, per the gate).
// Competition: u-ninetynine99-n-one-line-memecoin-pitch-49a12b45
// (make.fun, account @bangjacky). No coin is launched, bought or
// sold; the whole entry is the name and the line. The pitch is
// assembled from beats below, so the coin's claim and the turn
// that pays it off stay apart and can be tuned separately.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The pitch, beat by beat: the coin's name and its one absurd
// property first (a memory too short to hold a grudge), then
// what that property does to its market history, then the
// deadpan payoff, phrased as an investor promise — an asset
// that cannot remember a crash cannot panic-sell, ever.
const PARTS = [
  "$GOLDFISH: the only coin with a three-second memory —",
  "it has forgotten every crash,",
  "so it has never once panic-sold, and never will.",
];
const LINE = PARTS.join(" ");

// The cap from the competition gate, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the judge. The gate counts characters of UTF-8 text, so the
// byte length is checked too: a line of multibyte characters
// could pass on chars and still be the wrong size on the wire.
const CAP = 160;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
