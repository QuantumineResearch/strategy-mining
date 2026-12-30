---
name: robustness-check
description: How to try to break a finished strategy before trusting it. Use it when asking whether a strategy, or each of several versions, is robust or overfit, whether profit survives costs, late entries, other parameters, seeds, markets or periods, and before submitting it or trading it live.
---
# Testing robustness

The aim is to break the strategy. Work on In-sample data and the validation markets (chosen beforehand, not used to build it), with rules and parameters fixed. Leave Out-of-sample alone.

## The tests

| Test | Worrying when |
|---|---|
| Double fees and slippage (a stress). Also find the cost where profit reaches zero, which says more than pass or fail | Little room above realistic cost |
| Enter one or two bars late | One bar turns profit into loss |
| Neighbouring parameters (one step, or ±20%) | One step drops profit sharply |
| Each year and market regime | One stretch carries it all |
| Remove the best few trades; report how many carry the profit | They share one event or short stretch, or the idea predicts many small gains |
| Validation markets | Most lose |
| Pessimistic fills (the worse outcome whenever bars cannot settle it) | Only optimistic fills make money |
| Reverse the signal (two-way strategies) | The reverse also profits |
| Redraw trades with replacement many times, or blocks of time if losses cluster | A large share of redraws ends at zero or less; report it |
| Shift bar boundaries (4h bars starting an hour later) | Profit vanishes |
| Leave out one market at a time | One name carries the portfolio |
| Retrain with other random seeds and a moved training window | The result depends on the seed or window |

## Which tests to run

1. Check for look-ahead first: a strategy that reads the future can pass most of these tests.
2. Then realistic costs and fills, what live trading would face.
3. Then the tests aimed at where this kind of strategy is likely to break.

Before running, write what would count as broken. Test each submitted version separately, with the same tests and the same limits.

Not all of them are needed. Where to look first:

- **Many trades, thin profit each:** costs, late entry, pessimistic fills.
- **Trend following, few big winners:** best trades removed, by year, validation markets.
- **Limit, stop or trailing orders:** pessimistic fills, finer data.
- **Heavy parameter searching:** neighbours, validation markets.
- **Learns from data** (machine, deep or reinforcement learning): seeds and training window, validation markets.
- **Collects funding or a price spread:** funding near zero, costs.
- **Many markets:** leave one out, market list as of each date.

## Compare properly

- Change **one thing** from the original each time.
- Compare profit **per trade or per day**, not totals, when runs differ in length.
- Put the trade count beside every figure. Over a few dozen trades, small differences say nothing.
- At 0.05% fee per side, doubling fees costs another 0.10% per trade: 0.25% becomes 0.15%, weaker but not broken.

## Weaker or broken

- **Weaker (normal):** profit falls but stays positive, some years are poorer, neighbours are a little lower, most validation markets gain less.
- **Broken:** profit reaches zero or turns negative, only one stretch gains, neighbours or most validation markets lose.
- More tests mean more chance a sound strategy looks bad on one. Look for several pointing at the same weakness, and at the trade count behind each. A pass elsewhere still does not cancel a clear break.
- Unless the plan says otherwise, only **realistic** costs, delay or fills taking the profit away blocks submission. Doubled fees are a stress, not realistic costs.
- A break of another kind does not block by itself. Report it before Out-of-sample is opened, so that whoever decides can still stop.
- Report any other weakness with its runs and figures, so its cause can be looked for. If it cannot be fixed but does not sink the idea, it goes in the report.

## When you meet this

Collect what is needed to find the cause:

- **One bar late loses the profit:** give profit at each bar of delay, which shows how fast the edge fades.
- **A few trades carry it:** give their dates and what they share. For trend following a handful can carry all the profit even with a real edge.
- **One year carries it:** give the result without that year, and what the market did in it.
- **Neighbours lose:** give profit at every step, to tell a narrow region from a lone peak.
- **Validation markets lose:** report each market alone, and ask whether the reason for the profit should exist there at all.
- **Seeds disagree:** report the spread over all seeds, not the best run.

## Overfitting

Count every version and parameter set tried: the more there were, the more luck in the best. If parameters were searched, look at PBO (how often the chosen settings rank in the worse half on data not used to choose them) and at the neighbours of the chosen set.

## Don't patch to pass

A filter added to get through a test makes a new version, so every test runs again. A market or period used to find the fix is no longer independent.
