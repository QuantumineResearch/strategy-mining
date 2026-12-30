---
name: data-quality
description: How to check that market data is complete and clean before trusting figures computed from it. Use it when data is first loaded or downloaded, when a new instrument, timeframe or source joins a study, and when an odd result, a spike, a missing trade or a mismatch with the user's figures looks like it could be the data.
---
# Checking the data

A backtest runs normally on wrong data and still reports figures to two decimals. Use code to check what this study will use (instruments, columns, timeframes, date range).

- **Out-of-sample** stays closed, yet a fault found there only after the final test wastes it. Have a script check it blind: it returns counts of missing bars, duplicated timestamps and impossible prices, with no price or chart.
- **Newly collected data:** record the source, download date and settings, so it can be fetched again.
- **Compare a sample with a second source.** Closes may differ only because the two cut the day at different hours; differences in highs and lows matter when stops or targets depend on them.

## Time

Time faults are the hardest to see and do the most damage.

- Find out whether a bar is stamped with its open or close time, in which time zone, and whether daylight saving shifts it. Test with a price spike whose time you know.
- Drop the last bar if it has not closed.
- When joining timeframes or sources, use a value only after it was known. A daily bar stamped 00:00 on the 5th holds the close from the end of the 5th: join on the stamp and at 10:00 the strategy already sees that evening.
- Figures published late or revised afterwards count only from their release, as first published.

## Coverage and values

- Count missing bars against the hours the market is open. A weekend, a minute without trades and a failed download all leave a hole; only the last needs fixing.
- Look for duplicated or unordered timestamps, prices at or below zero, a high below the open or close, and long runs of unchanged price or zero volume.
- Before removing a spike, compare it with a smaller timeframe or second source. A long wick can be real, and removing it hides the loss a stop would have taken.
- A missing funding payment is an unknown amount, not zero. Funding intervals can also change, say from 8 hours to 4.
- Bars cannot show whether a limit order really filled, or whether their high or their low came first. If the study relies on either, name it as a limit in the verdict.

## What the list of instruments hides

- A list taken today leaves out delisted names, so tests across it look better than reality.
- The first days after listing often behave unlike later ones.
- Stitched futures jump at each contract change. Adjusting by the gap distorts percentage returns; adjusting by the ratio distorts distances in points and fixed price levels. Choose by what the strategy measures.
- Stock splits, redenominations, token swaps and reused symbols make jumps that are not price moves.
- Spot, perpetual, future and CFD of one asset differ in price, hours, volume and holding cost.

## What each fault distorts

| Fault | Results most affected |
|---|---|
| Missing bars | Indicators, holding times, a "one bar" change that spans many |
| False spike, or real wick removed | Stops, targets, drawdown, breakout entries |
| Shifted time | Anything by hour or session; joined timeframes see the future |
| Unreliable volume | Volume filters, fill and slippage assumptions |
| Missing funding | Net profit of perpetual positions |
| Missing delisted names | Rankings and multi-instrument tests, usually flattered |
| Contract or split jumps | Trend signals, largest wins and losses |

To judge whether a fault matters, see whether signals or large trades fall on those days, or run with and without them.

## End with a verdict

| Verdict | Meaning |
|---|---|
| Usable | No fault that could change a result |
| Usable with limits | Name them, such as "no volume before 2023" |
| Not usable | Name what is needed instead |

With it, say what was checked, over which dates, and which results any fault affects. A check nobody reports leaves the reader assuming everything was covered.
