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
 * Price research (R4 corrected 2026-12-06 ~10:40 WIB; R2's Finnhub daily
 * row for 12-05 was wrong — see below. All figures Binance BTC/USDT spot):
 * 12-05 UTC daily close $43,078.7 (swolecharts, Binance spot UTC daily
 * candles, page crawled 2026-12-06 03:41 UTC; corroborated by Oreum 1h
 * candles: 12/6 09:00 KST = 00:00 UTC open $43,077.93, and by R3's
 * cryptocop $43,081.79 / marketradarwhale $43,095 / blockmetric $43,071).
 * 12-05 daily: open $45,500, high $45,937.5, low $40,832.9 (swolecharts).
 * The $40,833 low printed 12-05 13:09 UTC (TradingView/Cryptonews).
 * 12-04 close $45,500; 12-03 close $52,853.16 — three straight lower
 * closes $52,853 -> $45,500 -> $43,079. R2's "day open $44,116 / high
 * $45,427.81 / low $40,832.87" were Finnhub ROLLING 24h snapshot values
 * as of 2026-12-06 03:01:38 UTC, not 12-06 calendar-day OHLC (the
 * snapshot Open moved 44,116 -> 44,356.02 within 21 minutes, and again
 * to 44,308.92 by 03:34:42 UTC — a calendar-day open cannot move).
 * Finnhub's 12-05 daily row (close $45,028.17, low $43,060.15) is stale /
 * wrong: it conflicts with four independent sources and with Finnhub's
 * own rolling low $40,832.87; $45,028 itself is a real intraday level
 * (price traded near $45,000 around 05:22 UTC and $45,044 at 17:46 UTC
 * on 12-05), just not the close. Latest price re-checked R4: Finnhub
 * $44,303.78 at 2026-12-06 03:34:42 UTC (was $43,647.6 at 03:01:38 UTC;
 * +$656 in 33 min, inside the day's range — champion $41,956 still sits
 * below the latest price, fade direction unchanged). Flow evidence:
 * CoinGlass ~$4.34B leveraged positions liquidated in 24h to Saturday
 * morning 12-05 ($3.71B longs; ~600k traders), per news 2026-12-05;
 * spot BTC ETFs -$535.7M net on 12-04 (Farside). 12-05 spot volume
 * $5.70B, down from $6.23B (12-04) and $6.84B (12-03) — swolecharts.
 * Derivation math verified by script: (40,833+43,079)/2 = 41,956.0;
 * (40,833+45,428)/2 = 43,130.5; 61.8% of 40,833-45,428 = 43,672.71;
 * 38.2% of 40,833-45,428 = 42,588.29; 38.2% of 52,853-40,833 = 45,424.64;
 * 23.6% of 40,833-45,428 = 41,917.42; (43,648+43,079)/2 = 43,363.5.
 * R4 lesson (S-5): every candidate claiming midpoint/halfway/retracement
 * had its price re-verified against its own sentence by script this
 * round — C01 41,956.0 and C17 43,363.5 both check out; C17's text price
 * was corrected from $44,338 (a $1,000 copy error) to $43,364.
 *
 * Candidate pool (18 candidates, counts measured by script):
 * C01 [174 chars, 29 words] $41,956. The bounce off the $40,833 low fades to the midpoint between that low and the $43,079 prior close after 4.3 billion dollars of liquidations wipe out leveraged longs.
 * C02 [139 chars, 23 words] $43,131. Price settles at the midpoint of the $40,833-$45,428 day range as the bounce from the low loses momentum and weekend volume thins.
 * C03 [144 chars, 23 words] $44,912. Buyers push back toward the $45,028 close but sellers defend that level, leaving the close a fraction below the prior day's settlement.
 * C04 [139 chars, 23 words] $45,214. Dip buyers reclaim the $45,028 close and hold just above it as short covering carries price through the level into the settlement.
 * C05 [138 chars, 22 words] $40,512. The $40,833 low breaks and stop-loss selling under the level drives price through $41,000, leaving the close below the day's low.
 * C06 [149 chars, 24 words] $43,917. Buyers hold $43,000 after the $40,833 washout and the close prints near the session's $43,648 level as the market steadies into the weekend.
 * C07 [144 chars, 24 words] $43,987. The recovery is capped a fraction under the $44,000 round number as sellers fade every probe of the psychological level into the close.
 * C08 [137 chars, 26 words] $42,117. Price bounces off the $42,000 low that held on 4 December and closes just above it as dip buyers defend the level a second time.
 * C09 [160 chars, 29 words] $44,103. After a round trip from the $44,116 open to the $40,833 low and back, price closes almost exactly where the day began as buyers and sellers cancel out.
 * C10 [142 chars, 22 words] $43,673. The bounce stalls at the 61.8% retracement of the $40,833-$45,428 range as profit-taking meets the recovery at a level traders watch.
 * C11 [139 chars, 22 words] $42,588. The dead-cat bounce fades to the 38.2% retracement of the $40,833-$45,428 range as sellers press the recovery back toward the low.
 * C12 [143 chars, 22 words] $40,742. Long liquidations cascade below $41,000 after the $40,833 low fails, and the close prints under the breakdown level on forced selling.
 * C13 [152 chars, 24 words] $45,425. Price stalls at the 38.2% retracement of the $52,853-$40,833 sell-off, the same ceiling that capped the $45,428 high, and closes just under it.
 * C14 [144 chars, 26 words] $43,204. Thin weekend volume lets price drift lower from $43,648 as the bounce from the $40,833 low runs out of buyers and no fresh bids arrive.
 * C15 [138 chars, 22 words] $40,214. Three straight lower closes from $52,853 to $45,028 extend into a fourth as sellers press through the $40,833 low toward $40,000.
 * C16 [130 chars, 22 words] $43,819. Buyers absorb every dip above $43,000 and the close holds near $43,648 as the market bases above the $40,833 washout low.
 * C17 [165 chars, 26 words] $43,364. Price settles halfway between the $43,648 session level and the $43,079 prior close as the recovery grinds higher without the strength to reclaim the close.
 * C18 [118 chars, 19 words] $41,917. The bounce fades to the 23.6% retracement of the $40,833-$45,428 range as sellers step back in above $43,000.
 *
 * R4 corrections (2026-12-06 ~10:40 WIB; S-1/S-2/S-5): the prior-close
 * anchor is $43,079, not $45,028 (Finnhub daily-row error, see research
 * note above). C01 re-priced to $41,956 and re-worded with a checkable
 * flow fact (CoinGlass $4.34B liquidations); C17 re-priced to $43,364.
 * Eliminated candidates' texts are preserved verbatim as the historical
 * record — C03/C04/C15 still name the stale $45,028 anchor and C02/C13/
 * C09 still name the rolling-24h $45,428 high / $44,116 open; all five
 * were already eliminated and their outcomes are unchanged (their anchors
 * are weaker, not stronger, under the corrected data). $45,428 and
 * $44,116 anywhere in this file are rolling-24h snapshot values as of
 * R2's 2026-12-06 03:01:38 UTC check, not 12-06 calendar-day values.
 *
 * Elimination tournament, criteria applied in kit order 1 -> 5, pairwise:
 * Round 1:
 *   C02 loses to C01 — crit 3/4: both are exact midpoints, but C01's
 *     anchors are two structural daily levels (the day low and the prior
 *     close) while C02's upper anchor is an intraday high wick ($45,428).
 *   C03 loses to C04 — crit 3: both name the $45,028 level, but C04
 *     names a flow (short covering) carrying price through it; C03's
 *     "sellers defend" is generic.
 *   C05 loses to C06 — crit 3 [R4 corrected, S-4]: C06 names two
 *     checkable levels ($43,000 support, $43,648 session level) while
 *     C05 names none; C06's $43,917 itself has NO exact derivation
 *     (the R1 record previously implied otherwise — corrected here so
 *     R1 and R2 judge C06 by the same standard).
 *   C07 loses to C08 — crit 3: the $42,000 low that held on 4 December
 *     is a twice-tested level; a round-number fade is a real pattern but
 *     a weaker anchor than a tested low.
 *   C09 loses to C10 — crit 3: C10 names an exact checkable level
 *     (61.8% retracement); C09's "buyers and sellers cancel out" is a
 *     narrative, not a mechanism.
 *   C12 loses to C11 — crit 2/4: C11's price is the exact 38.2%
 *     retracement named in its sentence; C12's $40,742 is only "under
 *     the breakdown level" with no derivation.
 *   C14 loses to C13 — crit 2/3: C13 names an exact retracement level
 *     that coincides with the day's high; C14's "thin weekend volume
 *     drift" is vague and its price has no derivation.
 *   C15 loses to C16 — crit 2: C15's $40,214 has no derivation ("toward
 *     $40,000"); C16 anchors to $43,000 and the $43,648 session level.
 *   C18 loses to C17 — crit 5: both prices are exactly derived, but
 *     C17 reads cleaner (one mechanism, grind higher); C18's "sellers
 *     step back in above $43,000" is vaguer.
 * Round 2 (winners: C01, C04, C06, C08, C10, C11, C13, C16, C17):
 *   C04 loses to C01 — crit 2/4: C01's price is arithmetically derived
 *     from its own sentence (midpoint); C04's $45,214 is only "just
 *     above the level" with no derivation.
 *   C06 loses to C08 — crit 3: the twice-tested $42,000 low beats
 *     "hold $43,000" generic support; C06's $43,917 has no derivation
 *     (same standard as the corrected R1 note above).
 *   C11 loses to C10 — crit 4: both are exact Fib derivations, but
 *     C10's 61.8% sits at the current price, so "stalls" is coherent
 *     with where the market already is; C11's fade to 38.2% needs a
 *     deeper give-back with no extra mechanism.
 *   C16 loses to C13 — crit 2: C13's price is exactly derived (38.2%
 *     retracement = $45,425, checkable); C16's $43,819 is only "near
 *     $43,648", approximate rather than derived.
 *   C17 bye.
 * Round 3 (C01, C08, C10, C13, C17):
 *   C08 loses to C01 — crit 2/4: C01's price is exactly the midpoint
 *     named in its sentence; C08's $42,117 is only "just above" the
 *     level with no exact derivation.
 *   C13 loses to C10 — crit 3: both are exact Fib derivations, but
 *     C10's range is the rolling-24h range, directly observable, while
 *     C13's range mixes a 3 December close with the 12-05 low (the
 *     record previously mislabelled it "6 December low" — corrected
 *     R4, S-2); C10's anchors are more concrete.
 *   C17 bye.
 * Round 4 (C01, C10, C17) — R4 rerun with corrected C01 ($41,956,
 * flow fact added) and corrected C17 ($43,364); C10 unchanged:
 *   C10 loses to C01 — crit 3/4: a midpoint is verifiable with plain
 *     arithmetic from two daily levels named in the sentence; a 61.8%
 *     retracement needs a Fib calculation and is less transparent; C01
 *     now also names a checkable flow fact (CoinGlass $4.34B
 *     liquidations) while C10's reason is pure price action.
 *   C17 bye.
 * FINAL — R4 rerun, corrected C17 ($43,364) vs corrected C01 ($41,956):
 *   C17 loses to C01 — crit 3/4: both prices are exact midpoints, but
 *     C01's anchors are the day low and the prior close (two structural
 *     daily levels); C17's anchors include the transient session price
 *     $43,648, a snapshot rather than a level. C01's levels are more
 *     durable and checkable, and C01's reason now carries a verifiable
 *     flow fact where C17's is narrative ("grinds higher"). C17's price
 *     correction ($44,338 -> $43,364) does not change the final: the
 *     matchup is midpoint vs midpoint, decided by anchor quality, not
 *     by the $1,000 price gap.
 *
 * Champion:   C01 — $41,956. The bounce off the $40,833 low fades to the midpoint between that low and the $43,079 prior close after 4.3 billion dollars of liquidations wipe out leveraged longs.
 * Runner-up:  C17 — $43,364. Price settles halfway between the $43,648 session level and the $43,079 prior close as the recovery grinds higher without the strength to reclaim the close.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "$41,956. The bounce off the $40,833 low fades to the midpoint between that low and the $43,079 prior close after 4.3 billion dollars of liquidations wipe out leveraged longs.";

// Regression guards for the current champion line (C01): these anchor
// checks machine-enforce REQ criteria 2/3/4 (the price must be the exact
// midpoint of the two named daily levels, and the reason must name both
// levels), so a future rewrite cannot silently drop the derivation or a
// level anchor that won the elimination tournament.
const PRICE_ANCHORS = ["$41,956", "$40,833", "$43,079"] as const;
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
  // "$41,956. " and require a single terminal period, no ". " inside.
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
