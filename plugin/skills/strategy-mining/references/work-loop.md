# The work loop

This is a sample way of sharing the work, not a rule. Change it to fit the study and what the user wants.

## Who holds what

- The main session coordinates: it opens a card, passes the turn, checks key figures against the runs, keeps `plan.md`, the README and the map, and decides the next step when working on its own, or asks the user when they choose each step.
- Each direction gets its own pair, one `quant-researcher` and one `quant-developer`. Note in the README who holds it.
- Every card has one report in `analysis/`. Things are handed over through it. Agents may also message each other where the tool allows, but what matters still ends up in the report.

## One round for a card

- The researcher writes **Design** before any code, with all the developer needs: the reason, the exact signal, filter, entry and exit or the model with its inputs and target, any formula, the result expected and the result that would drop it.
- The developer codes it as written, runs it, may or may not add variants of their own (their decision, marked as their own), then writes **Build and results** and a line per version in `backtests/<direction>/runs.md`.
- The researcher reads that, writes **Analysis**, proposes the next card, then fills in the title and the one-line verdict.
- You decide, or ask the user. An obvious result (no trades, a crash, nothing even before costs) may be closed without an analysis, with a line saying why.
- Leave the developer's idea pages (`experiment-design`) to the developer, so the researcher judges the results with an independent view.

## Several directions at once

- Three directions means three pairs, side by side where the tool allows.
- Each pair writes only in its own direction's code, runs and reports, so pairs do not overwrite each other.

## Size and risk

- Once a direction makes money at a fixed size, `risk-manager` works the same way: its Design is the size rule and the loss it plans for, the developer codes it if strategy code is needed, and the risk-manager writes the Analysis.

## Review

- Start `strategy-validator` fresh each time, with a clean context, never one that helped build.

## Keeping the same sub-agent

- Where the tool can continue a sub-agent that has finished, continue the same one, so it keeps what it knows. Note in the README the name each was started under.
- Where it cannot, a new one reads the direction's reports.

## Briefing a sub-agent

- A sub-agent knows only what you write and cannot ask the user. Send it the question, paths to the plan, study folder and card's report, how backtests are run here, the relevant runs, what is ruled out, what it must not do and what to return.
- Give paths instead of pasting long text.
- It opens its own skills; do not tell it to skip them, because they hold checks.
- To `quant-researcher` give ideas, data, causes and the final report.
- To `quant-developer` give the Design, strategy code, block comparisons and any parameter search.
- To `risk-manager` give position size, capital and leverage.
- To `strategy-validator` give the versions to break before submission, the one Out-of-sample run and the report's figures to check.

## Where findings go

- What the validator finds goes to the direction's researcher, who looks for the cause and designs the change; the developer codes it; then the validator checks again.
- Drawdown or leverage beyond the constraints goes to `risk-manager`; if sizing cannot fix it, ask the researcher why.
- After a look-ahead or fill bug, have the developer rerun every In-sample result that relied on the code.
- Pass findings on whole, with runs and numbers. An improved version counts as another attempt.
- If a weakness returns after its cause was fixed, the idea itself is probably the problem. One that cannot be fixed but does not sink the idea belongs in the report.
- A validation market used to find a fix is no longer independent, so say so.

## Tool notes

- When starting a sub-agent, say which role it is by the role's name, such as `quant-developer`, and give it a name of its own for the direction, so it can be continued later.
- Give a reviewer a clean context where the tool lets you choose; some tools pass the whole conversation to a sub-agent by default.
- If the tool limits how many run at once, take the directions in turn.

## Without sub-agents

- Do the same steps yourself, one role at a time, writing each part before starting the next. It is slower and the review is not independent; the report says so.

## Reading a result and choosing what is next

Pick the question whose answer would most change your next move for the least work. Before a run, note the one thing you are changing and what you expect. A backtest can finish cleanly and still trade something other than the plan, so check a trade or two against the bars before giving anyone a number.

| The result | Usually worth doing next |
|---|---|
| Too good to believe | Have `strategy-validator` run `lookahead-audit` before anything else |
| No profit even before costs | Rethink or drop the signal; a filter here mostly fits noise |
| Profit that costs erase | Trade less, hold longer or fill orders differently |
| Profit on one side or in one period only | Compare with the market's own move and random entries |
| Good entries with a time exit, a losing full system | The exit block is at fault; simplify it |
| Losses in clusters | Filter only what the idea would have predicted beforehand |
| No trades twice running | Check code and data before the idea; loosening thresholds changes what you are testing |
| Good | Keep it, and still try another direction to compare |
