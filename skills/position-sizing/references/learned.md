# Learned sizing

A machine learning, deep learning or reinforcement learning (RL: learning actions from rewards) model produces the position. Fits when there is much data and a simpler way has been tried first. These are ideas to try, not rules; decide from the situation.

## How it developed

- **Forecast, then size by rule:** two separate steps. Left open: a better price forecast does not always mean more profit after costs.
- **Learning from profit:** the model takes the current position, outputs the next and is scored on results after costs. Left open: early versions chose side, not size.
- **Networks trained on Sharpe (return per unit of swing):** the output is a continuous position, scored on the whole return series. Left open: they may trade too much.
- **RL with continuous positions:** counts how today's position affects tomorrow's costs and choices. Left open: results vary a lot between training runs.
- **Many seeds and overfitting checks:** report the spread of results instead of one good run.

## Directions to try

- Keep a forecast-then-rule version on the same inputs as the baseline. Without it you cannot tell whether profit came from the forecast or the sizing.
- Leave volatility scaling outside the model, which outputs from fully short to fully long. It then need not learn risk control from noisy data.
- Subtract cost on each position change inside the loss or reward, and feed in the current position. Without this the model may trade constantly and lose its profit to fees.
- Try a few position steps before continuous output, since fewer choices are easier to learn.
- Look at the spread of positions: stuck at the ends, near zero or always one side. Compare with always holding the average position, to see whether the model times its size.
- A Sharpe score ignores absolute size, so set the final level with a volatility target and keep leverage limits outside the model.
- Train several seeds and average their positions, so one lucky run does not decide the size.
