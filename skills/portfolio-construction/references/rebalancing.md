# Rebalancing

For deciding when and how far to trade back to the planned shares. These are ideas to try, not rules; decide from the situation.

## How it developed

- **By calendar:** return to target every `N` bars. It pays costs even when the drift is tiny.
- **No-trade band:** do nothing inside a range around the target; outside it, trade back only to the edge when cost grows with order size. This removes many small orders but assumes a fairly still target.
- **Partial steps:** move part of the way each time, giving more say to signals that fade slowly. It suits moving targets, and large orders that push price.
- **Staggered dates:** slices of capital rebalance on different days, so the result does not rest on one lucky day.

## Directions to try

- Set the band width from the average position, not the current one, or it shrinks to nothing when the position is small.
- Trigger on a part's share of risk leaving its band, since money shares can sit still while risk changes.
- Widen the band when costs are higher or the target is noisy.
- Run every possible start day or hour and report the whole spread. Keeping the best one is overfitting (tuning to luck).
- Plot the net result against band width and pick from a flat stretch, not the peak.
- Count orders below the venue's minimum, which the backtest may fill but the venue will refuse.
- Test what happens with no rebalancing as well: winners take over the capital, and you see what the trading costs buy.
