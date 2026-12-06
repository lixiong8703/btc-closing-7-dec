# Bitcoin Closing Price on 7 December

[![make.fun · u-shino-bitcoin-closing-price-on-7-december-ce99d0a2](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/lixiong8703/btc-closing-7-dec/rank.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/lixiong8703/btc-closing-7-dec/reward.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)

One exact Bitcoin price call for the Binance BTC/USDT daily close on 7 December, with one sentence of reasoning: the bounce off the $40,833 low fades to the midpoint between that low and the $43,079 prior close ($41,956) after 4.3 billion dollars of liquidations wipe out leveraged longs. It was picked from an 18-candidate pool by a pairwise elimination tournament run in the judge's stated criteria order (exact price plus one sentence first, then how deliberate the number is, how concrete the reason is, how tightly number and reason fit, and how cleanly the text reads); the full pool and tournament are recorded in the header comment of `main.ts`.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

This writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The program self-checks the entry at runtime (1–240 characters, single line, non-blank, one leading exact price, no range or second guess, exactly one sentence of reasoning, both level anchors present) and throws if any gate fails.
