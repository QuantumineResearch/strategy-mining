# Are the positions really different?

For judging whether instruments, positions or strategies will lose together. These are ideas to try, not rules; decide from the situation.

## How it developed

- **One correlation number** (how closely returns move together) over the whole history. It does not say why they move together.
- **Market beta** (how much something moves when the market moves) splits the market-driven part from the own part, showing when many trades are really one. It still describes ordinary days.
- **Measuring bad periods apart** looks at the time when difference matters most. Picking only crash days distorts the number by the picking itself.
- **Comparing with a normal level** puts the bad-day figure beside the same figure from simulated data with the same overall correlation. Only the excess is an extra link in bad times.

## Directions to try

- Count shared bad days: of the worst days of one part, how many were also among the worst of the other. Report the count of days, since it is often small.
- For strategies that trade rarely, report how often both hold a position and their correlation on those days. Empty days make even copies look unrelated.
- Cut every price series at the same clock time, or use returns over several days. Different closing hours hide co-movement, notably between markets that trade around the clock and those that do not.
- Turn correlations into a count of independent bets, to see whether another similar instrument adds any.
- Add up the risk as if every position went against you together, longs and shorts alike, and cap that total. It needs no estimate.
- Compare the book's beta from today's positions with beta fitted on its past returns. A gap means exposure changes faster than history shows.
- For a thinly traded instrument, fit beta on the market's current and earlier returns, since late prices hide the link.
