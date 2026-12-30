# Splitting the capital

For choosing how much each instrument or strategy gets when equal shares may not do. These are ideas to try, not rules; decide from the situation.

## How it developed

- **Mean-variance** picks weights from expected return, volatility (size of swings) and correlation, turning diversification into a calculation. It piles into whichever input is overestimated.
- **Black-Litterman** starts from a neutral portfolio and tilts only where there is a view, so no view means no tilt. It still needs a confidence for each view.
- **Risk parity** drops expected return, the hardest thing to estimate, and gives each part the same share of risk. It still leans on estimated correlations.
- **Shrinkage** pulls measured correlations towards their average, so extremes from short data do not decide the weights. The optimiser can still be fragile.
- **Equal weight as the bar** changes the question to whether a method beats plain equal shares on new data.
- **HRP** (hierarchical risk parity) groups similar parts and splits from the top down, avoiding the fragile step when parts are many and data short.
- **Models that output weights** merge forecasting and splitting, learning from the result of the whole portfolio. It is harder to see why a weight was chosen.

## Directions to try

- Climb in steps: equal, then inverse volatility (calmer parts get more), then equal risk contribution. Move up only when it beats the step below after costs.
- For any split, work out how much of the total risk each part supplies. A part holding most of it is something the user needs to know.
- Split between groups of alike parts first, then within each, so a near-copy only dilutes its own group.
- When scaling total size up, treat negative correlations as zero. An offset seen in the past can vanish.
- To use expected returns, tilt a little from the baseline and cap each weight, so one wrong forecast cannot take over.
- When the optimiser shorts a profitable strategy only because it resembles another, set that weight to zero.
- Scale the finished mix to the intended risk, since a mix usually swings less than its parts.
- Change one input slightly or drop some data and rerun. Weights that jump are fitting noise.
- With small capital, round to tradable order sizes and check how far the held book is from the planned one.
