---
name: experiment-design
description: How to build a strategy from parts that agree and test it so that you learn what caused each change. Use it when writing the first version of an idea, splitting a strategy into parts, turning a method or indicator into a signal, adding a filter or a second measure such as volume, choosing how to enter, add to or exit a trade, joining the parts, and comparing two versions, even if the request only says "improve this strategy".
---
# Building and testing a strategy

## Working in parts

When a whole strategy loses, you cannot tell why. Small parts, each tried alone before joining, show what works. Ways to divide:

- **By job:** signal, filter, entry, exit, position size. A good default for rule-based strategies.
- **By change in position:** open, add, hold, reduce, close, stay out, each with its trigger, amount and price. Suits positions that grow and shrink.
- **By component of the model:** inputs, target, model, how the forecast becomes a position, risk limits; for reinforcement learning, state, action, reward. Suits learned strategies.

Choose the way that makes a failing part easiest to find; they can be mixed. To judge one model component, put its simplest version in its place and keep the rest, such as a linear regression for the network.

A complicated part can be split further, a useless one dropped, and a very simple strategy left whole. Often the signal is the entry. When a strategy fails, finding the failing part first can save the idea.

Pages for particular parts:

- `references/signals.md`: signals and filters.
- `references/entries.md`: entry, adding and re-entry.
- `references/exits.md`: exits and stops.

## Start simple

- Writing what changes, what you expect and what would make you drop it, before each run, keeps the result from being read either way.
- A good baseline is the core logic at its simplest: one signal, exit after a fixed number of bars, fixed size, full costs.
- For machine learning, deep learning or reinforcement learning, a linear regression on the same inputs shows whether the complexity earns its place.
- Testing the signal alone, with time exits at a few holding times and no stop or target, shows whether price moves your way and for how long.

## Make the parts agree

- The position is the only output, so all parts should share one belief about price.
- Ask whether a move your way makes you more right (trend) or nearly finished (reversion), and let exit and adds follow. Ask too whether a move against you means wrong or a better price, and how long to wait if nothing happens.
- The same entries can win with one exit and lose with another, so two or three complete versions are worth trying before comparing part by part.
- Settling the exit early helps, since it sets the holding time.
- Linked parts are better decided together: entry, stop and size (stop distance sets quantity); stop and target; stop and re-entry.
- A measure used in filter, stop and size counts three times, so check that is intended.
- The signal may allow more entries, such as adding when it fires again, within a total risk fixed before the first entry.

## Change one thing, compare fairly

- One thing is one decision, which may need two linked rules, such as a stop and its re-entry.
- Match period and symbols: if a filter's warm-up starts later, cut the baseline to the same start.
- Match costs and fill assumptions.
- Match risk, since twice the position earns twice as much without being better. Compare gain per money risked; once a version adds to positions, scale both to the same typical drawdown instead: the middle one after shuffling the trades many times, since the single worst drawdown is one event.
- Watch time in the market: holding longer collects more market drift and pays more funding.
- If the reason says two parts only work together, run neither, each alone, and both.

## Is a filter worth it?

- See what the removed trades earned. Removing 70% to lift the average a little is usually not worth it.
- A useful filter clearly beats removing as many trades at random, repeated many times.
- If the opposite condition also improves results, the condition tells you nothing yet.
- Writing beforehand why the removed trades are bad guards against fitting to past losers.

## Turn parts off

- Turn parts off one at a time: one that barely changes the result only adds parameters.
- Drop it and rerun before testing the next, because two parts can stand in for each other.
- Try pairs too, since some parts work only together.

## Enough trades to compare?

- Four times the trades only halves the error of an average. With 100 trades varying by about 2%, the average can be off by about 0.2%, so a 0.1% gap says little.
- When versions share entries, comparing exits trade by trade shows the difference more clearly than two totals.
- Each version tried adds a chance of a lucky winner, so keep count in writing, one line for each version run.
