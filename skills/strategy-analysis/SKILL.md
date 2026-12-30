---
name: strategy-analysis
description: How to take a backtest apart to find where profit and loss come from and which block is at fault. Use it when someone needs to know why a run or strategy wins or loses, when choosing the next improvement, when validation markets or Out-of-sample disappoint, and to explain every opened version, passed or failed.
---
# Reading a backtest

Headline figures say how much; the individual trades say why. First:

- Know what costs the run charged and how it filled orders.
- Check that gross profit minus separately charged costs equals net profit. Slippage is usually already in the fill prices, so do not subtract it twice.
- Run an existing strategy unchanged until it matches the figures the user knows. Where a stretch is held back for a final test, match only the part before it.

## Two uses

- **During Explore** the analysis ends in one change to test.
- **At Conclude,** after Out-of-sample is opened, it only explains, for every opened version.
  - For a pass, ask whether the profit came from the reason in the plan. The next section shows where else it can come from.
  - Runs made to diagnose never replace a version's result.
  - An idea that arises here is a proposal for a new study, on data not yet seen.

## Where the money comes from

- **Costs.** Compare gross profit and cost per trade. Gross 0.02% against 0.12% cost is hardly an edge; 0.10% against 0.12% is an edge that costs eat, which needs a different fix.
- **Side and market.** Long and short separately, each against buying and holding with the same money in the position.
- **Time and instrument.** By year, month, instrument and market regime (trending, ranging...).
- **Concentration.** Remove the best few trades and the best year and recompute. Trend strategies live on big winners; what you need is how much.

Check each group's trade count: among many groups, one losing badly by luck is ordinary.

## Which block is at fault

| Block | Isolate it | Evidence against it |
|---|---|---|
| Signal: does the effect exist at all? | Measure the return after each signal against any bar in the same period, or exit on time at several holding times | No gain before costs at any holding time |
| Entry: when and at what price you get in | Same signals, plain entry at the next open against the strategy's own | The gain seen from the signal is gone at your fill, or the trades missed were the best |
| Exit | Same entries, a time exit instead | The time exit does better; many losers first showed a good gain |
| Filter | Run without it | What it removes is no worse than what it keeps |
| Position size | The same trades at fixed size | Fixed size earns more for its risk; a few large positions carry the loss |

- **Random entries:** keep holding times, sides and trade count, and draw entry times at random, many times. If the strategy made 40% and 300 of 1,000 random versions made more, its signal and entry are nothing special yet.
- **Inside the trade:** compare the deepest open loss and highest open gain of winners and losers. Losers that never showed a gain point at signal or entry. A stop level read off them is fitted to them.
- **On the chart:** a typical trade, the largest loss and the worst losing run often expose code bugs and impossible fills.

A broken block does not condemn the idea; a signal that makes nothing before costs usually does. Blocks can interact, such as a stop that suits only one entry. When changing either would explain the result, say the evidence cannot separate them.

## When validation markets or Out-of-sample do badly

First ask: is it really worse? If Out-of-sample has 40 trades, draw 40 trades at random from In-sample a few thousand times and see where the new result falls. Then test each cause; do not pick the most comfortable one.

| Possible cause | Evidence that would show it |
|---|---|
| Too few trades, or bad luck | The result is within the usual range of draws from In-sample |
| Fitted to In-sample | Many versions tried or heavy tuning; neighbouring parameters were already weak |
| Changed market | Each regime performs as before, but the bad one now takes more time |
| Fading edge | The signal measured directly shrinks over time |
| Changed costs or trading conditions | Gross profit unchanged; fees, funding, spread or liquidity differ |
| This instrument differs | The reason for the profit was weak or absent on it from the start |
| Data or code fault | Odd fills, missing bars, two runs signalling differently at the same moment |

Several can be true at once.

## From cause to the next change (Explore)

- Choose one change that follows from the cause and that the idea's reason could have predicted. One that only deletes the worst trades usually fits noise.
- Rerun to see what a filter does. Deleting rows from the trade list does not show it, since freed money takes other trades.
- Each rerun is another try, and data used to find a fix cannot confirm it.
