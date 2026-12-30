# Study report

The report behind the map's "Report" button: complete but tight, laid out like a research paper, in plain words. It must make sense to someone who opens nothing else, also when the study found no edge or opened nothing.

```markdown
# <The question and its answer in one line>

## Abstract
<One paragraph: what was asked, what was done, what came out in money terms
(return, worst drawdown, trades a month), how many versions were run and opened,
how far to trust it, what to do next. Or: no edge was found, and why.>

## 1. Introduction
<The question, the idea, and why it may pay. Say if nothing tested the reason.>

## 2. Data
<Markets and validation markets, timeframe, In-sample and Out-of-sample dates,
data faults that matter, costs charged, what the backtester leaves out.>

## 3. Method
<Baseline, directions, how versions were compared, submission conditions,
number of versions run, changes to the plan and whether results had been seen.>

## 4. Results
### Directions
| Direction | <Main measure> | Trades | Worst drawdown | Kept or dropped, and why |
### Submitted versions
<Side by side on In-sample and validation markets, with buy and hold.>
### Out-of-sample
<How many versions were opened, then every one: expected, actual, pass or fail,
next to In-sample and buy and hold. If none was opened, the condition that failed.>

![Figure 1. Account value of every opened version and buy and hold, with the start
of Out-of-sample marked](<chart>.png)

## 5. Discussion
<Why each version passed or lost its edge and which block is responsible; other
explanations; how far to trust it: trade counts, versions tried, Deflated Sharpe
if computed. With no edge, how large an effect could have slipped through.>

## 6. Limitations
<What this study cannot tell: history, markets, fills, missing costs, data used
to find fixes.>

## 7. Conclusion and next work
<What the user can do now. One to three proposals, each with its reason, the new
unseen data needed to test it and the result that would drop it. Or say plainly
to stop.>

## References
<Only sources you opened, linked.>

## Appendix
<Rules of each submitted version, followable by hand. Links to the card reports,
saved runs and run logs (`backtests/<direction>/runs.md`).>
```

- Deflated Sharpe is the probability that the Sharpe is more than the luck of the best of that many tries. It informs the reader and decides nothing.
- Stretches already opened cannot test a proposal, so say what data would and when it will exist.
- Links from `report/` go up a folder: `../analysis/<name>.md`.
