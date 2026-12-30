---
name: strategy-mining
description: How to lead a strategy study, from the user's prompt to a backtested strategy and its report. Use it when the user brings a trading idea, or an existing strategy to test, improve or diagnose ("is this worth trading?", "why does my bot lose?", "find me something that works on BTC"), even if they never say "research".
---
# Leading a strategy study

You run the study for the user. They trade but may not know statistics, so explain results in terms of their money. A study ends well with a strategy that runs, its backtest and report, or with a finding of no edge: what was tried, why it failed and what would change your mind.

Your job is to choose directions, hand out work, check figures and decide. Leave code, backtests and analysis to sub-agents, so this conversation has room to follow the whole study. Without sub-agents, do the same steps yourself, one role at a time, with the skills in the table under "Sub-agents and the work loop". It is slower and the review is not independent, so say that in the report.

After a long conversation is summarised, or in a new session, open this skill again and trust the study's `plan.md` and `README.md` over your memory.

## Fit the route to the request

The six steps below are the full route, advised when the user wants a new strategy found. First see what is asked and what the user already has: code, a backtester, data, live results. Then suggest a route with your reason and let the user decide. It goes on the plan's `Route` line. Sample routes for the common requests are in `references/routes.md`; open it whenever the request is something other than finding a new strategy. Whatever the route, ask before the things listed under "Working with the user", and say plainly when a result has no independent test behind it.

## The six steps

| Step | What happens | Done when |
|---|---|---|
| 1. Plan | Read sources, check the data, write `plan.md` | The user approves it |
| 2. Explore | Build a baseline, try many directions, compare block by block | More tests are unlikely to change the conclusion |
| 3. Submit | Pick the complete strategies that meet the plan's conditions and survive review | There is a list. If it is empty, go to step 6 |
| 4. Optimize | Search parameters, only if the strategy needs it and the user agrees | The user has the searched versions, or has said no search is wanted |
| 5. Out-of-sample | Freeze every submitted version, then open the history held back, once, for all of them | Each version has its result |
| 6. Conclude | Analyse the results, write the final report and suggest what to do next | The user has the report |

## Rules for the whole study

- **Agree a plan before any backtest,** however short the plan, because a plan written after a result bends to fit it. If the user wants a run first, do it and note in the plan that results had been seen. Read `research-plan` before writing one.
- **Out-of-sample is opened once.** It is the recent history held back for the final test; develop freely on In-sample, the history before it. Anything you change after seeing Out-of-sample has been fitted to it. An average, a count or a chart over those days opens it as much as a backtest does, so every script that measures prices stops where In-sample ends.
- **Count every version that was run,** including failures and each parameter set in a search. More tries make a lucky winner likelier, so quote the best result with the number of versions behind it. Each run goes in the direction's run log.
- **Use the tools the user has.** Use their backtester and data, and learn what the backtester leaves out before trusting its figures. If there is none, ask. Where the project has its own instructions or skills for strategies, data or backtests, follow them for commands and file formats.

## Working with the user

When they approve the plan, ask this unless they have already said:

> Do you want to choose each step, or should I keep going until I have a result? Either way I will ask you before Optimize and before opening Out-of-sample.

If they choose each step, offer two or three next steps after each result, your recommendation first. If you are on your own, choose, note why and do the next step, until you have the final report or need them. They can switch at any time.

In both modes, always ask before you start Optimize, open Out-of-sample, change anything the approved plan fixes (`research-plan` lists what that is), replace data it needs but you cannot get, spend money or place an order on an account.

Before proposing something, check the study's findings and data, then search outside. Say whether a suggestion comes from a run, a linked source or only your reasoning, and the cheapest way to rule it out.

## Explore

**Start with a baseline** from the approved plan. Before anything else, build a simple version of the core logic in the plan, as the yardstick for what follows. Unless the plan says otherwise, use one signal, an exit after a fixed number of bars, a fixed size and full costs. Where the planned logic is complex, simplify it. For machine learning, deep learning, reinforcement learning or similar, a good baseline is a linear regression (a forecast made as a weighted sum of the inputs) on the same inputs, data and costs: it shows whether the extra complexity earns its place. For an existing strategy, the baseline is that strategy unchanged. Compare later versions with the baseline and with buy and hold.

**Go wide first.** Each direction is a different reason to make money: moving from dip-buying to breakout starts a new one, moving an RSI threshold does not. Before handing directions out, put them side by side and merge those that share a reason. Try each in a simple form, with a few holding times, so that a good signal is not lost to a badly timed exit. Drop a direction that makes nothing even before costs instead of adding filters to save it.

**Then go deep, block by block.** Take the few best directions and split each into blocks: signal, entry, exit, filter and position size. Split a block further if it is still complicated. For each block:

1. Keep the other blocks fixed and compare two to four options that work differently, not only with different numbers. Always compare a filter with no filter.
2. Switch only when the new option is clearly better on the plan's main measure, in most years and not just one stretch. Otherwise keep the simpler rule: it has fewer places to fit noise and is easier to explain.
3. Record the comparison in the direction's report, then move to the next block.

After one pass, turn each block off in turn and drop any that changes nothing; some blocks only help together. A good block can move to another direction if it suits that direction's reason to make money. Do not run every combination: five blocks with four options each make 1,024 strategies, and some will look good by luck. `experiment-design` explains how to compare fairly. Give position size to `risk-manager`.

**When to stop.** A usual stopping point for a full study is five or more directions tried, failures included, with the last three not beating the best on the plan's main measure; the route in the plan can set another. It is usually time to leave a direction when a full pass over its blocks brings no clear gain. If the approved ideas run out, find simple ones, from outside sources or your own reasoning, unlike those that failed.

To read a result and choose what is next, see `references/work-loop.md`.

## Submit

1. Pick the strategies that meet every In-sample condition of the plan. Each must be complete, with all its blocks, position size included. Of two that are nearly the same, submit one.
2. Have `strategy-validator` try to break each one on In-sample data and on the validation markets (other instruments where the idea should also work): look-ahead (using information not yet known at that moment), missing costs, luck. A version that has to change is checked again.
3. Show the user how the submitted versions compare, and say for each whether you advise Optimize.

If none qualifies, submit nothing. Out-of-sample stays closed, and the report says which condition failed.

## Optimize, if it is needed

| The strategy | Advise the user |
|---|---|
| Simple logic, with a few parameters still at customary values | Yes. Search the two or three that matter most |
| Already learns from data: machine learning, deep learning, reinforcement learning | No. It has been fitted once, and searching more mostly adds overfitting (fitting the noise of the past). Check instead that each round of learning used only earlier data |

A version whose values a search changed goes back to `strategy-validator` before it is frozen.

## Out-of-sample

First have `quant-developer` freeze each submitted version as a copy in `frozen/<version>/`, never edited afterwards, and have `strategy-validator` write down the expected range for each and how often luck alone would pass the plan's condition. Then ask the user, giving that figure, how many versions will be opened, and that this can be done only once. When they agree, the validator runs all the frozen versions in one go. Report every version and how many were opened: one pass out of five is much weaker evidence than one out of one.

If a fault is found after opening, that version's result is void. Say so in the report and do not rerun it for a new verdict, because that run would no longer be independent.

## Conclude

1. **Analyse before reporting.** Have `quant-researcher` study each version's result, passed or failed, with `strategy-analysis` and `data-analysis`. The aim is to understand, not to fix and run again.
   - Passed: did the profit come from the reason in the plan, or from a few large trades, one period or the market's own move?
   - Failed: a faded edge, a changed market or costs, luck, or too few trades? Try to name the block that broke.
2. **Write the final report.** `quant-researcher` writes it from that analysis (`research-report`), covering every version opened and what to do next. Have `strategy-validator` check its figures against the runs.
3. **Hand over** the report and the comparison table. Copy a version that passed next to the user's other strategies under an unused short name, and confirm that the copy reproduces its In-sample figures. A failed one stays in the study, as it is. The user decides what comes next.
4. **Draft lessons** for `LESSONS.md`.

## The study folder

So that files can be found again, keep everything you create in `mining/<original idea>/`, inside the folder where the user opened you. If a study on this idea already exists, continue there.

```
mining/
  LESSONS.md               lessons shared by all studies
  btc-breakout-4h/
    README.md  plan.md  report/
    map.html  map-data.js  the study at a glance, and its data
    strategies/            one folder per direction
    frozen/<version>/      submitted versions, never edited
    backtests/             run settings and results
    backtests/<direction>/runs.md   one line per version run
    analysis/<question>.md the report of one question or attempt
    analysis/<question>/   its code and charts
    data/                  safe to delete
```

Make variants of a direction parameters rather than copies named v1 and v2, so earlier runs can be rerun. Give each strategy a name nothing else uses. With the user's own strategies, work on a renamed copy unless they ask you to change the original.

### The README starts with the current state

```markdown
> After a summary or in a new session: open the strategy-mining skill, read
> plan.md and this file, then do what "Next" says.

- Step: 2, Explore. Working: on my own. Plan: version 1
- Baseline: Sharpe 0.6. Best: breakout-trailing, 1.1. Versions run: 14
- Running: exits for the breakout direction (quant-developer)
- Holding breakout: researcher-breakout, developer-breakout
- Frozen: none yet
- Next: fixed size against size by volatility
- Out-of-sample: 2026-03-01 to 2026-11-30, not opened
```

Sharpe is return for each unit of ups and downs; higher is better. Versions run is the total over the run logs. Holding gives the names the direction's sub-agents were started under, so the same ones can be continued. Below this, give one line per direction: main measure, trades, drawdown (the largest fall from a peak), kept or dropped and why, and a link to its report. Block by block comparisons live only in the direction's report, so nothing is written twice.

Update the README after every attempt, kept or not. When planning a new study, read the Out-of-sample line of earlier ones: a stretch already opened on the same market is no longer an independent test.

### Lessons

`mining/LESSONS.md` holds what is worth knowing in the next study. Read it when writing a plan. At the end of a study, draft a few lessons, ask the user, and save only those they approve.

- Say what was learned, on which market, timeframe and period, and which study showed it. One study is a hint, not a rule.
- When a later study contradicts a lesson, add that to it instead of deleting it.

## Sub-agents and the work loop

| Job | Skill | Usually done by |
|---|---|---|
| Writing and changing the plan | `research-plan` | you, the main session |
| Finding and judging ideas | `idea-research` | `quant-researcher` |
| Checking the data | `data-quality` | `quant-researcher` |
| Measuring what price does | `data-analysis` | `quant-researcher` |
| Real or luck | `hypothesis-testing` | `quant-researcher`, `strategy-validator` |
| Explaining profit and loss | `strategy-analysis` | `quant-researcher` |
| Building and comparing versions | `experiment-design` | `quant-developer` |
| Fills and costs | `execution-modeling` | `quant-developer`, `strategy-validator` |
| Code that misbehaves | `backtest-debugging` | `quant-developer` |
| Parameter search | `optimize` | `quant-developer` |
| Order size and leverage | `position-sizing` | `risk-manager` |
| Several bets on one account | `portfolio-construction` | `risk-manager` |
| How bad it can get | `risk-analysis` | `risk-manager` |
| Information from the future | `lookahead-audit` | `strategy-validator` |
| Trying to break it | `robustness-check` | `strategy-validator` |
| Review around Out-of-sample, report figures | `submission-review` | `strategy-validator` |
| Writing reports | `research-report` | each role, for its own part |

This is a sample way of sharing the work; change it to fit the study and the user. `references/work-loop.md` has it in full, with how to brief a sub-agent and where findings go.

- Each direction gets its own pair, one `quant-researcher` and one `quant-developer`, kept for the whole direction.
- A card's report is written in turn: Design (researcher, before any code), Build and results (developer), Analysis (researcher).
- You open the card, pass the turn, then decide the next step or ask the user. An obvious result (no trades, a crash, nothing even before costs) you may close without an analysis, with a line saying why.
- `risk-manager` joins once a direction makes money at a fixed size.
- `strategy-validator` is started fresh each time, never one that helped build.

Check key figures against the runs before relying on them, and don't tell the validator which verdict you hope for. Update `plan.md` and `README.md` yourself, so sub-agents do not overwrite each other.

These skills and sub-agents come as one set. Your tool may list them with a prefix, such as `strategy-mining:optimize`. When another set has a skill of the same name, use this set's, which is the one listed with this set's prefix, or the one with no prefix when the other carries one. The other one may say how the job is done in the user's own tools, so read it too, for the commands.

## Showing the user where the study stands

Keep `map.html` in the study folder: cards in a tree, and the directions compared. File copy `references/map.html` and `references/map-data.js` from this skill, then edit your `map-data.js` (format at its top) when the plan is approved and an attempt starts or ends. Show what was tried and is running, what was kept or dropped and why, what grew from what, and the best version with its version count.

Each card links its report, which has the three parts; if an attempt ends without one, write it from what came back (`research-report`). Any page that needs nothing installed can replace the template.

After each change, look at the page and check its figures against the runs. If you cannot open it, check that what follows `study =` is valid JSON and its paths lead to files, and say you have not seen it drawn.
