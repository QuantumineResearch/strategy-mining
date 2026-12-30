# Features

A feature is a number computed from data, such as the return over the last 20 bars. Raw values are transformed so they can be compared: a 2% move means one thing in a quiet market and another in a wild one. A rule on that number, such as "buy above 2", is a signal and not a feature.

## Common transformations

`t` is the bar being decided on, `p` the close, `x` any series, and `N`, `M` and `k` are values to choose and test. "sd" is standard deviation.

| Transformation | Formula | What it answers |
|---|---|---|
| Simple return | `p_t / p_(t-N) - 1` | How much was gained or lost over `N` bars? |
| Log return | `ln(p_t / p_(t-N))` | How much did price change, in a form that adds over time? |
| Difference | `x_t - x_(t-N)` | How much did it change in its own units? Used for spreads, rates and values that can be zero or negative |
| Volatility-scaled return | `ln(p_t / p_(t-N)) / (s × sqrt(N))`, `s` = sd of one-bar log returns over `M` bars ending at `t-N` | How large is the move next to the usual swings before it? |
| z-score | `(x_t - mean) / sd`, both over the `N` values before `x_t` | How many standard deviations is it from its recent average? |
| Percentile rank in its own past | share of the `N` values before `x_t` that are below it | Where does it sit in its recent history? |
| Rank across instruments | `(rank - 1) / (n - 1)` among `n` instruments at the same time, lowest = 0, highest = 1 | Where does it stand against the others now? |
| Ratio | `x_t / y_t`, with `y` above zero | How large is one quantity next to another? |
| Smoothing (SMA) | average of the last `N` values | What is the recent level with bar-to-bar noise averaged out? |
| Smoothing (EMA) | `a × x_t + (1 - a) × EMA_(t-1)`, `a = 2 / (N + 1)` | The same, with older values fading out gradually |
| Distance from an average | `p_t / SMA_N - 1` | How far is price above or below its recent level? |
| Residual after the market | `r_t - beta × m_t`, `r` = the instrument's one-bar return, `m` = the market's, `beta = cov(r, m) / var(m)` over `M` bars ending at `t-1` | What part of the move does the market not explain? |
| Clipping | `min(max(x_t, low), high)`, limits taken from past values | What is the value with extremes capped? |
| Fractional differencing | weighted sum of `x_t, x_(t-1), ...` with `w_0 = 1`, `w_j = -w_(j-1) × (d - j + 1) / j`, `d` between 0 and 1, cut off after a chosen number of terms | A partial difference: how much has it changed while keeping some memory of its level? |

Log returns add across bars: the `N`-bar log return is the sum of the one-bar ones. Simple returns add across positions: a portfolio's return for one bar is the sum of weight × simple return.

A series is **stationary** when its usual level and spread stay about the same over time. Price levels usually drift; returns and ratios usually drift less, though the size of their swings still changes.

## Features by data source

**Price and trend**
- **Momentum:** log return over the last `N` bars.
- **Distance in ATR:** `(p_t - SMA_N) / ATR`, the gap to the average in units of bar range.
- **MACD:** fast EMA minus slow EMA. Divide by price to compare instruments.
- **Position in range:** `(p_t - lowest low) / (highest high - lowest low)` over the previous `N` bars. Above 1 or below 0 is a breakout.
- **Regression slope and R²:** fit a line to log price over `N` bars; the slope gives direction and speed, R² how close price stays to the line.
- **RSI:** `100 × average gain / (average gain + average loss)` of bar-to-bar changes over `N` bars.

**Volatility and range**
- **Realized volatility:** `s` from the table, taken over the last `N` bars. Over `M` bars it is about `s × sqrt(M)` when returns are unrelated from bar to bar.
- **ATR:** average over `N` bars of the true range, `max(high - low, |high - previous close|, |low - previous close|)`.
- **Parkinson volatility:** `sqrt(average of ln(high / low)² / (4 × ln 2))` over `N` bars. It reads the range inside each bar, not the gaps between bars.
- **Volatility ratio:** short-window `s` / long-window `s`. Above 1 means swings are larger than usual.
- **Band width:** `(upper - lower) / middle`, where the middle is an average of price and the bands sit `k` sd (Bollinger) or `k` ATR (Keltner) from it.

**Volume and order flow**
- **Relative volume:** volume / average volume of the previous `N` bars, or of the same hour on previous days. Needs bar volume.
- **On-balance volume (OBV):** running total that adds the bar's volume when the close rises, subtracts it when the close falls, and is unchanged when the close is flat. Use its change over `N` bars. Needs close and volume.
- **VWAP distance:** `(p_t - VWAP) / ATR`, with `VWAP = sum(price × volume) / sum(volume)` over a session or `N` bars. Needs trades; from bars, `(high + low + close) / 3` stands in for price.
- **Taker buy share:** taker buy volume / total volume, where a taker is the side that crosses the spread to fill at once. Needs trades marked by side, or a bar field that records it.
- **Order-book imbalance:** `(bid size - ask size) / (bid size + ask size)` over the best `k` price levels, from -1 to 1. Needs order book snapshots; bars do not hold it.

**Derivatives**
- **Funding per day:** funding rate × (24 / hours between payments). A positive rate usually means longs pay shorts.
- **Basis:** `futures price / spot price - 1`. For a dated contract, × (365 / days to expiry) gives a yearly rate.
- **Open interest change:** `OI_t / OI_(t-N) - 1`, where OI is the number of contracts still open, counted in contracts or coins so that price does not move it.

**Across instruments**
- **Relative strength:** the instrument's `N`-bar log return minus the benchmark's.
- **Beta:** the `beta` from the table, read as how strongly the instrument moves with the market.
- **Correlation to the market:** correlation of `r` and `m` over `N` bars.
- **Breadth:** share of instruments trading above their own `N`-bar average.

**Time**
- **Hour and weekday:** taken in one fixed time zone.
- **Session:** which market is open. Its hours in that time zone can shift with daylight saving.
- **Time to an event:** hours to the next funding payment, or days to expiry.
- **Cycle encoding:** `sin(2π × h / P)` and `cos(2π × h / P)`, where `h` is the position in a cycle of length `P` (hour of 24, day of 7). The pair puts the end of a cycle next to its start.

## Known at the time

- Windows end at the bar being decided on.
- To ask how unusual that bar is, or whether it breaks a level, the window ends one bar earlier.
- Averages, limits, beta, `d` and scaling are fitted on past data only.
- A higher-timeframe value is used only after that bar closes.
- Late or revised figures are used from their publication time, in the version published then.
- EMA and other recursive indicators depend on where history starts, so load enough earlier bars for them to settle.
- Check: compute the features on data cut at time `T` and again on all data. Values up to `T` must match.

## Choosing features

- Many indicators are the same number under another name. Bollinger %b, `(p_t - lower) / (upper - lower)`, equals `0.5 + z / (2k)` when both use the same window.
- Rank correlation between features, on past data, shows which ones order cases alike. Keep one per group.
- Each feature or window tried counts as a try.
- Compare how fast a feature changes with how long its effect lasts: a fast-changing one means more trades and more cost.

## For machine learning

- **Target:** what the model predicts, such as the next `N`-bar return, its sign, its rank among instruments, or whether a trade hits its target before its stop.
- **Split:** in time order, with a gap at least as long as the target looks ahead.
- **Fitting:** scaling and feature selection use the training part only.
- **Importance:** judge which features matter on data not used for training.
