# Version report

For one frozen version: its `submitted` card and, once opened, its `out-of-sample` card.

- **Submitted card,** written before Out-of-sample is opened: what the version is and what to expect. Finish it when the version is frozen. Whoever runs the final test adds the expected range before the run; after that it is left alone, so the prediction stays honest.
- **Out-of-sample card:** what happened, with a link to the first instead of repeating it.

## Submitted card

```markdown
# <Version>: <what it made In-sample, and its worst drawdown>

**Verdict:** <submitted, or what still has to happen; return, worst drawdown in
money and %, trades a month; the biggest reason for doubt>

## Design

### Rules
<Market, timeframe, entry, exit, filter, position size: clear enough to follow
by hand.>

| Parameter | Value | How it was chosen |
|---|---|---|
| | | <customary value, compared, or searched> |

## Build and results

### Results
| | In-sample | Validation markets | Buy and hold |
|---|---|---|---|
| Net profit | | | |
| <main measure> | | | |
| Worst drawdown | | | |
| Trades | | | |

| Year | Strategy | Buy and hold |
|---|---|---|

![Account value and falls from its peak, In-sample, next to buy and hold](<version>/equity.png)

### Costs
<What was charged, and what the backtester leaves out, with which way that
bends the result.>

### One real trade
<Date, entry and exit prices, reason, result. Add a losing one if it shows the
risk better.>

### Frozen copy
`frozen/<version>/`: <code, parameters and run settings>

## Analysis

### Weak points
<What validation found and was not fixed; validation markets used to work out
fixes; versions run; PBO and stable ratio if parameters were searched.>

### Signs it has stopped working
<Things the user can watch, with numbers: a drawdown or losing run beyond any
in testing, or the condition that produces the profit going away.>

## Expected on Out-of-sample
<Written before opening, by whoever runs the final test: range for the pass
condition and for trade count, how it was computed, and what counts as a pass.>
```

## Out-of-sample card

```markdown
# <Version>: <passed or failed, with the figure>

**Verdict:** <result against the pass condition; 1 of how many versions opened>

## Design
Rules and In-sample detail: [<version>](<version>.md)

## Build and results

| | In-sample | Validation markets | Out-of-sample | Buy and hold, Out-of-sample |
|---|---|---|---|---|
| Profit per trade after costs | | | | |
| <main measure> | | | | |
| Worst drawdown | | | | |
| Trades | | | | |

| | Expected | Actual |
|---|---|---|

![Account value over In-sample and Out-of-sample, with the opening date marked](<version>-out-of-sample/equity.png)

## Analysis

### Why it came out this way
<Passed: from the reason in the plan, or from a few trades, one period or the
market's own move? Failed: which block or cause, and what cannot be told apart.>

### What changes from here
<Only if the result alters the signs to watch.>
```

- The results table is the one thing copied from the first report, so that all stretches can be read side by side.
- Compare per trade or per day: stretches differ in length, so totals mislead.
