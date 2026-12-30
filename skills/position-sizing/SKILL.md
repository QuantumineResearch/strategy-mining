---
name: position-sizing
description: How to size a strategy that already makes money at a fixed size, and check that the sizing helped. Use it when choosing size or leverage, how much or what percent to risk per trade, lowering drawdown, compounding, using Kelly, martingale, grid or averaging down, sizing by signal strength or model output, and comparing two ways of sizing, even if the request only says "make it less risky".
---
# Sizing positions

Choose the size from how this strategy makes and loses money, not from a list of methods. It should agree with what the signal, filter, entry and exit assume about price.

## Read the strategy

Answer from its rules and past trades before choosing a method.

- **What says a trade is wrong?** A stop price: size from the distance to it. No stop: size from how far price usually moves over the holding time.
- **Do stronger signals earn more for the same money risked?** Check on past trades. If so, size can follow strength; if not, use one size.
- **One entry or several?** With several, fix the risk of the whole idea first, counted as if every entry fills and then all are stopped.
- **Always in the market, or only sometimes?** Always in: size is adjusted while holding. Sometimes: size set at entry is usually enough.
- **Does a move against you mean wrong (trend) or a better price (reversion)?** In reversion the wildest moments may be the best trades, so check before shrinking there.
- **Many small wins and a rare large loss?** Size from that loss, because usual volatility (how much price swings) looks harmless until it comes. In the reverse case, plan for long losing streaks.
- **Does a model output the position?** Size is in it; set only the level and caps.

## Build the size in layers

Add one at a time and compare each with the version before.

1. **Base:** make trades risk about the same money.
2. **Strength:** only if the check above supports it.
3. **Level:** try a few and keep the largest whose bad case, over many redraws of the trades, stays within the loss the user can bear.
4. **Caps** for price jumps, liquidity and margin: take the smallest size. For liquidity, use the volume usual at that hour on past days, since the current bar's is not known yet.

Drop a refinement or strength rule that changes nothing. Keep a cap that never bound: it covers what the data did not contain.

Example: risk 100 USDT (1% of 10,000) buying BTC at 60,000, stop 58,800, fee 0.05% per side. A stopped coin loses 1,200 + 30 + 29.4 = 1,259.4, so buy 0.0794 BTC (about 4,764 USDT). If at most 300 USDT may be lost on a 10% jump against the position, value is capped at 3,000 USDT, or 0.05 BTC. Take the smaller: 0.05, losing about 63 USDT at the stop.

## Fit it to the other parts

- **Signal:** find what the score measures. If it forecasts return per unit of volatility, dividing the size by volatility once is right. If volatility is already in the position, as with a stop set in average bar ranges, scaling by it again shrinks wild markets twice, so do that only on purpose.
- **Filter:** if it removes only slightly worse trades, a smaller size can keep part of them.
- **Entry:** measure the stop distance from the expected fill price, not the signal price; with a fixed stop level, a late entry then gets a smaller size by itself. The strategy may say when to add; decide how much each time and in total.
- **Exit:** when the stop or holding time changes, work out the size again: a wider stop means fewer units, not more risk. When a stop has moved up, decide on purpose whether the freed risk may pay for another add. Measure volatility over the time the position is held.
- **Costs** follow the order's value, not the money risked, so a very close stop makes a large order whose fees can eat the edge.
- **Timing:** use only what is known when ordering: current equity, volatility to the last closed bar.

## When you meet this

- **It loses at a fixed size:** say so first; size cannot create an edge.
- **The user wants a smaller drawdown:** lower the level and show the profit it costs. Then fix the cause: a few huge losses (jump cap, stop), a wild period (volatility), a losing streak (check that losses follow losses before cutting after them), many positions at once (a total limit).
- **The sized version earns more:** it may just hold more; compare at equal risk.
- **It is worse than fixed size:** larger sizes are landing on worse trades; find which layer does it.
- **Two methods come out about equal:** keep the simpler.
- **A cap or rounding decides many orders:** you are testing the cap, not the rule; lower the level or change market.
- **Small capital:** test with the real amount, because minimum orders and quantity steps reject or distort orders.
- **Uncertain edge or few trades:** risk a small fixed amount, not Kelly (a size computed from the estimated edge).
- **The user asks for Kelly, martingale, grid or averaging down:** do it, with its total loss in money worked out first, and compare with a plain size.
- **The user asks about compounding:** compare versions at fixed capital, then run compounded to see how large orders get. State whether capital counts open profit, which can vanish.
- **Leverage:** choose the size first. The stop, with slippage, must come well before liquidation (the venue force-closing the position).

## Did the size help?

- Keep the same trades, change only size, and compare at the same level of ups and downs.
- Shuffle sizes among the trades many times: a useful rule beats most shuffles. If size depends on the account's results, reorder blocks of trades and rerun the rule instead.
- Remove the few largest sized results and see whether the gain remains.
- Compare drawdowns by the middle one over many redraws (the trades reshuffled in blocks), since one worst drawdown is a single event.
- Count every rule and level tried as a version.

## Settle and report

The rule and its values, usual and largest order, margin used, worst planned loss in money, and what would change it.

## Pages

Open the one that fits.

- `references/stop-risk.md`: the strategy has a stop, or needs a stand-in for one.
- `references/volatility.md`: size should follow how much the market moves.
- `references/kelly.md`: how much to risk, judged from the edge.
- `references/forecast.md`: size from a score, forecast or win probability.
- `references/learned.md`: a machine learning model outputs the position.
- `references/drawdown.md`: size changes with the account's gains and losses.
- `references/grids.md`: adding in steps, grid, DCA, martingale.
