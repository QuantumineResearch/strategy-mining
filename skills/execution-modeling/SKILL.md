---
name: execution-modeling
description: Whether a backtest's fill and cost assumptions can be trusted with the data at hand. Use it before writing or running a strategy with limit, stop, trailing stop or target orders, when choosing how fine the data must be (bars or ticks), when setting fees, slippage and funding, and when a result seems to depend on how orders were filled.
---
# Fill assumptions

A backtest guesses how orders would have filled, and the profit can come from that guess. Find out what your tool assumes; where the documentation is unclear, run one order over a few chosen bars.

## What a bar tells you

A bar does not say whether its high or low came first, or how much traded at each price.

| Order | Can a bar answer? | Cautious assumption |
|---|---|---|
| Market | Roughly | Next bar's open, plus spread and slippage |
| Limit | Whether price touched it, not whether you filled | Fill only when price trades through the limit by at least one tick |
| Stop (a market order sent when price touches) | Whether it triggered | Stop price plus slippage. If the bar opens beyond the stop, fill at the open, which is worse |
| Trailing stop (follows the best price) | Often not, since its level depends on the order of prices inside the bar | Try high first and low first; keep the worse trade result. Real prices can turn several times inside a bar, so it may still be worse |
| Stop and target both inside one bar | No | Assume the stop filled first |

Example: a long BTC position with a 0.5% trailing stop. The highest price so far is 60,300, so the stop sits at 59,998. The next 1-minute bar: open 60,300, high 60,600, low 60,200, close 60,500.

- Low first: 60,200 misses the stop, then price rises; the position is still open.
- High first: the stop moves to 60,297 and the fall to 60,200 exits.

The smaller the trail, stop or target is against a bar's range, the less a bar can answer. Count the trades that fall on such bars.

After a mid-bar entry, that bar's high or low may predate your fill, so do not count a target hit on it unless you can show the order.

## Limit orders

- **Queue.** Earlier orders at your price fill first. Price can touch 60,000 and bounce without filling yours.
- **Filled at the wrong moment** (adverse selection). A buy limit always fills when price falls through it and is easily missed when price turns straight up, so real fills tend to be worse than the average signal.
- Compare price after filled and missed signals. A gain that sits in the missed ones is money you cannot get.
- Decide beforehand how long an unfilled order waits, then whether it cancels or goes to market.

## With finer data

- **Smaller bars** show the order of high and low in most large bars, but not the order inside each small one.
- **Trade ticks** (every executed trade) show the price path and the volume at each price, but not the spread or your place in the queue.
- **Quote ticks** (best bid and ask) show the spread and when the opposite price reached your level, but not how much traded or your place in the queue.
- Ticks are heavy, so run on bars and load ticks only where the two price orders disagree.

## Run it twice

Compare a pessimistic run (limits fill only when traded through, the bad price order inside a bar) with an optimistic one (fill on touch, the good order). If only the optimistic run makes money, this data cannot settle the question.

## Costs and things often left out

- A signal computed on the close fills at the next bar's open at the earliest, which comes the moment the signal's bar closes.
- Maker fees for resting orders, taker fees for immediate fills, including a limit priced through the opposite side.
- Spread and slippage grow with order size against volume. A 20,000 USDT order in a minute that trades 50,000 USDT cannot be assumed to fill at one price.
- **Funding on perpetuals:** usually only positions open at the funding timestamp pay or receive, and the interval between timestamps can change. Use the recorded rates and times, not an average per hour held.
- **Borrow fees for shorts** run with holding time.
- **Overnight fees (swap) on CFDs and forex:** set by the broker, can change, and are usually charged triple on one day of the week to cover the weekend. Without a swap history, a backtest that holds for days is only approximate, so say so.
- Price can jump past a stop after a break or on news.
- Tick size, quantity step, minimum order value. With small capital, rounding can change the position size a lot.
- With leverage, check liquidation while holding, on the venue's liquidation price type.
