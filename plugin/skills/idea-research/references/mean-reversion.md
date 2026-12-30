# Mean reversion

Mean reversion means that a price which has moved far from its usual level often comes back part of the way. A mean reversion trade buys weakness or sells strength, betting the move went too far. Unlike momentum, it gets in against the last move and gets out as price returns toward normal.

## Why it can pay

| Reason | What would support it in the data |
|---|---|
| Someone in a hurry pushes price too far and pays for a quick fill | A sharp move on a burst of one-sided volume, then a partial return |
| Forced selling or liquidation (positions closed by force) ends and the pressure stops | A fast fall with many positions closed, then price steadies and recovers |
| Traders overreact to news or fear | The first reaction is larger than usual, and part of it is given back |
| No new information is behind the move | A sharp move with no news around it, then a return |
| Dealers and market makers who took the other side unload, and price drifts back | After heavy one-sided trading, price slowly returns toward where it started |

## Why it loses

- **The move was real news.** Price has a reason to be at the new level and carries on.
- **A range turns into a trend.** The usual level moves away, and each entry is run over.
- **Many small wins, one large loss.** A single move that does not come back can take away many gains.
- **Adding to a losing position.** A better price looks more attractive, so size is largest when the trade is most wrong.
- **Costs next to small moves.** The expected bounce is small, and fees, spread and slippage eat the edge.
- **Everyone waiting for the same bounce.** Buyers are already in, and if it fails they all sell together.
- **Limit orders fill at the wrong times.** They fill most surely when price keeps going against you, and may miss when it turns at once.

**Signs it has stopped working:** recent results are weak across several markets or settings, not one unlucky run; there is little profit even before costs; price takes longer to come back, or comes back less; stretched prices keep stretching more often than they used to.

## How it developed

Each step asks a new question on top of the one before. All of them are still in use, alone or together.

| Step | The question it asks | Methods |
|---|---|---|
| 1. Fade (trade against) one market's price | Is price far from its usual level? | Bollinger and Keltner bands (a band around the average, set by volatility), RSI (recent up moves against down moves), stochastic (where the close sits in the recent high-low range), distance from an average or VWAP (the volume-weighted average price) |
| 2. Measure the stretch | How far is it, and how fast does it usually come back? | z-score (distance from the average, in standard deviations), percentile, return divided by volatility (how much price swings), autocorrelation (how a return relates to earlier ones), half-life (time for half the gap to close) from an Ornstein-Uhlenbeck fit, Hurst exponent and variance ratio (whether a series tends to trend or come back) |
| 3. Rank | Which instruments moved too far compared with the others? | Cross-sectional short-term reversal (rank by recent return, long the losers, short the winners) |
| 4. Rank what is left, or groups | Was the move its own, or shared? | Residual reversal (rank after removing beta, the sensitivity to the market), PCA residuals (what the shared moves do not explain), reversal within a sector |
| 5. Control the risk | How much to hold, when to stand aside, when to give up? | Volatility targeting (size to keep risk steady), ATR sizing (by typical bar range), regime filter (trade only in some market states), time stop (close after a set time), limit on adding |
| 6. Learn from data | Can the choices above be learned? | The four branches below |

Trading the spread between two linked instruments (pairs, cointegration) belongs to statistical arbitrage and is not covered here.

| Branch of step 6 | Methods | What it learns |
|---|---|---|
| Linear models | Linear regression, ridge, lasso | A weight for each reversion feature |
| Tree models | Random forest, XGBoost, LightGBM, learning to rank | Conditions and combinations of features, or the order of instruments |
| Deep learning | LSTM, TCN, Transformer (networks that read sequences) | Patterns in the price path, giving a forecast or a position |
| Reinforcement learning | DQN (picks among fixed actions, such as long, flat, short), PPO (can also set the size) | The position itself, by trial and reward |

## Directions to try

Common methods and their logic, in the same order as the steps. `N`, `M` and `k` are values to choose and test. Short rules mirror the long ones unless stated.

**Fade one market's price**
- **Bollinger reversion:** bands are the average of the previous `N` closes plus and minus `k` standard deviations. Long when the close falls below the lower band, exit when it returns to the average. Keltner bands work the same way, with the width set by ATR (average bar range).
- **RSI reversion:** long when the `N`-bar RSI falls below a low level, exit when it climbs back to the middle of its scale.
- **VWAP reversion:** long when the close is more than `k` x ATR below VWAP, exit when it reaches VWAP.

**Measure the stretch**
- **z-score reversion:** z = (close - average) / standard deviation, both from the previous `N` closes. Long when z is below `-k`, exit when it is near zero.
- **Volatility-adjusted reversal:** score = return over the last `N` bars / volatility measured before them. Long when the score is below `-k`, exit after `M` bars.
- **Half-life holding time:** estimate from past data how long half the gap to the average takes to close, and use it to set how long to hold.
- **Reversion test filter:** take reversion signals only while the previous `N` bars lean that way: negative autocorrelation, variance ratio below 1, or Hurst exponent below 0.5.
- **Volume exhaustion:** after a sharp fall on unusually high volume, long once a bar closes above the close before it. Exit at the `N`-bar average or after `M` bars.
- **Open interest drop:** after a sharp fall in both price and open interest (contracts still open), long once open interest stops falling. Exit after `M` bars.

**Rank**
- **Short-term reversal:** at each rebalance, rank instruments by return over the last `N` bars. Long the biggest losers, short the biggest winners, hold for `M` bars.

**Rank what is left, or groups**
- **Residual reversal:** regress each instrument's returns on the market's, and add up the residuals (what the market does not explain) over the last `N` bars. Long the lowest sums, short the highest, hold for `M` bars. PCA can replace the market with several shared moves.
- **Sector-neutral reversal:** rank inside each sector, long the losers and short the winners of each.

**Control the risk** (added to a direction above, not one of its own)
- **Volatility targeting:** size = target volatility / recent volatility, up to a cap.
- **ATR sizing:** units = money risked per trade / (`k` x ATR), with the stop `k` x ATR away from entry.
- **Trend filter:** buy dips only while price is above its long average, sell rallies only while it is below.
- **Time stop:** close the trade after `M` bars if the exit has not been reached.
- **Limit on adding:** fix the number of entries and the total size before the first one.

**Learn from data**
- **Linear model:** inputs are distance from an average, recent returns, volatility and volume; the target is the return over the next `M` bars. Position follows the sign or size of the forecast.
- **Tree model:** the same inputs; the target is the next return, or its rank among instruments. Long the highest forecasts, short the lowest.
- **Meta-labeling:** a plain reversion rule gives the signal, a model estimates the chance that the trade makes money. Trade when that chance is above a threshold, or size by it.
- **Deep learning (LSTM, TCN, Transformer):** the input is the last `N` bars, the output a position from -1 to 1, trained to maximise Sharpe (return per unit of risk) after costs.
- **Reinforcement learning (DQN, PPO):** state = recent features and the current position, action = the next position, reward = profit minus costs.
