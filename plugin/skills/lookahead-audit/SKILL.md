---
name: lookahead-audit
description: How to check code and results for information taken from the future. Use it before trusting a backtest or any new version of it, when a profit looks too good or differs widely from live trading, and when a strategy merges timeframes, fills on the signal bar, uses models or whole-dataset figures, or picks markets from a list.
---
# Auditing for look-ahead

This fault raises no error and usually makes results look better. The test for every decision: was this value already known in real life at that moment?

Read the code for the places below, then run the truncation test, then check fills. Each catches leaks the others miss.

## Where it usually leaks

| Place | What goes wrong | What it should do |
|---|---|---|
| The current bar | A signal from the close fills at that bar's open, low or close | Fill at the next bar's open, plus slippage |
| Bar timestamps | A bar stamped with its open time counts as closed from then | Use it after it closes |
| Merging timeframes | Hourly bars see the same day's daily bar | Join only higher bars already closed |
| Negative shifts, centred windows | Later rows enter today's value | End windows at the current bar |
| Whole-period figures | Mean, percentile, min or max over all the data | Compute from the past only |
| Repainting indicators | Swing highs and lows (zigzag, pivots) confirmed bars later | Use from the confirmation |
| Filling gaps | A missing value filled from a later one | Carry old values forward |
| Late or revised figures | Dated by period, not release | Use from release, as first published |
| Market list | Today's survivors tested on the past (survivorship) | The list as it stood then |
| Learned models | A scaler or feature fitted on all the data; labels reaching into the test stretch | Fit on the past, cut the overlap |
| Parameters, filters | Chosen after seeing the tested period | Choose earlier, or call it In-sample |

## The truncation test

1. Run the full In-sample period, or all the history when nothing is held back for a final test; save trades, and indicator and signal values bar by bar.
2. Cut the **raw data** in the middle of the largest bar the strategy uses, such as 13:00 if it reads daily bars. A cut at the start of a day leaves every daily bar complete and misses a same-day leak.
3. Drop, or rebuild from smaller bars, every bar that had not closed by the cut. A separately downloaded daily file cut by opening time still holds that day's close.
4. Rebuild precomputed files (features, labels, regimes, market lists) too, then rerun with the same settings.
5. Compare everything before the cut. Trades must be identical, apart from those force-closed by the end of data.
6. Compare values closely in the last bars, where a leak of one or two bars shows. "Missing here, a value there" is a difference.
7. Repeat at several cut dates, including busy stretches.

If the full run closed 212 trades before 13:00 on 1 April, the run cut there must have exactly those 212. One changed time or price is a fault, even if total profit barely moves.

## Other tests

- **Check fills:** truncation does **not** cover them. A signal from a bar's close filled at that bar's open passes at every cut date. For every trade, check that the fill comes no earlier than the open of the next bar, and that the price existed then.
- **Change the future:** randomise every price after time T; decisions up to T must stay the same. This misses fills too.
- **Delay the signal one bar:** a real edge usually weakens in part. If profit vanishes, suspect a leak or a very short-lived signal.
- **Work a few trades by hand** from data available at the decision.
- **Compare with live or paper trading:** the same bar should give the same signal.

Truncation also misses parameters chosen with the period in view, survivor lists and revised figures already in the data. Ask where each came from and when.

## Telling it from indicator warm-up

Indicators such as EMA depend on where they start, so change one end at a time.

- Trades change with the **end** date: the code reads future data.
- Trades change with the **start** date: warm-up is too short; a longer one should remove the difference.

## When you meet this

- **Two runs on identical data differ:** fix randomness or processing order first, or no comparison means anything.
- **The code cannot be rerun on cut data:** say truncation was not done; hand checks and reading the code are weaker evidence.
- **One bar's delay removes the profit but no leak shows:** recheck fills, and report it as unexplained.

## After finding one

Fix it, run all the tests again, and treat every earlier result as void, parameter searches included. A run on data held back for a final test is void too, and is not made again for a new verdict.
