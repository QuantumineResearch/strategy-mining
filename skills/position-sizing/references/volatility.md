# Sizing by volatility

Hold less when the market swings more, so that positions carry similar risk. Volatility means how much price or returns move around. Fits strategies without a fixed stop, or running across markets with different swings. These are ideas to try, not rules; decide from the situation.

## How it developed

- **ATR units:** divide size by ATR (average bar range, counting gaps), so calm and wild markets carry similar risk with no stop needed. Left open: the risk of the whole strategy still rises and falls.
- **Volatility target:** choose how much the whole strategy should swing and scale size up or down to stay near it. Left open: it is only as good as the volatility estimate.
- **Better estimates:** weight recent data more, use highs and lows, or regress next volatility on short, medium and long past volatility. Reduces noise in the number. Left open: constant resizing costs fees and does not always help.
- **Conditional scaling:** change size only when volatility is very high or very low for its own history, which removes many small changes.
- **Downside volatility:** measure only the losing side, so favourable jumps do not shrink the position.

## Directions to try

- Group past trades by volatility known at entry and compare profit per unit of size. If profit rises steeply with volatility, keep size fixed, because cutting there cuts the good trades. Check this first in reversion, which enters when swings are wide.
- Blend recent volatility with a very long average, so size follows the market without swelling after a calm spell.
- Put a floor under the estimate, taken from the low end of its history. Dividing by a tiny number gives a huge order just before a jump.
- Be wary of very short windows: their noise makes the average size larger than intended, even when the market has not changed.
- Intraday, forecast a daily base level times the usual factor for that hour, so you do not enter large just before a busy stretch.
- Use high-low estimates only where bars have plenty of trades. Thin markets read too calm and get oversized.
- For a strategy often out of the market, measure volatility while it holds a position. Empty days pull the figure toward zero and size jumps to its limit.
- Check the estimate: divide the next move by the forecast, and compare calm and wild groups. Higher values in the calm group mean you are too large when it is calm.
- When resizing while holding, act only when the target leaves a band around the current size, to avoid paying for noise.
