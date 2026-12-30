# Direction report

For a `direction` card: one reason to make money, and everything tried under it. A reader should get it in about a minute.

```markdown
# <Direction>: <kept or dropped, with the deciding figure>

**Verdict:** <kept or dropped, and why, in one line, filled in last>

## Design

### Why it could make money
<The reason and who is on the other side, or "reason unknown". What else the
reason predicts.>

### First version
<Signal, filter, entry, exit and position size, or the model with its inputs and
target. The result expected and the result that would drop the direction.>

## Build and results

### What was tried
| Attempt | What changed | <Main measure> | Trades | Outcome |
|---|---|---|---|---|
| [<name>](<file>.md) | <one thing> | <value> | <n> | <kept or dropped> |

### Best version
In-sample, <dates>, after costs. Best of <n> versions run in this direction.

| | Best | Baseline | Buy and hold |
|---|---|---|---|
| <main measure> | | | |
| Return | | | |
| Worst drawdown | | | |
| Trades | | | |
| <each year> | | | |

## Analysis
<What the results show, whether the reason's other predictions were seen, and
why the direction is kept or dropped.>

### What was kept, block by block
| Block | Compared | Kept | Why |
|---|---|---|---|
| <signal, entry, exit, filter or position size> | <options> | <choice> | <reason> |

### Worth trying again if
<For a dropped direction: what would have to change, such as new data, lower
costs or a market with more of the condition.>
```

- One row per attempt, failures and unfinished ones included: the count tells the reader how much luck the best one may hold.
- A block never compared gets no row.
- The block-by-block table lives only in this report.
