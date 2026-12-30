---
name: portfolio-construction
description: How to run several instruments or strategies on one pool of capital and fit them to their signals, entries, exits and sizes. Use it whenever one account holds more than one bet, such as splitting money between bots, deciding whether to add or drop a strategy, handling too many signals at once, setting total or group limits, building a ranked long/short book, hedging, rebalancing, or positions that share margin, even if the user never says "portfolio".
---
# Running several bets on one account

More positions lower risk only if they do not lose at the same time, and separate backtests cannot show that. Below, a "part" is one instrument or strategy in the portfolio.

## See what kind of portfolio it is

The first problem differs:

- **One signal on many instruments:** it tends to fire when the whole market moves, so many trades can be one trade. Count how often signals fire on the same bar.
- **Several strategies on one instrument:** positions cancel or stack. Look at the net position.
- **Several strategies on several instruments:** look first at whether they lose at the same time.
- **A ranked book** (long the top, short the bottom): check what it is still exposed to, such as the market or one sector.

## Work in this order

Stop when the next step brings no clear gain.

1. Check each part makes money after costs at its own size, or has a stated job such as a hedge. Mixing does not repair a losing part.
2. Run them together on one account with equal risk each (each sized to swing, or to lose at its stop, about the same). This is the baseline. Adding separate backtests assumes there is always money for every signal.
3. Find what it really is: how many different bets, which part carries most of the risk, when they lose together.
4. Fix the largest problem, one change at a time, so you know what helped.
5. Set limits on total open risk, on one direction, on one group that moves alike and on one part. Then look at what they skipped.
6. Choose when to rebalance (bring parts back to their planned share).
7. Work out margin and loss with every position open and losing. With shared margin, one loss eats the cushion of the others.

## Fit it to the strategies

- **Signal:** before picking the strongest instrument, put scores on one scale, such as each divided by its own usual size, or the wildest one always wins.
- **Filter:** one about the whole market, meaning the same for every part, belongs once at portfolio level. Copies can drift apart.
- **Entry:** rank only signals known at that moment; one arriving an hour later could not have competed. Decide whether an add to an open trade or a new trade gets the room.
- **Exit:** stops of similar positions tend to hit together, so plan the total loss as if they do. An exit frees room; decide whether a skipped signal may still enter late.
- **Size:** keep each strategy's own size rule and multiply it by a weight. If positions are already sized by volatility (how much price swings), equal weights already are volatility weights; dividing by the instrument's volatility again counts it twice.
- **Holding time:** fast and slow strategies need separate rebalancing rules, or one rule churns the slow or starves the fast.

Say five positions each risk 1% and swing alike. Together they swing like one position risking about 2.2% if unrelated, 4.6% at a correlation (how closely they move together, at most 1) of 0.8, and 5% at 1.

## When you meet this

- **They lose on the same days:** treat them as one group with one risk limit. Another of the same kind adds little; one with a different reason to earn may help.
- **One part carries most of the risk:** cut it to an equal share, or tell the user the portfolio is really that part.
- **Each part is fine but total drawdown is too deep:** see what was open at the bottom, limit that group or the total, then lower the overall size.
- **More signals than room:** fix the rule for choosing beforehand: first to arrive, strongest for its risk, or least like what is held. Then compare accepted with skipped signals. If skipped ones are as good, the choice adds nothing. Shuffle the order of same-time signals to see whether luck decides.
- **User asks whether to add a strategy:** compare with and without at the same total risk, and check what it earns beyond what it shares with the rest.
- **User asks how to split money between running bots:** rebuild their combined history on the same dates, start from equal risk, and move away only for a problem you found. Past profit is a poor weight, since it rewards luck.
- **Clever weights barely beat equal ones:** keep equal; less can go wrong.
- **A part trades rarely:** judge its risk while it is in a trade. Empty days make it look calm and earn it far too much capital.
- **Opposite orders on one instrument:** net them before sending, keep each strategy's records, and check whether the venue holds both sides or merges them.
- **Rebalancing costs eat the gain:** act only when weights are far enough off.
- **Small capital:** use fewer parts, since minimum order sizes distort small weights.
- **One part has a much shorter history:** compare on shared dates only.
- **A hedge is used:** include its fees and funding, and test the book with the winning side closed by the venue.

## Did it help?

- Compare with equal weights on the same dates, at the same total risk, after costs.
- Estimate weights on the past and apply them to the next stretch, staying inside the data you may choose on.
- Compare with many random weightings too: that shows how much comes from the parts and how much from the weighting.
- Weights, members and limits chosen from results are versions tried. Count them.

## Settle and report

Members and why each is there, weights and how they are found, limits, who gets in when full, rebalancing rule, margin needed on a bad day, and the worst planned loss in money.

## Pages

Open one when its situation comes up.

- `references/dependence.md`: before trusting that positions or strategies are different.
- `references/weights.md`: when equal shares look wrong and capital needs splitting another way.
- `references/long-short.md`: when ranking instruments long and short, or hedging out the market.
- `references/rebalancing.md`: when deciding when and how far to trade back to target.
- `references/combining.md`: when adding, merging or removing a strategy.
