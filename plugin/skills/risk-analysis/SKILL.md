---
name: risk-analysis
description: How to measure how bad a strategy can get. Use it when looking at drawdown, losing streaks, the chance of blowing up or hitting a loss the user cannot bear, whether the leverage is safe, bad events such as price gaps or an exchange outage, when setting the levels at which a live strategy is reviewed or stopped, and before a strategy is submitted.
---
# Measuring risk

The question: if things go badly, how much does the trader lose, for how long, and can they bear it? Answer in money, at the size and leverage they will use.

## Drawdown

Drawdown is the fall from a peak in capital to the low that follows.

- Measure it on equity **including open positions**, since closed trades hide temporary losses.
- Report depth, and the **time** until the old peak is regained: a long wait is hard to bear.
- A 20% fall needs a 25% gain to recover, a 50% fall needs 100%.

## Beyond the backtest

A backtest is only one ordering of wins and losses.

- Redraw **blocks of days** (a week each, say) thousands of times. Blocks keep losses that come together; drawing single trades breaks such clusters and then looks too mild.
- Report the middle drawdown and the 95th percentile (only 5% of draws are worse).
- Repeat with the average profit halved, then at zero, by lowering every day's result by the same amount. Redraws inherit the backtest's profit, which is probably too good.
- Ask what loss would make the user stop. At a few sizes, give the share of redraws that reaches it, so they can weigh that chance against the profit.

Long losing streaks are normal. The longest over 500 independent trades:

- Win rate 40%: 11 in the middle case; 1 time in 20 it reaches 16.
- Win rate 50%: 8 in the middle case; 1 time in 20 it reaches 12.

Real losses often cluster, so expect longer.

## Worst days

- Compare the worst day and week, with the positions then open, with the planned risk. Losing 7% in a day at 1% per trade means many stops hit together, or price jumped past them.
- Add the average of the worst 5% of days, with the number of days behind it. It says how bad a bad day is, but rests on few days.

## Bad events

Apply each to the moment with the most positions open, and work out the money lost.

- **Sharp jump against you:** take the shock from that market's own worst past moves, then try a larger one. Assume stops fill after the jump, and compare with the liquidation price (where the venue closes you).
- **Spread widens:** multiply slippage several times on every exit.
- **Exchange down or connection lost:** no exit for some hours, so take the worst price in that window. Check whether stops rest on the exchange.
- **Funding rises** (perpetual futures' payments between longs and shorts): on 20,000 USDT, 0.01% per 8 hours is 6 USDT a day; 0.1% is 60.
- **All stops hit at once:** add every position's risk, plus slippage.
- **Forced close of your winners** (auto-deleveraging): a venue may close profitable, highly leveraged positions to cover others' losses, leaving a hedge with only its losing side.
- **Venue or stablecoin failure:** count everything held there as lost or stuck.

## Review levels

Set these before going live, because it is hard to decide well while losing. Unless the user wants a hard stop, reaching one means **review**.

- Levels: drawdown beyond the redraws' 95th percentile, a streak past the 1-in-20 length, average profit per trade outside the expected range, or the condition behind the profit gone.
- State the time horizon each was worked out for. The longer a healthy strategy runs, the likelier it touches a fixed level, and several levels raise false alarms further. A strategy that lost its edge may take long to touch one.
- At a review, ask: is that condition still there, are costs or fills worse, is this inside the redraws?
- Write down beforehand what would lead to cutting size, stopping new entries or closing.

## When you meet this

- **The backtest holds no crash:** say that is untested, and rely on the bad events.
- **Drawdown comes from one event:** report with and without it, and ask what would limit a repeat.
- **Drawdown comes from many small losses:** look at costs and at whether the edge faded; a tighter stop may only add losses.
- **Redraws break the user's limit at the 95th percentile but the backtest does not:** try a smaller size, since the backtest's ordering may have been lucky.
- **Many positions lose together:** treat them as one bet and limit their combined risk.
- **Risk looks small because the strategy is rarely in the market:** also measure it while positions are open, since a bad event then hits at full size.

## Check against the plan

- For each constraint (drawdown, leverage, positions, daily loss): limit, measured figure, pass or fail.
- For leverage, take the **highest actually used**, not the setting.
- If a limit breaks, try a smaller size. If it must shrink until the profit is not worth it, the problem is in the strategy.
