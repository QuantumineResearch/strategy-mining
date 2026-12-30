# Kelly: sizing from the edge

Work out how much to risk from how large and how reliable the edge (average profit after costs) is. Fits when there are many independent past trades and the question is how much in total. These are ideas to try, not rules; decide from the situation.

## How it developed

- **Kelly:** compute the size from the edge and the win-to-loss ratio that grows capital fastest in the long run. Answers how much to risk at all. Left open: very large swings.
- **Fractional Kelly:** use only part of that size, trading some growth for smaller drawdowns. Left open: the part is chosen by taste.
- **Kelly with an estimated edge:** shrink the size by how noisy the edge estimate is, since a backtest edge can be wrong. Left open: no direct limit on drawdown.
- **Drawdown-limited Kelly:** state a loss level and the chance you accept of reaching it, then find the largest size that satisfies both.
- **Side branch, optimal f:** search the past trade list for the best size. It leans on the single worst loss, and longer histories tend to hold a worse one.

## Directions to try

- Find the size that grows capital best over the whole trade list, instead of the win-rate formula. The formula assumes all wins are alike and all losses are alike.
- Add a few losses worse than any seen before solving, so the size does not assume the worst has happened.
- Lower the edge for the number of versions tried, or use trades from data not used to choose. After many tries the best version looks like it has an edge even when none does.
- When the edge is not clearly above noise, keep a small fixed size. Shrinking formulas lean on the same noisy figure.
- With several trades at once, shrink each by how much they move together in bad weeks, because they act almost as one trade.
- Reshuffle blocks of trades many times and take the largest size whose chance of falling below level `k` stays small. This answers what the user cares about directly.
- Treat the computed size as a ceiling when fills get worse as orders grow, since larger orders lower the edge.
