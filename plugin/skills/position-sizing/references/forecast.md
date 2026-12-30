# Sizing from a forecast or probability

Let size follow a score, a predicted return or a chance of winning. Fits when stronger readings have earned more for the same risk. These are ideas to try, not rules; decide from the situation.

## How it developed

- **Forecast against risk:** size in proportion to forecast return divided by forecast variance (volatility squared), so size changes smoothly instead of on or off. Left open: an extreme forecast gives an extreme order.
- **Common scale and cap:** put every signal on one scale and limit the maximum, so signals can be compared and one odd reading does not set the whole position.
- **Meta-labelling:** a rule picks the side, a second model estimates the chance the trade wins, and that sets size. Splits two jobs that one model may learn poorly together.
- **Cost-aware resizing:** move only part of the way to the target each time, so fees are not paid for a forecast about to fade.
- **Calibration:** compare forecasts with later outcomes and pull them in, since fitted forecasts tend to be overconfident.

## Directions to try

- Turn a win probability into size by comparing it with the break-even win rate set by the average win and loss, not with even odds. Trades that rarely win but win large can still be worth taking, where an even-odds mapping bets against them.
- Group predicted probabilities, count actual wins on later data, and correct. A small error in probability is a large error in size.
- Regress realised results on forecasts. A shallow slope means shrink the forecast; a slope near zero means one size.
- Group past trades by how much several models disagreed. Cut size there only if that group earned less.
- With overlapping signals, hold the average size of those still open rather than adding them up, so one underlying reason does not inflate the position.
- Set the cap where stronger readings stop earning more in past trades, since a cap picked by habit may cut good trades or allow bad ones.
- If probabilities cannot be calibrated, size in a few steps by their rank among past predictions, which relies only on their order.
