---
name: backtest-debugging
description: How to find the fault when strategy code does not do what its rules say, or when two results that should match do not. Use it when a backtest has no trades or far too many, profits look too good, figures differ from the user's or from live trading, results change between runs, and to check new code before trusting its figures.
---
# Debugging a backtest

Code that runs without errors can still do something other than your rule. Before fixing, write the rule in words, exactly enough that from a piece of data you could work out by hand where it must enter and exit.

## Symptom and where to look first

| What you see | Look first at |
|---|---|
| No trades | Which condition is never true; indicators without enough warm-up data; rejected orders; a quantity rounded to 0 |
| Far too many trades | A condition true on many bars in a row, so it re-enters; no check for an open position or pending order |
| Profit too good to believe | Data from the future; fills at prices nobody could get; missing costs; wrong position size or leverage |
| Differs from the user's figures | Data, period, timezone, fees, parameters, starting capital |
| Differs from live trading | Unclosed bars; length of warm-up data; fill price and delay; orders the venue rejected |
| Two runs, two results | Random numbers without a fixed seed; symbols processed in no fixed order; data downloaded again in between |

## Shrink it

Take one symbol, a few days and one trade you can compute by hand. For example, buy 0.1 BTC at 60,000, sell at 60,600, fee 0.05% each side: gross 60.00, fees 6.03, net 53.97 USDT. If the tool says otherwise, the fault is inside one trade.

## Find the first divergence

Print values bar by bar and compare in the order below. Fix the earliest mismatch first, since later layers inherit it. Fix one fault at a time and rerun before the next, so you know which change moved the result.

1. **Data:** prices, timestamps, bar count.
2. **Indicators:** values at a few bars against a hand calculation.
3. **Signals:** which bars meet the condition.
4. **Orders:** type, price, quantity, time sent, whether cancelled or rejected.
5. **Fills:** price and time.
6. **Costs and profit.**

Compare two runs the same way: find the first trade that differs in the two trade lists. Later trades may differ only because of it.

## Common faults that raise no error

- **A window that includes the current bar.** "Close breaks the 20-bar high" never happens if that high includes the current bar's own high.
- **Indicator warm-up.** An EMA and other indicators built from their previous value give different numbers depending on the start date. Let them run over a long stretch before allowing entries.
- **Rounding.** A quantity below the venue's step becomes 0; a price off the tick size is rejected.
- **Timezones and bar timestamps.** A bar stamped with its open time, treated as already closed, hands the code a close that has not happened yet.
- **Stacked positions.** A new order sent while the old one is unfilled; an old stop left working after the exit.
- **Silent rejections.** Not enough margin, below the minimum order value. Count orders sent, filled and rejected.
- **State shared between symbols**, e.g. one "in a position" variable for all 10.

## Dummy strategies with known results

Run them through the same tool and settings to separate faults in the tool setup from faults in the strategy.

- **Buy on the first bar, sell on the last:** the result is the price change, less fees and funding.
- **Enter daily at 00:00, hold 1 hour:** there are as many trades as days.
- **Random entries, many times:** with longs and shorts balanced, the average loss is about the costs.
- **Zero fees, then with fees:** the gap equals the fees worked out by hand.

## Does the code read the future?

- Cut the raw data at an earlier date, in the middle of a day if daily bars are used, drop every bar not yet closed at the cut, and rerun from the same start. Every trade closed before the cut must stay the same; a difference means the code used later data.
- Recompute features and other saved files from the cut data too, or the fault stays hidden in them.
- The cut does not test fill prices, such as a signal from the close filled at that bar's open. Check a few by hand.

## After the fix

- Rerun the hand-computed trade, then every result that rested on that code, parameter searches included. The old figures no longer count.
- A run on data held back for a final test is the exception: it is void, and is not made again for a new verdict.
