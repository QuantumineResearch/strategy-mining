# Ranked books and hedges

For holding the strongest instruments long and the weakest short, or removing market movement with a hedge. These are ideas to try, not rules; decide from the situation.

## How it developed

- **Long the top group, short the bottom** needs only an order, not a return forecast for each. Equal money on both sides can still lean with the market.
- **Beta and group neutral** sizes the sides by sensitivity to the market (beta) and balances sectors or groups, so profit comes from selection. It can still trade a lot.
- **Separate entry and exit cut-offs** enter from the top group and hold until the name leaves a wider one, avoiding flips around a single line.
- **Ranking models** learn the order itself, since the order is what the book uses.

## Directions to try

- Try in steps: equal weight in the end groups, then weight by rank, then also divide by volatility (size of swings). Each step shows whether the addition earns its place.
- Rank inside each group and then combine, so the book is not a bet on one whole group.
- Check the finished book's beta to the market, since equal money on both sides does not set it to zero.
- Pull each estimated beta towards the group average before hedging, since a noisy beta adds its own risk.
- Trade the hedge only when exposure passes `k`, and count its fees and funding over the whole hold. Chasing small drifts costs more than it removes.
- Test losing the winning leg: a venue can force-close profitable positions to cover another trader's loss (auto-deleveraging), leaving only the losing side. Low leverage on the hedge makes this less likely.
- When shorting is costly or unavailable, try holding less of the weak names and see how much of the edge remains.
