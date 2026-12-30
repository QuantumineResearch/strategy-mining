# Exits and stops

These are ideas to try, not rules. Which ones to use, change or skip is your decision, based on the strategy and the situation in front of you.

The plain exit is to close after a fixed number of bars, and any cleverer exit must beat it. Rules are for longs, shorts mirror them; `N`, `M` and `k` are values to choose.

## The reason is gone

- Leave when the condition that carries the reason fails, such as a close back inside the range after a breakout. Conditions that only picked a good moment flicker, and leaving on them pays fees to drop a sound trade.
- If you bought into forced selling (liquidations, margin calls), leave when it is back to its usual volume, in profit or not: the pressure you were paid to absorb is over. If it was not unusual at entry, this fires at once.
- Ask more to enter than to stay: enter when the forecast for the whole trade is well above the round-trip cost, leave only when the forecast for the rest turns negative. The exit fee is due whenever you leave, but going out and back in costs a full round trip.
- Work out backwards what holding is still worth. Take past trades kept open to the last allowed bar and step back from there: at each bar, regress what the trade still earned, under the exits already set for later bars, on its open profit and the signal, and leave where the fit is negative. Forecasting to a fixed end leaves too early: it forgets you can still get out later.
- With many past trades, a classifier (leave or stay) or reinforcement learning can take the regression's place and catch combinations it misses. Keep all bars of a trade in training or all in testing: they share an outcome.

## Leaving on time

- In a trend, leave after `M` bars without a new high, not `M` bars after entry: each new high shows the trend is alive, and a fixed clock would cut it.
- In reversion (betting on a return to the average), regress the next change in the gap to the average on the gap's size. This gives the share that usually closes per bar; leave once most of it should be gone. A trade still open then is not behaving like those you studied. Fit on a long history: short ones make gaps look quicker to close.
- When money is short, choose the holding time that earns most per bar after costs, counting the usual wait for the next signal. Aiming for the most per trade keeps money in tired trades that a fresh one could use.
- Keep a running chance that the trade works. After each bar, ask which fits its return better, a working trade rising at a pace you assume or a dud that only wanders, and shift the chance that way (Bayes' rule). Leave below `k`: a flat trade loses chance every bar, which a price stop never notices.

## Stops

- Use two: one just beyond the level that proves the idea wrong, checked on the close so a spike does not end the trade, and a much wider one live inside the bar for disasters.
- In reversion, put the stop beyond where past gaps turned back, keep the position small and let the clock end ordinary failures. While the average holds, a wider gap pulls harder, so a tight stop sells at the best time to hold.
- Set the width from the holding time: over many recent stretches that long, starting anywhere, measure how far price fell below its start, and go beyond all but a small share of those falls. Anything tighter ends trades on ordinary wandering. Freeze it at entry; if it widens with volatility, cut the size too.
- If the idea is about one instrument, measure the stop on its own move: the return since entry minus what its usual link to the market (beta) explains. A market-wide fall says nothing about the idea, and without that noise a tighter stop catches failures sooner. You still lose in the fall, so keep a disaster stop on price.

## Trailing stops

- Trail `k` average bar ranges below the highest price since entry: a fixed percentage is too tight in a wild market and too loose in a calm one. Width decides how long you stay, so set `k` by the longest pause you want to sit through.
- Trail below the lowest low of the last `M` bars instead of moving the stop to break-even. A break of that low shows the rise has changed; your entry price means nothing to the market and may sit inside a normal pullback. In a fast rise this lags far behind.
- Let the width follow the signal, wide while it favours the trade and narrow once it fades: a fixed width gives a dying trend as much room as a healthy one. The signal must know more than recent price, or it tightens on every pullback.

## Taking profit

- A target suits reversion more than trends: trends live on a few large wins, and a near target cuts exactly those. If the target is an average, freeze it at entry, or it can come down to price and fire at a loss.
- Rest the target as a limit order a little before a recent peak or round number: many sell orders wait there, and a resting order catches brief spikes.
- With no average to aim at, aim to recover a share `k` of the push before entry, judged by what past pushes gave back. Part of a push is pressure that fades, part is news that stays.
- Start with a far target and lower it in steps to the frozen average by the last bar: the chance of a better price shrinks with the time left.
- Choose target and stop as a pair on simulated paths: fit how fast the gap closes and how noisy it is, generate many paths, compare pairs. On few real trades the best pair is mostly luck. Let some paths drift away for good, or the model will say no stop is needed.

## Reducing the position

- Treat a partial exit as two smaller trades and test each exit at full size first. The mix earns their average, never more than the better one; it buys smoother results and cover when you cannot tell which is better.
- When volatility rises but the reason stands, cut the size to keep the money at risk the same. Skip small changes: they cost fees and barely alter the risk. In breakouts this also trims winners as they take off, so test both ways.
- Cut the size before a known jump, such as a market close or scheduled news, if the reason survives it. Price can jump past a stop, so only a smaller position limits that loss.
- When money is short, move it from gaps that have mostly closed to fresh, wider ones: the pull weakens as a gap closes, the noise does not. With money to spare, hold to the target, as trimming gives up gain and adds fees.

## Comparing exits

- Judge a stop or target by what followed it: run the entries with a time exit only and, for each distance, average what trades earned from first touch to the end. Leaving there helps only if that average is negative.
- Losers falling deeper than winners is no guide to where a stop belongs: they do so by definition, even on random prices.
- Give each trade the holding time of another, many times over. An exit that does not beat most shuffles has only chosen how long to be in the market, and a clock would do. This judges average gain, not protection.
