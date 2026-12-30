# Sample conditions

These are samples, not rules. The user decides which conditions apply and at what level. Each one chosen goes in the plan with how it is measured.

## Before submitting, on In-sample

- **Main measure above `N`:** asks for a result worth having. Guards against submitting whatever happens to be the best of a weak lot.
- **At least `M` trades:** asks for enough cases to judge. Guards against a few lucky trades.
- **The plan's constraints kept (drawdown, leverage):** asks that the version stays within what the user can bear. Guards against profit bought with risk they would not take.
- **Profit in most years:** asks that the gain is spread out. Guards against one stretch carrying it all.
- **Code free of look-ahead (using information not yet known at that moment):** not a choice, since figures from code that reads the future mean nothing.
- **Profit survives realistic costs, delay and fills:** asks for what live trading would face. Guards against an edge that exists only on paper.

Stricter ones, if wanted:

- **Most validation markets gain:** asks whether the reason works elsewhere. Guards against rules fitted to one market.
- **Neighbouring parameters hold:** asks that one step either way still gains. Guards against a lucky setting.

## After a parameter search

- **PBO at most `k`:** PBO is how often the chosen settings rank in the worse half on data not used to choose them. Guards against a choice that was only luck.
- **Stable ratio at least `k`:** how close neighbouring settings come to the best. Guards against a lone peak. Tools differ, so state in the plan which neighbours and which score it uses.
- **The first conditions still met:** the search gives a new version. Guards against gaining in one figure and losing another.
- **The rule for choosing a set written before the search:** guards against picking by eye whichever set looks good.

## On Out-of-sample

- **Profit after costs:** the mildest.
  - Lets through: about half of useless versions, and at least one gets through more easily when several are opened together.
  - Turns away: versions that lost.
- **At least a share `k` of the In-sample profit per trade:**
  - Lets through: versions that kept a good part of their edge.
  - Turns away: faded edges, and some sound versions in a poor stretch.
- **Main measure above `N`:**
  - Lets through: results that are good in their own right.
  - Turns away: profit that came with large swings. Over a short stretch it moves a lot by luck.
- **Result inside the range predicted before opening:**
  - Lets through: a version behaving as it did before, even if that is a small loss when the range includes one.
  - Turns away: a market or code that now behaves differently. A result above the range needs checking too.

## How often luck passes

- This needs trades, so work it out once a version is submitted, and give the figure before Out-of-sample is opened.
- Take the In-sample trades and shift them so that on average they earn nothing.
- Redraw as many trades as Out-of-sample should hold, many times; redraw blocks of time if losses cluster.
- Count how often the condition is met. That is how often a useless version would pass.
- With several versions, count how often at least one of them passes.

## Measuring so two people get the same answer

- **Main measure:** say whether returns are counted per day or per trade, whether flat days count, and how many days make a year.
- **Open positions at the end:** say whether they are closed at the last price or left out.
- **A model that learns from data:** take figures only from stretches it was not trained on.

## The trade-off

- Stricter conditions pass fewer lucky versions and also turn away more sound ones.
- Fewer trades or a shorter held-back stretch make every condition weaker.
