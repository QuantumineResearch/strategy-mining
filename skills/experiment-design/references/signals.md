# Signals and filters

These are ideas to try, not rules. Which ones to use, change or skip is your decision, based on the strategy and the situation in front of you.

A score's sign gives the side, its size the strength; rules are for longs, and shorts mirror them. `N`, `M` and `k` are values to choose, and every average, limit and weight is fitted on past data only.

## Measuring the move

- Cap each bar's return at `k` times its usual size before adding up `N` bars, so one freak bar does not decide the score.
- Build a channel from closes to ignore spikes, because a high can be one brief trade. Use highs and lows when the idea needs stops to be hit, because stops rest beyond them.
- Feed an average the bar's volume-weighted price, because the close is one trade at an arbitrary moment. Judge results at prices you could trade: averaged prices seem to trend even when the market does not.
- Run the channel or average on a total of only the moves the reason is about: overnight, session, or what is left after removing the market's move. Different traders cause each part, and in the full price they can cancel out.
- Run the channel on a running total of net buying (market buys minus market sells) or on open interest (contracts still open), because positions may build while price is still in its range. Open interest has no side, so take the side from price.
- Measure how far price went next to its usual swings, and what share of bars went that way. Far with most bars is steady pushing, which suits following; far with few is a jump, perhaps a shock to fade.
- Track level and slope together: each bar, guess the price as last level plus slope, then correct both by a small part of the miss. Follow the slope, or fade an unusually large miss. A plain average lags, so it calls a steady trend stretched all the way up.

## When the signal fires

- Intraday, divide each move by the usual move at that hour on past days. Otherwise most "unusual" bars are just the open and the close.
- Trade the break of a high only if it has stood for at least `M` bars: stops and waiting orders need time to gather there.
- When a break closes back inside within `M` bars, trade the other way: the breakout buyers are losing, and many will sell.
- Fire on a strong score and stay on until it falls below a weaker level. With one level, a score hovering there keeps switching on and off, and every switch costs fees.
- Instead of a fixed lookback, fire when price is `k` usual bar moves above its lowest close since the last signal, then start again from there. Slow and fast climbs both count, and small wobbles at a level do not fire it again.

## Adding a second view

Call the method's own measure A and the new one B, such as volume, open interest or funding (the fee between longs and shorts). What B tells you decides where it goes.

- **Which past bars to believe: inside the formula.** For a trend, weight each bar's return by its volume relative to normal, because a rise few took part in should count less; for a reversion, weight the other way, because a move on thin volume is easier to undo. What volume means differs between markets, so try both ways, and cap the weight, or one volume spike decides the score.
- **A side of its own: a second score.** If B, such as funding or net buying, is worth trading even while A is silent, add the two, so a strong one can make up for a weak one. First regress B on A and keep what is left: funding often rises after rallies, so raw funding partly repeats the trend.
- **How far to trust A now: the size.** If A pays steadily more as B rises, let B scale the position, because an on/off rule treats two nearly equal cases as opposites.
- **Whether the trade makes sense at all: a filter.** Block the trade if you would refuse even a very strong A when B is bad. In doubt, shrink it instead: if B proves useless, you still have most of the good trades.
- **Not sure: look at the past.** Group A's signals by low, middle and high B and compare the returns that followed, divided by the volatility known before them. A steady rise means size, about zero at one end a filter, a reversed sign the opposite trade. If B pays without A, it is a second score.
- Open interest fits inside the formula too: add up the returns of bars where it rose apart from those where it fell, and let a regression on the next return weight the two sums. New positions can keep pushing, while closing ends once they are gone.

## Filters

- Start from how the method loses. Reversion loses when the move was real news, so skip a stretch built on new positions (rising open interest). A breakout loses when nobody follows, so skip one whose volume dries up on the next bar.
- Build the filter from something the signal does not contain, such as other data or the whole market. The same prices over the same window can say little new about which signals are bad.
- Decide whether a market condition only blocks new trades or also closes open ones. Code that tests it on every bar does both, and enters late when it clears in mid-move. A fact about the signal bar, such as its volume, needs one check, because it stays true.
- Let a linear regression judge the rule's trades. Each past trade is a row: inputs known at the signal, and as target the result after costs divided by the money risked. Take a new trade only when the forecast is above zero.
- Let it predict that result rather than win or lose, because likely winners can be small ones. Multiply any input that has a side by the trade's side, so buying behind a long and selling behind a short read the same. With few trades or one input, use a plain cut-off, which has less to fit.

## From signal strength to position

- First group past signals by strength and see whether stronger ones earned more for the same volatility. If not, use one size, because scaling would add swings and no profit.
- Replace one threshold with several and hold the average of their positions, so no single value decides everything.
- Let the position grow with the score up to `k`, then shrink it beyond: an extreme trend is often late, an extreme stretch often real news. Do it only if the strongest past signals earned less, or it cuts the best trades.
- For reversion, regress the gap's next change on the gap to get its half-life (bars to close half of it), and trade if the part that should close within your holding time beats the cost: a small, fast gap can pay more than a wide, slow one. Random prices of the same length show a half-life too, so trust only a much shorter one.

## Combining signals and using models

- Divide each score by its usual size and start from the plain average. Weights fitted on little data mostly fit noise, so a model has to beat this.
- Average look-alike views first, then average the groups. Otherwise many versions of one trend measure outvote the only view that adds something.
- Let a model predict the return divided by the volatility known beforehand. With raw returns, a few wild weeks decide the weights.
- Regress the next return on the last bar, the few bars before it, and older blocks, each its own input. The weights show at which age moves reverse and at which they go on; one return over the whole window mixes both.
- Regress the target on the plain average of the views, fit a ridge regression (which keeps weights small) of the views on what is left, and add the two. With little data you fall back to the average, not to noise.

## Checking the signal

- Look at `N` places where it fired, picked at random. A formula often also fires on something you did not mean, such as a gap or missing data.
- Shuffle one ingredient and keep the rest. If A divided by B works as well with A shuffled, B does all the work.
- Flip random bars up or down, rebuild the price and rerun many times. Direction is gone but the size of moves stays, so whatever still earns before costs is a bug or a bias.
