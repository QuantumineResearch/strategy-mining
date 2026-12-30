# Adding, merging and removing strategies

For deciding what belongs in the portfolio and whether signals share one position. These are ideas to try, not rules; decide from the situation.

## How it developed

- **Judging each strategy alone:** accept it when its Sharpe (return per unit of swing) is high enough. This admits copies of what is held and rejects weak but different ones.
- **Judging what it adds:** compare the portfolio with and without it at the same risk. Strategies still trade separately, sometimes against each other.
- **Combining before trading:** merge signals into one target position, so opposing orders cancel and costs fall. It is harder to tell which signal earned what.

## Directions to try

- Regress the new strategy's returns on the portfolio's. What is left after the shared part should be positive to make it worth adding.
- Trust a new backtest less than a record of live trading, and lower its expected result before comparing.
- Look at its result in the portfolio's worst stretches, to see whether it helps when help is needed.
- Same instruments and similar holding times: try merging the signals. Very different holding times: keep separate books, since one shared band would swallow the fast one or churn the slow one.
- Compare slow and fast strategies on returns over a period long enough for both to have acted.
- For a rare strategy, test keeping money waiting against lending it to the others. Waiting money earns little; lent money may be missing when the signal comes.
- Write down beforehand what would remove a strategy, judged on what it adds rather than its own profit.
- Phase a strategy in or out in steps, so one noisy review does not flip it.
- Keep the record of dropped strategies. A history built only from survivors looks better than it was.
