# Experiment report

For a `backtest`, `finding` or `check` card: one question, one page, the shortest report of all.

| Card | The question | Its evidence |
|---|---|---|
| `backtest` | What did one change do to the result? | Before and after, on the same period, costs and size |
| `finding` | What does price do? Measured in data, without trades | Separate episodes, mean and median, against any bar |
| `check` | Does a result survive an attempt to break it? | Original and stressed, against what was to count as broken |

```markdown
# <The question, answered in one line>

**Verdict:** <the answer in one line, filled in last>

## Design
- **Question:** <what this card asks, and why it matters>
- **Changed or measured:** <the one thing, with its exact rule>
- **Held fixed:** <market, period, costs, size, the other blocks>
- **Expected beforehand:** <the result, and why>
- **Would drop it:** <the result that would>

## Build and results
- **Built:** <what was coded, and where it differs from the design>

| | <this> | <compared with> |
|---|---|---|
| <two to four figures> | | |
| Trades or episodes | | |

![<what the chart shows>](<question>/<chart>.png)

- **Own variants:** <added by whoever ran it, marked as theirs, with the reason>
- **Checked:** <what was checked; versions run>

Runs: <names of the saved runs or scripts>

## Analysis
- **Answer:** <two sentences at most, with the size of the effect, and whether the expectation held>
- **How sure:** <strong, weak or unclear, and why>
- **What it changes:** <keep or drop, and the next step>
- **What would show this is wrong:** <a result or observation>
```

- A title that answers: "Do BTC 4h breaks of the 20-bar high keep going? Yes, but only 0.08% more than usual, not enough to pay the 0.12% cost".
- Design is written before the run. If none was, say so rather than writing one afterwards.
