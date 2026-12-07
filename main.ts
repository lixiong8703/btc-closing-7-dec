/**
 * Bitcoin Closing Price on 7 December — entry generator
 *
 * Task (REQ.md): one short text holding exactly two things: one exact
 * Bitcoin price in USD for the Binance BTC/USDT daily close on 7 December,
 * and one sentence of concrete reasoning naming the level, catalyst, flow
 * or pattern behind that number. Judged pairwise by the kit's criteria in
 * strict order: (1) exactly one exact price + one sentence of reasoning,
 * (2) how deliberate the number is, (3) how concrete the reasoning is,
 * (4) how tightly number and reason fit together, (5) how cleanly the text
 * reads. Gate: entry.txt UTF-8, 1-240 chars, not only whitespace. All
 * char/word counts below were measured by script, not eyeballed.
 *
 * Round 3 rerun (2026-12-07, user decision: resubmit with fresh anchors).
 * Round 2's premise died on 6 December: the expected fade never came.
 * Binance BTC/USDT daily rows (Finnhub, re-checked 2026-12-07 04:25 UTC,
 * spot cross-checked against five public quote pages the same morning):
 * 12-03 close $52,853. 12-04 close $45,500, low $42,000. 12-05 open
 * $45,500, high $45,937.5, low $40,832.87, close $43,078.71. 12-06 open
 * $43,077.93, high $47,314.31, low $42,938.99, close $47,201.48 — a
 * +9.6% reversal day off the $42,939 low, closing near its high. 12-07
 * spot $47,266.92 at 04:25 UTC, holding just above the $47,201 close.
 * The market to predict is no longer a fading bounce in a downtrend; it
 * is the Sunday after a vertical reversal day. Every round-2 candidate
 * was priced off the dead premise, so the pool was rebuilt from the new
 * anchors and the tournament rerun in full.
 *
 * Derivation math verified by script: midpoint of the $52,853-to-$40,833
 * sell-off = (52,853+40,833)/2 = 46,843.0; 61.8% retracement of the same
 * sell-off = 40,833 + 0.618 x 12,020 = 48,261.36; 38.2% = 45,424.64;
 * midpoint of the $47,201 and $43,079 closes = 45,140.0; midpoint of the
 * $42,939 low and the $47,201 close = 45,070.0; midpoint of the $47,201
 * close and the $47,267 spot = 47,234.0; 61.8% retracement of the
 * $42,939-to-$47,314 reversal range = 44,610.25; 38.2% = 45,642.75.
 * Fib-derived prices are stated to the dollar (48,261 / 45,425 /
 * 44,610 / 45,643); midpoint prices are exact to the dollar.
 *
 * Candidate pool (18 candidates, counts measured by script):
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
 * Elimination tournament, criteria applied in kit order 1 -> 5, pairwise:
 * Round 1:
 *   N17 loses to N02 — crit 2: N02's price is the exact 61.8%
 *     retracement named in its sentence; N17's $47,100 has no derivation
 *     and its reason names no level at all.
 *   N14 loses to N01 — crit 3/4: both name exact levels, but N01's
 *     mechanism (profit-taking to the sell-off midpoint) fits a Sunday
 *     after a surge; N14 needs a second liquidation wave through the
 *     low, a catastrophe the morning's hold above the close contradicts.
 *   N12 loses to N03 — crit 4: both are anchored to the morning spot,
 *     but N03's price is the exact midpoint of its two named levels
 *     while N12's is only "where trade has sat".
 *   N05 loses to N04 — crit 3: both repeat an exact printed level, but
 *     the prior close is the settlement the judge's number is compared
 *     against; the high is an intraday wick.
 *   N07 loses to N06 — crit 3: both are exact midpoints, but N06's
 *     anchors are two daily closes while N07 mixes in the intraday low.
 *   N16 loses to N08 — crit 3: a daily settlement level ($45,500) is a
 *     more concrete anchor than an intraday high ($45,937).
 *   N18 loses to N09 — crit 3: both are exact Fib retracements, but
 *     N09's range is the whole sell-off while N18's is a single day.
 *   N15 loses to N11 — crit 3: both are round numbers, but N11 names a
 *     mechanism (buy stops above the $47,314 high); N15 names only a
 *     defense.
 *   N13 loses to N10 — crit 3: N10's anchor is the printed open of the
 *     surge day, a daily level; N13's is a Fib of a one-day range.
 * Round 2 (winners: N01, N02, N03, N04, N06, N08, N09, N10, N11):
 *   N10 loses to N01 — crit 4: a full unwind to the surge day's open
 *     contradicts spot holding above the close all morning; N01's mild
 *     fade to the midpoint is coherent with where the market sits.
 *   N11 loses to N02 — crit 2: an exact 61.8% retracement derivation
 *     beats a round number with no derivation.
 *   N04 loses to N06 — crit 2: a repeated level is deliberate, but
 *     N06's price is arithmetically derived from its own sentence and
 *     N04's is only repeated.
 *   N08 loses to N09 — crit 2: N09's price is the exact 38.2%
 *     retracement named in its sentence; N08's is a plain level retest.
 *   N03 bye.
 * Round 3 (N01, N02, N03, N06, N09):
 *   N06 loses to N01 — crit 3: both are exact midpoints, but N01's
 *     anchors are the extremes of the whole sell-off (the high close
 *     and the washout low); N06's are two closes inside that range.
 *   N09 loses to N02 — crit 4: both are Fib retracements of the same
 *     sell-off; an extension to 61.8% fits spot holding above the prior
 *     close this morning, while a fade to 38.2% needs that strength to
 *     vanish by the settlement.
 *   N03 bye.
 * Round 4 (N01, N02, N03):
 *   N03 loses to N01 — crit 3: N03's upper anchor, the $47,267 spot
 *     print, is a transient snapshot, not a level; N01's anchors are
 *     the structural extremes of the sell-off, durable and checkable.
 *   N02 bye.
 * FINAL — N02 vs N01:
 *   N02 loses to N01 — crit 4/5: both prices are exactly derived from
 *     the same two anchors, but the midpoint is plain arithmetic any
 *     reader can verify from the sentence alone, while the 61.8%
 *     retracement needs a Fibonacci calculation; and a mild Sunday
 *     give-back to halfway fits a spot price sitting just above the
 *     prior close better than a further extension toward $48,261.
 *
 * Transcript note: this file was authored in-session for the round-3 resubmission.
 * Champion:   N01 — $46,843. Sunday profit-taking trims the reversal and the close settles at the midpoint of the $52,853-to-$40,833 sell-off, halfway back from the washout low.
 * Runner-up:  N02 — $48,261. Short covering extends the reversal to the 61.8% retracement of the $52,853-to-$40,833 sell-off as squeezed shorts keep buying back above the $47,201 close.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "$46,843. Sunday profit-taking trims the reversal and the close settles at the midpoint of the $52,853-to-$40,833 sell-off, halfway back from the washout low.";

// Regression guards for the current champion line (N01): these anchor
// checks machine-enforce REQ criteria 2/3/4 (the price must be the exact
// midpoint of the two named daily levels, and the reason must name both
// levels), so a future rewrite cannot silently drop the derivation or a
// level anchor that won the elimination tournament.
const PRICE_ANCHORS = ["$46,843", "$52,853", "$40,833"] as const;
const DERIVATION_ANCHOR = "midpoint";

function gate(entry: string): void {
  const chars = [...entry].length;
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  if (chars < 1 || chars > 240) {
    throw new Error(`gate fail: char count ${chars} outside 1-240`);
  }
  // One exact price call, leading the text, to the dollar: the reason
  // sentence may name other dollar levels (that is what criterion 3 asks
  // for), so the check is on the call itself — one leading price, no
  // range, no second guess — not on the count of "$" figures in the text.
  if (!/^\$\d{1,3}(?:,\d{3})+\./.test(entry)) {
    throw new Error("gate fail: entry must open with one exact price");
  }
  if (/\b(or|also)\s+\$/i.test(entry) || /\$\d[\d,]*\s*-\s*\$/i.test(entry)) {
    throw new Error("gate fail: entry must not carry a range or second guess");
  }
  if (/\b(roughly|around|about|near|~)\b/i.test(entry)) {
    throw new Error("gate fail: entry hedges the price");
  }
  // Exactly one sentence of reasoning after the price: strip the leading
  // "$46,843. " and require a single terminal period, no ". " inside.
  const rest = entry.replace(/^\$\d{1,3}(?:,\d{3})+\.\s*/, "");
  if (!/\.$/.test(rest) || /\.\s+[A-Z]/.test(rest)) {
    throw new Error("gate fail: reasoning must be exactly one sentence");
  }
  for (const anchor of PRICE_ANCHORS) {
    if (!entry.includes(anchor)) {
      throw new Error(`gate fail: entry missing price anchor "${anchor}"`);
    }
  }
  if (!entry.includes(DERIVATION_ANCHOR)) {
    throw new Error(
      `gate fail: entry missing derivation anchor "${DERIVATION_ANCHOR}"`,
    );
  }
}

gate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
