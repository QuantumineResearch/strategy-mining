# Trend and momentum

Momentum means that what has been rising often keeps rising for a while, and what has been falling keeps falling. A momentum trade buys strength or sells weakness, betting the move is not finished. It does not try to catch the top or the bottom: it gets in after the move starts and out after it turns.

## Why it can pay

| Reason | What would support it in the data |
|---|---|
| News spreads slowly: not everyone sees it, believes it or acts at once | After a clear surprise, price keeps drifting the same way |
| Traders join late, once the move is obvious | Volume and new positions build as the move goes on |
| Large orders are filled in pieces over hours or days | Steady one-sided buying or selling, with shallow pullbacks |
| Stops and liquidations (positions closed by force) push price further | Moves speed up when price breaks levels where many would have to exit |
| Holders sell winners early and cling to losers, so price adjusts slowly | A move continues after breaking past where many holders bought |

## Why it loses

- **Going nowhere.** Price swings in a range, and each entry is reversed soon after.
- **Sudden turn after a long move.** Positions are built up and most confident just when it snaps back.
- **Late entry.** Most of the move is done; what is left does not pay for the risk.
- **Trading too often.** Short signals flip a lot, and fees, spread and slippage eat the edge.
- **Few big wins.** Many small losses are normal. Miss or cut short the rare large move and the total can turn negative.
- **Crowded trade.** When everyone holds the same side, the exit is narrow and reversals are violent.

**Signs it has stopped working:** recent results are weak across several markets or settings, not one unlucky run; there is little profit even before costs; breakouts fail more often than they used to; big moves still happen but the strategy no longer earns from them.

## How it developed

Each step asks a new question on top of the one before. All of them are still in use, alone or together.

| Step | The question it asks | Methods |
|---|---|---|
| 1. Follow one market's price | Has price broken out, or crossed its average? | Moving average crossover, Donchian channel (recent high-low range), Bollinger and Keltner bands (a band around the average, set by volatility), MACD (gap between a fast and a slow average), ADX (strength of a trend, not its direction) |
| 2. Measure the move | How strong is the move, and over what horizon? | Time-series momentum (the market's own past return), return divided by volatility (how much price swings), slope and fit of a regression line, several lookbacks (past windows) combined |
| 3. Rank | Which instruments are stronger than the others? | Cross-sectional momentum (rank by past return, long the top, short the bottom), percentile, z-score (distance from the group average), leaving out the latest stretch |
| 4. Rank what is left, or groups | Is the strength its own, or shared with others? | Residual momentum (rank after removing beta, the sensitivity to the market), PCA (finds shared moves from the data), ranking within a sector, sector and factor momentum |
| 5. Control the risk | How much to hold, and when? | Volatility targeting (size to keep risk steady), ATR sizing (by typical bar range), regime filter (trade only in some market states), exposure that changes with volatility |
| 6. Learn from data | Can the choices above be learned? | The four branches below |

| Branch of step 6 | Methods | What it learns |
|---|---|---|
| Linear models | Linear regression, ridge, lasso | A weight for each momentum feature |
| Tree models | Random forest, XGBoost, LightGBM, learning to rank | Conditions and combinations of features, or the order of instruments |
| Deep learning | LSTM, TCN, Transformer (networks that read sequences) | Patterns in the price path, giving a forecast or a position |
| Reinforcement learning | DQN (picks among fixed actions, such as long, flat, short), PPO (can also set the size) | The position itself, by trial and reward |

## Directions to try

Common methods and their logic, in the same order as the steps. `N`, `M` and `k` are values to choose and test. Short rules mirror the long ones unless stated.

**Follow one market's price**
- **Moving average crossover:** long while the fast average is above the slow one, short or flat while it is below.
- **Donchian breakout:** long when the close passes the highest high of the previous `N` bars; exit when it falls below the lowest low of the previous `M` bars, with `M` shorter than `N`.
- **Bollinger breakout:** bands are the `N`-bar average plus and minus `k` standard deviations. Long when the close passes the upper band, exit when it returns to the average.
- **Keltner breakout:** the same logic, with the band width set by ATR (average bar range).

**Measure the move**
- **Time-series momentum:** long if the return over the last `N` bars is positive, short if negative.
- **Volatility-adjusted momentum:** score = past return / volatility. The position grows with the score, up to a cap.
- **Regression trend:** fit a line to log price over `N` bars. Trade in the direction of the slope when the fit (R²) is above a threshold.
- **Several lookbacks:** take the sign of the return over a few different `N`; position = the average of the signs.
- **Volume confirmation:** take a breakout or momentum signal only when volume is above its `N`-bar average.
- **On-balance volume (OBV):** add the volume of up bars, subtract that of down bars. Long while OBV is above its own average.
- **Open interest confirmation:** long when price and open interest (contracts still open) both rise over `N` bars; short when price falls while open interest rises.

**Rank**
- **Cross-sectional momentum:** at each rebalance, rank instruments by return over `N` bars, leaving out the latest few. Long the top group, short the bottom group.
- **Volatility-adjusted ranking:** the same, ranked by return / volatility.
- **Dual momentum:** pick the top group, and hold each name only if its own past return is also positive.

**Rank what is left, or groups**
- **Residual momentum:** regress each instrument's returns on the market's, add up the residuals (what the market does not explain) over `N` bars, then rank by that sum.
- **Sector-neutral momentum:** rank inside each sector, long the top and short the bottom of each.
- **Sector rotation:** rank sectors by past return, hold the members of the top ones.

**Control the risk** (added to a direction above, not one of its own)
- **Volatility targeting:** size = target volatility / recent volatility, up to a cap.
- **ATR sizing:** units = money risked per trade / (`k` x ATR), with the stop `k` x ATR away from entry.
- **Regime filter:** take long signals only while the market is above its long average, short signals only while it is below.

**Learn from data**
- **Linear model:** inputs are returns over several lookbacks, volatility and volume; the target is the return over the next `N` bars. Position follows the sign or size of the forecast.
- **Tree model:** the same inputs; the target is the next return, or its rank among instruments. Long the highest forecasts, short the lowest.
- **Meta-labeling:** a plain rule gives the signal, a model estimates the chance that the trade makes money. Trade when that chance is above a threshold, or size by it.
- **Deep learning (LSTM, TCN, Transformer):** the input is the last `N` bars, the output a position from -1 to 1, trained to maximise Sharpe (return per unit of risk) after costs.
- **Reinforcement learning (DQN, PPO):** state = recent features and the current position, action = the next position, reward = profit minus costs.
