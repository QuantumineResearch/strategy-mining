---
name: hypothesis-testing
description: How to judge whether an effect seen in market data is real or luck. Use it before believing a difference, correlation, pattern or best-of-many figure from a study, when samples are small or cases overlap, when several versions are opened on Out-of-sample together, and when deciding whether evidence is enough to go on.
---
# Real or luck

A figure from market data is usually less certain than a textbook formula says: cases repeat each other and many things were tried. Write down what would count as a pass before looking.

## How many cases there really are

- Overlapping stretches share data. Compute the next 10 days' return every day and 300 figures are worth only about 30 independent cases.
- Events close together are one episode. 20 coins signalling in the same hour is usually one move of the whole market.
- Violent moves cluster, so even stretches that do not overlap are not fully independent.

Count episodes, and compute the error by episode, in one of two ways:

- **Resample:** draw many new sets at random from whole blocks of data, such as weeks, and see how much the result varies.
- **Shift:** move the whole signal series in time against the prices, many times, and see how often the misplaced signal does as well.

Both keep the clusters; shuffling single rows destroys them.

Give a range, not one number: 18 wins out of 30 independent cases is 60%, but the 95% confidence interval (the usual range of uncertainty) runs from about 42% to 75%.

## How many tries

Count every threshold, holding time, instrument, filter and definition examined, including dropped ones and others' runs. Try 20 unrelated, useless versions and the chance that at least one passes a 5% test (a level luck reaches 1 time in 20) is about two in three.

A known number of tries can be discounted for. Both of these help read a number; neither is a pass condition.

- [Deflated Sharpe](https://doi.org/10.3905/jpm.2014.40.5.094) (Bailey and López de Prado) works out the Sharpe that luck alone would give the best of that many tries, from their number and how widely their results differ. It then gives the probability that yours is truly above it, allowing for sample length and lopsided returns. Its count is of independent tries, so similar versions count for fewer.
- [Harvey, Liu and Zhu](https://doi.org/10.1093/rfs/hhv059) argue that, after hundreds of published stock-return factors, a new one should need a t-statistic (how many times larger the average is than its error) above 3, not the usual 2.

## Several versions on Out-of-sample

Opening several at once gives luck several chances. Say a useless version still meets the pass condition 30% of the time:

| Useless versions opened | Chance at least one passes |
|---|---|
| 1 | 30% |
| 5 close variants (correlation 0.8) | about 50% |
| 5 unrelated | 83% |

(Simulated with normally distributed scores; 30% is an assumption, not a market figure.)

- One pass out of five is much weaker than one out of one.
- Close variants count as fewer tries, so several passing together is not several confirmations.

## Other explanations

Name at least two other explanations, and test each:

- The profit comes from the whole market rising, or jumping around.
- One year, one instrument or a few days carry everything.
- The opposite condition also makes money. If buying after a fall pays and buying after a rise pays too, the condition adds nothing.
- What the reason additionally predicts does not happen: you say the bounce comes from forced selling, yet heavier selling does not bounce harder.

With a small effect, better and worse years are normal. Worry when the sign flips between years, or all the profit sits in one stretch.

## Verdicts

| Verdict | When |
|---|---|
| Supported | Beats what luck produces with tries counted, survives the other explanations, large enough to pay costs |
| Not supported | The sample was large enough to show a useful effect, and it did not |
| Inconclusive | The range includes both "nothing" and "worth trading" |

"Inconclusive" is common. What usually settles it is more history, more instruments chosen in advance, or a narrower claim. A sample too small to show an effect is not evidence of none, so work out how large an effect would have to be for this sample to detect it.
