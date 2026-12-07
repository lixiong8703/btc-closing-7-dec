/**
 * main.ts — entry generator for "Bitcoin Closing Price on 7 December"
 * (make.fun entry, round 3).
 *
 * What this program does
 * ----------------------
 * The contest asks for one short piece of text and nothing more: a single
 * exact US-dollar figure for the Binance BTC/USDT daily close on
 * 7 December, followed by exactly one sentence of reasoning that names the
 * level, catalyst, flow or pattern the figure rests on. This file holds
 * that text in the ENTRY constant, validates it against the contest gate,
 * and writes it to entry.txt inside $MAKEFUN_OUTPUT_DIR (falling back to
 * /output). The file must be UTF-8, between 1 and 240 characters, and not
 * blank. Every character and word count quoted below was produced by a
 * script, never counted by eye.
 *
 * How the entries get judged
 * --------------------------
 * Reviewers compare entries pairwise and walk five criteria in a fixed
 * order: (1) the text carries one exact price and one sentence of
 * reasoning, no more; (2) the number looks deliberate rather than plucked
 * from the air; (3) the reasoning is concrete, naming real levels or
 * mechanisms; (4) the number and the reason belong together, each
 * implying the other; (5) the text reads cleanly. A candidate that loses
 * on an earlier criterion never gets rescued by a later one, so the
 * tournament recorded further down applies the criteria in that same
 * strict sequence.
 *
 * Why a third round, and why new anchors
 * --------------------------------------
 * The user called for a resubmission built on fresh anchors. Round 2 had
 * been written for a market that was supposed to bounce and then fade;
 * 6 December refused to cooperate. The Binance BTC/USDT daily candles
 * (Finnhub, re-checked 2026-12-07 at 04:25 UTC, with the live quote
 * cross-checked against five public quote pages that morning) tell the
 * story: 3 December closed at $52,853; 4 December closed at $45,500 with
 * a low of $42,000; 5 December opened at $45,500, reached $45,937.5,
 * dipped to $40,832.87 and closed at $43,078.71; 6 December opened at
 * $43,077.93, ran up to $47,314.31, held a low of $42,938.99 and closed
 * at $47,201.48 — a reversal day up 9.6% from the $42,939 low, settling
 * near its highs. At 04:25 UTC on 7 December spot sat at $47,266.92,
 * still above that $47,201 close. So the close being predicted is no
 * longer the tail of a falling market; it is the Sunday that follows a
 * vertical reversal day, and the candidate pool was rebuilt around that
 * fact.
 *
 * The arithmetic behind the pool (all figures verified by script)
 * ----------------------------------------------------------------
 * The full sell-off runs from $52,853 down to $40,833, a span of $12,020.
 * Its midpoint is ($52,853 + $40,833) / 2 = 46,843.0. A 61.8% retracement
 * of the same span lands at 48,261.36 and a 38.2% retracement at
 * 45,424.64. Halfway between the $47,201 and $43,079 closes is 45,140.0;
 * halfway between the $42,939 low and the $47,201 close is 45,070.0;
 * halfway between the $47,201 close and the $47,267 spot print is
 * 47,234.0. Inside the reversal range itself ($42,939 to $47,314), the
 * 61.8% retracement sits at 44,610.25 and the 38.2% at 45,642.75.
 * Fibonacci-derived prices are rounded to the dollar (48,261 / 45,425 /
 * 44,610 / 45,643); midpoint prices are exact to the dollar.
 *
 * Candidate pool — 18 entries, counts measured by script
 * ------------------------------------------------------
 * N01 [157 chars, 23 words] $46,843. Sunday profit-taking trims the reversal and the close settles at the midpoint of the $52,853-to-$40,833 sell-off, halfway back from the washout low.
 * N02 [165 chars, 24 words] $48,261. Short covering extends the reversal to the 61.8% retracement of the $52,853-to-$40,833 sell-off as squeezed shorts keep buying back above the $47,201 close.
 * N03 [160 chars, 25 words] $47,234. Price settles halfway between the $47,201 prior close and the $47,267 spot level as Sunday trade holds the reversal day's gains without extending them.
 * N04 [163 chars, 27 words] $47,201. The close repeats the $47,201 settlement of the reversal day exactly, buyers defending the level all Sunday after the 9 percent surge off the $42,939 low.
 * N05 [152 chars, 28 words] $47,314. The close matches the $47,314 high of the reversal day tick for tick as buyers refuse to give back any of the surge into the weekly settlement.
 * N06 [159 chars, 27 words] $45,140. The reversal gives back half its ground and the close settles at the midpoint between the $47,201 close and the $43,079 close that preceded the surge.
 * N07 [153 chars, 24 words] $45,070. Profit-taking drags price to the midpoint between the $42,939 reversal low and the $47,201 close as the weekend session fades the vertical move.
 * N08 [158 chars, 29 words] $45,500. The close falls back to the $45,500 settlement of 4 December, the level the sell-off broke on its way down and the reversal reclaimed only for a day.
 * N09 [148 chars, 23 words] $45,425. The fade stalls at the 38.2% retracement of the $52,853-to-$40,833 sell-off, the first recovery level that capped rallies all the way down.
 * N10 [150 chars, 26 words] $43,078. The reversal unwinds completely and the close returns to the $43,078 open of the surge day as Sunday sellers erase the entire 9 percent move.
 * N11 [143 chars, 25 words] $48,000. Momentum carries the close to the $48,000 round number as the reversal extends a second day and buy stops fire above the $47,314 high.
 * N12 [153 chars, 26 words] $47,267. The close prints exactly at the $47,267 level where Sunday trade has sat since the morning, the market unwilling to move after the reversal day.
 * N13 [152 chars, 24 words] $44,610. The fade deepens to the 61.8% retracement of the $42,939-to-$47,314 reversal range as late sellers press the vertical day back toward its base.
 * N14 [147 chars, 25 words] $42,939. Panic returns and the close falls to the $42,939 reversal low itself, wiping out the surge on a second liquidation wave through the level.
 * N15 [148 chars, 25 words] $46,000. The close lands exactly on the $46,000 round number as dip buyers defend the first big figure below the reversal close into the settlement.
 * N16 [157 chars, 29 words] $45,937. The fade stops at the $45,937 high of the washout day, the last intraday ceiling before the $40,833 low, now acting as support on the way back down.
 * N17 [123 chars, 20 words] $47,100. Weekend drift trims the surge slightly and the close prints at $47,100 as volume thins into the Sunday settlement.
 * N18 [146 chars, 23 words] $45,643. The close fades to the 38.2% retracement of the $42,939-to-$47,314 reversal range as the first wave of profit-taking meets no fresh bids.
 *
 * Elimination tournament — criteria applied in the kit's order, 1 to 5
 * ---------------------------------------------------------------------
 * Round 1:
 *   N17 falls to N02 on criterion 2. N02's figure is an exact 61.8%
 *     retracement, derived on the page; N17's $47,100 has no derivation
 *     behind it and its sentence never names a single level.
 *   N14 falls to N01 on criteria 3 and 4. N01's story — profit-taking
 *     carrying a vertical move back to the sell-off's midpoint — fits a
 *     Sunday after a surge. N14 needs a second liquidation wave straight
 *     through the low, which the morning's hold above the prior close
 *     flatly contradicts.
 *   N12 falls to N03 on criterion 4. Both lean on the morning spot, but
 *     N03's price is the exact midpoint of two levels its sentence names,
 *     while N12 offers only a place where trade happened to sit.
 *   N05 falls to N04 on criterion 3. Both replay a level that already
 *     printed; the prior close is the settlement a judge compares
 *     against, whereas the intraday high is only a wick.
 *   N07 falls to N06 on criterion 3. Both are exact midpoints, yet N06 is
 *     anchored on two daily closes while N07 mixes in an intraday low.
 *   N16 falls to N08 on criterion 3. A daily settlement such as $45,500
 *     is a more concrete anchor than an intraday high such as $45,937.
 *   N18 falls to N09 on criterion 3. Both quote a Fibonacci retracement;
 *     N09 measures the whole sell-off, N18 only a single day's range.
 *   N15 falls to N11 on criterion 3. Both hide behind a round number,
 *     but N11 names a mechanism — buy stops firing above the $47,314
 *     high — where N15 names nothing but a defence.
 *   N13 falls to N10 on criterion 3. N10's anchor is the surge day's
 *     printed open, a daily level; N13's is a Fibonacci line drawn on
 *     one day's range.
 * Round 2 (survivors: N01, N02, N03, N04, N06, N08, N09, N10, N11):
 *   N10 falls to N01 on criterion 4. A complete unwind back to the surge
 *     day's open cannot be squared with spot holding above the close all
 *     morning; N01's gentler give-back to the midpoint can.
 *   N11 falls to N02 on criterion 2. An exactly derived 61.8%
 *     retracement reads as deliberate; an underived round number does
 *     not.
 *   N04 falls to N06 on criterion 2. Repeating a printed level shows
 *     intent, but N06's number is computed from its own sentence while
 *     N04's is merely copied.
 *   N08 falls to N09 on criterion 2. N09 is the precise 38.2%
 *     retracement its sentence names; N08 is a plain retest of an old
 *     settlement.
 *   N03 advances on a bye.
 * Round 3 (N01, N02, N03, N06, N09):
 *   N06 falls to N01 on criterion 3. Midpoints both, but N01's anchors
 *     are the extremes of the entire sell-off — the high close and the
 *     washout low — while N06's are two closes inside that range.
 *   N09 falls to N02 on criterion 4. Same sell-off, same Fibonacci
 *     family: extending to 61.8% matches a morning spent above the prior
 *     close, while fading to 38.2% requires that strength to evaporate
 *     before the settlement.
 *   N03 advances on a bye.
 * Round 4 (N01, N02, N03):
 *   N03 falls to N01 on criterion 3. N03's upper anchor, the $47,267 spot
 *     print, is a momentary snapshot rather than a level; N01's anchors
 *     are the structural extremes of the sell-off, durable and auditable.
 *   N02 advances on a bye.
 * Final:
 *   N02 falls to N01 on criteria 4 and 5. Both prices derive from the
 *     same two anchors, yet the midpoint is plain arithmetic a reader
 *     can verify from the sentence alone, while the 61.8% retracement
 *     demands a Fibonacci calculation. And with spot only a whisker
 *     above the prior close, a mild Sunday give-back to halfway fits
 *     better than a further extension toward $48,261.
 *
 * Champion:   $46,843. Sunday profit-taking trims the reversal and the close settles at the midpoint of the $52,853-to-$40,833 sell-off, halfway back from the washout low.
 * Runner-up:  $48,261. Short covering extends the reversal to the 61.8% retracement of the $52,853-to-$40,833 sell-off as squeezed shorts keep buying back above the $47,201 close.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "$46,843. Sunday profit-taking trims the reversal and the close settles at the midpoint of the $52,853-to-$40,833 sell-off, halfway back from the washout low.";

// Regression anchors for the reigning champion (N01). The gate below
// refuses to emit any entry that drops one of these strings, so a later
// edit cannot quietly strip out the derivation or a level that the
// tournament above was won on: the called price itself, the two extremes
// of the sell-off it is the midpoint of, and the word naming that
// derivation.
const PRICE_ANCHORS: readonly string[] = ["$46,843", "$52,853", "$40,833"];
const DERIVATION_ANCHOR = "midpoint";

function reject(message: string): never {
  throw new Error(`entry gate: ${message}`);
}

function assertEntryWellFormed(text: string): void {
  // A single line, and genuinely non-empty once trimmed.
  if (/[\r\n]/.test(text)) reject("entry must fit on one line");
  if (text.trim().length === 0) reject("entry is blank");

  // Length is counted in code points, matching the contest's 1-240 gate.
  const length = [...text].length;
  if (length < 1 || length > 240) {
    reject(`entry is ${length} characters, outside the 1-240 window`);
  }

  // It must open with one exact price, stated to the dollar. The
  // reasoning sentence is allowed — indeed expected — to mention further
  // dollar levels, so this pattern pins down the call itself: a single
  // leading price, never a range and never a second guess.
  if (!/^\$\d{1,3}(?:,\d{3})+\./.test(text)) {
    reject("entry does not open with one exact price");
  }
  if (/\$\d[\d,]*\s*-\s*\$/i.test(text) || /\b(?:or|also)\s+\$/i.test(text)) {
    reject("entry smuggles in a range or a second guess");
  }
  if (/\b(?:roughly|around|about|near)\b|~/.test(text)) {
    reject("entry hedges its price");
  }

  // After the leading "$46,843. " exactly one sentence may remain: it has
  // to end with a period and contain no ". " followed by a capital,
  // which is where a second sentence would begin.
  const reasoning = text.replace(/^\$\d{1,3}(?:,\d{3})+\.\s*/, "");
  if (!reasoning.endsWith(".") || /\.\s+[A-Z]/.test(reasoning)) {
    reject("reasoning must be exactly one sentence");
  }

  // The anchor checks described above PRICE_ANCHORS.
  for (const anchor of PRICE_ANCHORS) {
    if (!text.includes(anchor)) reject(`entry lost its anchor "${anchor}"`);
  }
  if (!text.includes(DERIVATION_ANCHOR)) {
    reject(`entry lost its derivation anchor "${DERIVATION_ANCHOR}"`);
  }
}

assertEntryWellFormed(ENTRY);

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), ENTRY, { encoding: "utf8" });
