# Getting in, adding and getting back in

These are ideas to try, not rules. Which ones to use, change or skip is your decision, based on the strategy and the situation in front of you.

The plain entry is a market order at the next bar's open; a cleverer one must beat it. A rule that waits must also beat a plain delay of the same average length. Rules are for longs, shorts mirror them; `N`, `M` and `k` are values to choose.

## When to get in

- Let a fast signal time a slow one: on a daily long, wait for the hourly trend to turn up, but enter anyway after `M` bars. You avoid buying into a short dip, and the deadline stops the wait from quietly dropping trades.
- When buying a fall, wait until price is `k` times ATR (the average bar range) above its lowest close since the signal. The trigger follows price down, so you do not buy halfway.
- After forced selling, wait for volume to return to normal for that hour, not for the first green bar. While volume is heavy the sellers are still at work, and a green bar may be only a pause.
- Run copies of the rule on bars that start at different times, each with a share of the size. Where a bar closes is arbitrary, so one lucky close should not decide the trade.
- Use a linear regression to decide, bar by bar, whether to wait. On the waiting bars of past signals, predict the next bar's return from what changes meanwhile, such as distance from the trigger level or a fast trend; wait while the forecast is negative, enter once it is not, or at bar `M`. With a fixed exit bar, that return is all that waiting changes.

## At what price

- Enter half at the break and the rest when price comes back to the level on falling volume. The first half keeps you in moves that never look back, and falling volume suggests a pause, not new sellers.
- Rest a buy just above an obvious level, such as a round number, not on it: many orders wait at that exact price, so it may turn before reaching yours.
- Do not buy right next to the price where you would give up, however cheap it looks: an ordinary wiggle there ends the trade before the idea is tested.
- When a resting order expires, check the signal again and buy at market if it still holds: orders that never fill are often the signals that ran at once. Count a missed signal as zero, or the rule looks too good.
- Set the distance of a resting order by its chance of filling: on past bars, count how often price dips by different multiples of ATR within the waiting time, and pick from those. A fixed distance is too near in a wild market and out of reach in a calm one.
- Before buying a dip, subtract the part the wider market explains, given how much the instrument usually moves with it. If your reason is about this instrument, buy when the rest is not negative: a fall everyone shares says nothing against it.
- Rest or buy now, signal by signal: on past signals, take the result of "rest `M` bars, then buy at market" minus "buy now" and regress it on spread, signal strength and the last bar's size. Rest when the forecast is positive: waiting pays in some conditions and misses the move in others.

## How much at first

- If you enter far above the price that would prove you wrong, as after a huge signal bar, risk less money, not just fewer units. Much of the move is behind you, so the same risk has less left to gain.
- After a quiet spell, size from the larger of a short and a long average of bar range. The last calm bars alone give a size that is too big just as bars start to grow.
- If you buy in parts, check how often past signals reached full size. When they seldom do, the risk kept for later parts sits idle, so make the first part larger.
- Start small only if the first bars teach you something. Over past signals, without a stop, regress the return from bar `M` to the exit on the return up to bar `M`. If early gains lead to more, start small and complete at bar `M` when price is up; if not, waiting tells you nothing, so take full size at once.
- Let conditions at entry set the first size. Regress past results per unit of risk on what was known then, such as distance past the level and spread, and start smaller where the forecast is low. Fitted forecasts are usually too extreme, so check on later trades what share of the predicted difference came true and shrink them to match.

## Adding

- One option is to let the signal decide: add when it switches off and fires again, or is clearly stronger than at the last unit. A signal that merely stays on is old news.
- Another is to add when a different measure agrees, such as rising open interest (contracts still open) or a related market breaking out: a second reason, not the first counted again.
- Keep later units no larger than the first. They pull the average price up, so with large ones an ordinary pullback turns the whole position into a loss.
- Raise the shared stop first, then size the add so that all units stopped there lose no more than the limit for the idea. Open profit is no protection: it can vanish before the stop is reached.
- When buying a stretched fall in steps, fix levels, sizes and one give-up price before the first order. A stop measured from the average price slides down with every buy, and the planned loss grows.
- Check that a stronger signal is not just a higher price, since most signals are built from price. Over past signals, regress the change in strength since entry on the price move since entry, and add only when strength has grown clearly more than that line says.

## Getting back in

- Let the reason you left decide. After a target, wait for the signal to reset, because the move you bet on has happened; after a time exit, wait for a new event, because this one had its time.
- After a losing stop, go back in when price retakes the first entry price, not at the stop price. Winning back the whole loss cancels most of the evidence against the signal; if all signals are equally good, the wait only costs.
- After a trailing stop in a trend, go back in on a new high beyond the old one, which suggests the pullback was a pause. A few large moves bring most of a trend strategy's profit, so a late return beats missing one.
- Give all attempts on one signal a single loss limit, and average first, second and later attempts separately. Bad signals are stopped more often than good ones, so each stop makes a bad one more likely; allow only attempts that pay on their own.
