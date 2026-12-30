# Sizing from a stop

Size each trade by how much it loses if the stop (the price that says the trade is wrong) is hit. Fits strategies with a stop, or with a distance that can stand in for one. These are ideas to try, not rules; decide from the situation.

## How it developed

- **Percent of capital:** each position is a set share of the account, so size follows the account. Left open: a far stop and a near stop lose very different money.
- **Risk per trade:** divide the money you accept to lose by the stop distance, so every stopped trade loses about the same planned amount. Left open: many stops can be hit together.
- **Total open risk:** add up what all open trades would lose at their stops and limit the sum, so one bad day stays within what the account can bear. Still open: price can jump past a stop.

## Directions to try

- Compare realised loss with planned loss on past stopped trades, and size from the bad end of that ratio. Stops often fill worse than their price, and the difference may vary by session or market.
- Include round-trip fees and slippage in the distance, so the planned loss is what really leaves the account.
- Set a minimum stop distance from costs, and widen it or skip the trade below it. Very close stops make unusually large orders where costs are most of the planned loss.
- Work out a second size from the worst price jump that market has shown over a holding period, and take the smaller. A stop does not stop a gap.
- Without a stop, use the adverse move that only a small share of past stretches, as long as the holding time, went beyond. This gives a size without adding an exit.
- Group trades by stop distance and compare the profit per unit of order value. If far-stop trades earn much more, equal risk is shrinking your better trades.
- With several units, recount open risk after each add and each stop move, with every planned add filled. The total is what a reversal can take.
