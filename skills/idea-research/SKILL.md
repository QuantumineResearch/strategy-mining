---
name: idea-research
description: How to find trading ideas, judge their sources and write one as a claim a test can prove wrong. Use it when a study needs ideas or a new direction, when the user brings a vague hunch, or when a paper, post or community strategy has to be judged before anyone tests it.
---
# Finding ideas and making them testable

## Where ideas come from

First read what the study has found and `mining/LESSONS.md`: why something failed often gives a better question than a fresh search. Then start from any of these, none preferred:

- the data at hand, or data worth collecting: measure something odd, then explain it
- papers and other published sources
- the user's own hunch

All pass the same checks below. An idea found by looking at data cannot be confirmed on that stretch, so before exploring, set aside part of In-sample unseen, check the idea there, and say in your answer which dates were which.

## Who pays

Write down who is on the other side, why they trade anyway, and why nobody has already taken all the profit. To spread ideas out, think of someone who:

- must trade (liquidation, expiry, index changes)
- pays to hold or shed a risk
- pays to trade at once
- reacts slowly or follows the crowd
- cannot connect two prices

A good reason predicts something more to measure. If liquidated traders are dumping, more liquidations should mean a stronger bounce. A reason with no such prediction is only a story: write "reason unknown". Such an idea may still be tested, but do not invent a reason after seeing its result.

## Making directions truly different

1. Write your own list first, with each idea's reason beside it.
2. Merge those sharing a reason: a new indicator or threshold on the same reason is the same idea. Where the reason is unknown, merge ideas that would trade at the same moments.
3. Only then open the family page that matches an idea, to find variants, what kills it and what you missed. A page read first pulls every idea toward it. If the user already names a family, open its page straight away.

| Page | Family |
|---|---|
| `references/momentum.md` | Trend and momentum: moves that carry on |
| `references/mean-reversion.md` | Mean reversion: moves that come back |

## Judging a source

Open and read a source before citing it; memory only tells you where to look. Ask:

- Which market and years? Profit from a rising market, or on shares, may not carry over to your instrument.
- After fees, slippage and funding?
- How many versions were tried before this one was shown?
- Has someone else found it, especially on data after publication?
- Does the author sell what the result advertises?

When you use it:

- Its figures are "claimed by the source" until you measure them.
- You may know how price moved in the study period, so an idea that comes too easily may rest on the outcome: mark it as your own reasoning.
- Use an unfamiliar formula only if you know its origin and what a simpler rule would miss.

## Making it testable

One sentence: the condition, when you could enter, how long you hold, what it is compared with, and what result would prove it wrong.

> Vague: "Extreme funding means a reversal."
> Testable: "When BTC funding, at the time it is charged, is in the top 10% of its previous 90 days, the 24 hours from the next 1h bar's open return less than an average 24 hours, by more than the 0.12% round trip cost."

Choose the simplest definition of each word before looking, because every redefinition measured is another try.

## Try to rule it out before returning it

An idea the user cannot trade wastes a study, so check the cheapest things first and drop it if one fails:

- **Data:** does it exist, over enough history?
- **Frequency:** with 6 cases ever, profit and luck look alike.
- **Size:** a usual 0.1% move cannot pay a 0.12% round trip. Very frequent signals bleed fees.
- **Execution:** does it need fills, speed or an order book that price bars cannot show?
- **A quick measurement:** on In-sample data, or with the most recent fifth of the history left untouched while no plan has set the dates, does the move after the condition differ from an average stretch of the same length, in the direction expected?

## What to return

One short card per idea:

- **Reason and who pays**, or "reason unknown", with what else it predicts
- **Testable sentence**
- **Data needed**
- **Source:** a run, a link you read, or your own reasoning
- **Rule it out:** what you checked, and the cheapest test that could still kill it
