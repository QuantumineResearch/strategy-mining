---
name: research-plan
description: How to write and change the short plan.md a user approves before a strategy study, including its route, the steps chosen for this piece of work. Use it when a study is starting, when the user gives a trading idea or an existing strategy to improve, when choosing markets, periods, costs or submission conditions, and when an approved plan needs to change.
---
# The research plan

`plan.md`, in the study folder, fixes what decides the verdict before any result can tempt you to move it. Write it in the user's language, readable by a trader in about a minute. It holds only what the user has to approve; progress and results go in the study's README.

```markdown
# Plan: BTC breakout, 4-hour (version 1)

- **Goal:** find a BTC strategy worth trading, starting with breakouts.
- **Route:** full: Plan, Explore, Submit, Optimize (only if you agree), Out-of-sample, Conclude
- **Idea:** after a 4h close at a 20-candle high, the next 24 hours beat a typical
  24 hours after costs. It may pay because short sellers are forced to buy back.
  If they do not, the idea fails.
- **Core logic:** trade on 4h price. Buy after a close at a 20-candle high, sell
  24 hours later, same size every trade.
- **Baseline (the yardstick):** the core logic as it stands, being already simple.
- **Markets:** Binance perpetual BTCUSDT. Validation markets, where the idea should
  also work: ETHUSDT, SOLUSDT (default)
- **Data:** 4h signal, 1h bars for fills, funding. Coverage checked. (default)
- **In-sample (history to develop on):** 2023-01-01 to 2026-02-28 (default)
- **Out-of-sample (held back for the final test):** 2026-03-01 to 2026-11-30 (default)
- **Costs:** taker orders, fee 0.05%, slippage 0.01%, funding as charged (default)
- **Starting size:** 10,000 USDT a trade, one position at a time. Other sizes are
  compared during the study. (default)
- **Constraints:** long only, capital 10,000 USDT, leverage at most 3, drawdown
  (largest fall from a peak) at most 30% (default)
- **Main measure:** Sharpe (return for each unit of ups and downs) after costs (default)
- **To be submitted, on In-sample:** Sharpe above 1, at least 100 trades (default)
- **Also, only if parameters are searched:** the line above still met; PBO (how often
  the chosen settings rank in the worse half on data not used to choose them) 0.2 or
  lower; stable ratio (how close nearby settings come to the best) at least 0.5 (default)
- **On Out-of-sample, opened once:** profit after costs, and at least half the
  In-sample profit per trade (default)

## Directions, in order

1. Buying breakouts: the move carries on (the idea itself)
2. Buying after a sharp fall: forced selling pushes price too far (my reasoning, no source)

## Changes
(none)
```

## Filling it in

- Take what you can from the user's prompt, the project's instructions and their files.
- Fill the rest with sensible values and mark those `(default)`.
- Keep only the lines the route needs. A job that only sets size needs no submission conditions; a diagnosis of live trading holds nothing back.
- Ask only what would change the result and cannot be inferred, such as which exchange sets their fees or whether "gold" means a CFD or a perpetual. Ask one question at a time, with your suggestion.
- **Core logic** states in plain rules what the strategy trades on, when it enters, when it exits and how it sizes.
- The **baseline** is the simple version that later work is measured against: one signal, an exit after a fixed number of bars, fixed size, full costs. For a model that learns from data, use a linear regression on the same inputs. An existing strategy is its own baseline.
- **For an existing strategy,** add its location and parameters, the figures the user quotes with their period and costs, and what they want improved. Ask which dates it was built or tuned on, since those cannot serve as a final test.
- **Costs:** take them from the backtester's venue settings or the venue's published fees. Find out and say in the plan what the backtester leaves out, such as funding on perpetuals or slippage.
- **Fills:** one-minute bars cannot show whether a limit order really filled, or whether a trailing stop was hit before or after the bar's high. A strategy that relies on either needs tick data, or a plan that states how fills are assumed, such as a limit order filling only when price trades through it.

## Periods and validation markets

- **Out-of-sample** is by default about the last fifth of the days all researched instruments share. Adjust it so that In-sample covers rising, falling and flat markets and Out-of-sample holds enough trades to mean something. If the history is too short for that, say the final test is weak.
- Dates the user has already tuned on, or an earlier study has already opened, cannot serve as that test.
- **Validation markets:** choose them before any result, and check them over In-sample dates only. If there are none, say why.
- **Many instruments:** select them by liquidity at the start of the data, so that today's winners are not built into the test.
- **Before asking for approval,** check that the data covers everything the plan needs. For Out-of-sample, let a script count gaps and faults without showing you any price or chart.

## Submission conditions

- The user decides every condition. Suggest values, and say what each choice lets through.
- They apply at three moments: before a strategy is submitted, after a parameter search if there is one, and on Out-of-sample. Give each its own line in the plan and judge it only by that line.
- For Out-of-sample, offer two or three choices and say what each lets through: profit after costs alone passes a useless version about half the time. Once a version has In-sample trades, they show how often luck would pass the chosen condition; give that figure before opening.
- Say in the plan whether breaking a constraint, such as the drawdown limit, stops a version from being submitted.
- Write once how the main measure is computed and keep it the same for every version, so that versions can be compared.
- If several versions may be opened, name beforehand which one counts, so that the luckiest is not picked afterwards.
- Several strategies can be submitted, each judged by the same conditions.
- A version that fails a condition of the first two moments, or cannot be tested against it, does not go to Out-of-sample. If a searched version fails, the submitted one it came from can still go, because the search did not pick its values.
- If 100 trades is out of reach, say so now and suggest a number.
- Deflated Sharpe (the probability that the Sharpe is more than the luck of the best of that many versions) goes in the report and is not a condition.
- `references/conditions.md` has sample conditions, what each guards against and how to measure it.

## Approval and changes

- Have the plan agreed before any run, however short it is: a plan written after a result bends to fit it. If the user wants a run first, do it and note under `## Changes` that results had been seen.
- Once it is approved, ask before changing the goal, route, idea, baseline, markets, data and timeframe, costs, order type, periods, constraints, main measure or submission conditions.
- The core logic and starting size are only where the study starts, so replacing a block, comparing sizes within the constraints or trying a new direction is not a plan change.
- For each change, record under `## Changes` the old value, the new one, the reason, and whether you had already seen results. Moving a period does not make seen data unseen.
