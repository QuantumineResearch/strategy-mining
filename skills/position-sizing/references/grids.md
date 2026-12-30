# Adding in steps: grid, DCA, martingale

Build the position through several orders, often as price moves against you. Fits when there is a reason to expect price to come back. These are ideas to try, not rules; decide from the situation.

## Forms

- **Martingale:** double the order after each loss. Wins often, creates no edge, and a long losing streak takes everything.
- **Grid:** resting orders at even price steps, selling what was bought as price swings. Profits come from price moving back and forth; a one-way move leaves a growing position.
- **DCA (buying in instalments):** add at set prices or times to lower the average price. It pays only if price recovers.
- **Bounded ladder:** levels, size of each step, total risk and a give-up price are fixed before the first order, so the largest planned loss is known on entry.

## Directions to try

- Test the first entry alone at a fixed size, then each later step on its own. If later steps do not earn more per unit, the ladder is only hiding risk.
- Work back from the loss at the give-up price, with every step filled, to the size of each step, so the total stays within what is allowed.
- Compare equal, rising and falling step sizes at the same maximum loss. Matching the first order instead gives the rising one more risk.
- Space steps by ATR (average bar range), so a wild market does not fill the whole ladder on ordinary noise.
- Stop adding when the reason fails, such as a trend break or a volume surge, not only at the give-up price.
- Count a whole cycle as one trade, with open inventory marked at the market and funding included. Counting only closed cycles flatters the win rate and equity curve.
- If the data holds no failed cycle, insert one from the worst stretch in the market's history, since the main risk is otherwise untested.
- Allow for a price that jumps past the give-up level, and keep leverage low enough that liquidation stays beyond it.
