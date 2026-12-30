---
name: submission-review
description: The review before and after opening Out-of-sample (data held back for the final test). Use it to decide whether one or several strategy versions qualify for submission, before running them on Out-of-sample, when reading those results, and when checking a report's figures against the runs.
---
# Review before submitting

Out-of-sample gives a clean answer only once, so find what can be wrong before opening it.

## Before opening

Check each version by itself, and again whenever it changes, such as after a parameter search:

- **Complete:** every part is there, position size included.
- **Submission conditions:** that exact version meets every In-sample condition of the plan. PBO and stable ratio (limits on parameter-search overfitting) apply only if a search chose its values.
- **Frozen:** every version's code, parameters, markets, size, leverage, costs and fill assumptions are saved as one fixed copy in `frozen/<version>/` in the study folder, after any parameter search, and not edited afterwards.
- **Data checked blind:** count missing bars, duplicate times and impossible prices without showing a price.
- **Dates unused:** nobody, the user and earlier studies included, has chosen or tuned anything on them. If someone has, the run is no longer an independent test: say so before opening, and let the user decide whether to go on.
- **Predictions and pass condition written.**
- **Rehearsed:** run the exact command for all versions on some In-sample first, to catch crashes and wrong paths.

The frozen copy, the predictions and the rehearsal come last, just before opening. The rest can be checked as soon as a version is put forward.

## Predict the range

For each version, write a range for the pass condition's measure and one for trade count.

Say 38 months of In-sample hold 400 trades averaging 0.25% each, standard deviation (spread around the average) 2%. Nine months should hold about 95 trades. Draw 95 In-sample trades thousands of times and keep the middle 90%: about -0.09% to +0.59% per trade. It includes zero, so 95 trades cannot prove an edge.

- Redraw blocks of time if losses cluster; this usually widens the range.
- Expect the low side: the version was chosen for looking good.
- For trade count, see how it varies across In-sample stretches of the same length.
- Work out how easily luck passes: subtract the average from the In-sample trades so they earn zero, redraw, and count how often the condition is still met. If the condition is only "profit after costs", that is about 50% for one useless version. At least one passes about 88% of the time among 3 unrelated ones, and about 71% among 5 close variants (correlation 0.8).

## Open once

- Run all frozen versions in one go; look at none until all have run.
- Indicators warm up on earlier data.
- A crash before any result shows: fix only the crash, rerun and say so.
- Anything changed after seeing results makes this stretch seen data.

## Read the result

Pass or fail comes **only** from the plan's condition. The range helps explain it. Compare per trade or per day, not totals.

| Result | What it means |
|---|---|
| Passes, in range | A pass; say how wide the range is |
| Passes, below range | Still a pass, but weaker than expected; say what may have changed |
| Fails, in range | A fail, possibly bad luck |
| Fails, below range | A fail; something likely differs from before |
| Far above range | Check code, data and market first |
| Trade count far from expected | Find out why before trusting the profit |

With several versions:

- Report every one and how many were opened, not only the best.
- Similar versions passing together count as roughly one confirmation.
- Among 5 unrelated sound versions, the chance that at least one lands outside its 90% range is about 41%, so one is not alarming by itself.

## Match the report to the runs

Fix any mismatch before the report goes out.

- Every figure is in a saved run, with the right version, parameters, markets and dates.
- Costs, size, leverage and capital match; drawdown and Sharpe say how they were measured.
- Every version opened has its own report, failed ones included, with expected beside actual, how many were opened and how many were tried.
- The claims stay within the evidence, and written rules match the code.
- The files handed over, run by themselves, reproduce the **In-sample** figures. This needs no second look at Out-of-sample.

## Block or note

Blocks submission:

- The code looks ahead.
- The version is incomplete or misses a plan condition.
- Realistic costs, delay or fills remove the profit.

Goes in the report:

- A weakness that cannot be fixed but does not sink the idea.
- Few trades, a wide range, what the backtester leaves out.
- Validation markets used to find a fix.
- Deflated Sharpe (the probability that the Sharpe is more than the luck of the best of that many versions). It is not a condition.
