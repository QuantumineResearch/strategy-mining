---
name: data-analysis
description: How to measure in market data what price really does, to find an idea or test one. Use it for what follows an event, how groups or market regimes (trending, ranging, violent) compare, whether two things move together, how far price usually travels, which stretch behaves differently, how to define or transform an input (feature), and why an opened result came out as it did.
---
# Measuring the data

Measuring directly is less work than a backtest and shows more: how much the signal moves price, when the effect fades and where it is strong, with no stops or exits in the way. Compute with code, on In-sample data already checked for gaps and faults.

## Exploring or checking

- **Exploring** looks for an idea: try many views, and treat whatever stands out as a guess.
- **Checking** tests an idea written down beforehand, with the result that would drop it.

Say which you are doing. One stretch of data cannot do both, because the pattern you picked for standing out will stand out there again.

## Measures worth trying

These are suggestions, not a fixed list. If you have another measure that answers the question, use it.

| Question | Try | Easy to get wrong |
|---|---|---|
| What follows an event? | Event study: every occurrence, returns at several horizons after it | One episode counted many times |
| Is Y larger when X is larger? | Split cases into equal groups from low to high X, look at Y in each | Cut-offs taken from the whole period; only the extreme group shows the effect, which is easily luck |
| Do two things move together, or one first? | Rank correlation (compares ordering, so extreme days pull less) of changes, over rolling windows and lags | Correlating prices instead of changes; daily closes cut at different hours |
| How far does price usually go? | Quantiles (90% of cases go no further than this) of the move and of the deepest open loss | Volatility measured with future data |
| Is this hour, weekday or regime different? | Each group against the rest | With many groups, one stands out by luck |

A feature is the number a signal rule reads. `references/features.md` holds the common transformations and features with their formulas, and how to keep future values out of them: open it when defining or transforming an input.

## Compared with what

"0.3% gain after the signal" says nothing yet, since a rising market lifts price after any condition. Compare with the same holding time after any bar in the same period. If the condition mostly occurs in jumpy or trending times, compare with other bars from those times too.

## Keep it tradable

- Use only what was known at the decision: windows end at that bar; thresholds and regime labels come from the past.
- Measure from the first price you could enter at, usually the next bar's open.
- An effect gone within a bar or two is hard to trade. If price rises until bar 12 then goes flat, try exiting near bar 12.
- Put the gain over the baseline beside a round trip's fees, slippage and funding.

## Every answer has at least

- the number of separate episodes, not rows
- mean and median: a mean far above the median rests on a few days, so open them
- the baseline and the cost
- the result by year
- the result without the best few days
- how many ways it was measured, each of which counts as a try
- a few events checked on the chart
- moves as multiples of recent volatility (e.g. 1.5 ATR), when they span quiet and violent times

A single average hides where it came from.

> BTC 1h, after a bar that falls more than 3%, 62 separate episodes. 24h later: mean +0.31%, median +0.05%, 54% gains. Any 24h: mean +0.08%, 51% gains. Round trip cost 0.12%. Above baseline in 3 of 4 years. About half the excess comes from 4 days in one month. Measured 6 ways.

A thin hint, not an edge: the excess is 0.23%, and without those 4 days about 0.11%, no more than the cost. It may also be luck: only 62 episodes, and 6 ways tried.

## After Out-of-sample

Once it has been opened, the same measurements may be made there to understand the result, not to fix the strategy and run again.
