# Sizing by the account's results

Change size according to the account's own gains and losses, mainly to limit drawdown (the fall from a high). Fits when the user has a loss they must not exceed. These are ideas to try, not rules; decide from the situation.

## How it developed

- **Size from current capital:** grows after gains and shrinks after losses, which makes losing everything harder. Left open: no level is protected.
- **Fixed floor (CPPI):** size from the capital above a chosen floor, smaller as capital nears it. Left open: the floor stays put, so later gains can be given back.
- **Floor under the peak:** the floor rises with the high, limiting drawdown directly. Left open: near the floor the size is stuck very small.
- **Gradual cut with a way back:** shrink with the share of allowed drawdown used up, and decide beforehand when size returns, to avoid getting stuck or cutting too hard at once.

## Directions to try

- Check first whether losses tend to follow losses, counting paper trades (run but not traded). If not, cutting only reshapes risk and adds no profit per unit of size.
- Choose the base size first, then add a floor. A floor limits drawdown but does not rescue a base size that is far too large.
- Compute cuts and restores on a paper equity curve at full size. On the real curve the rule feeds on its own effect.
- Compare the trades cut or skipped with those taken in full. The same average means the rule knows nothing and is only holding less.
- Set separate levels for cutting to limit damage and stopping because the edge seems gone. Judge the second by how long as well as how deep.
- Allow for price gaps: a floor holds only if price cannot move past it before you resize.
- Compare with cutting at random for the same share of the time, to see whether the timing of the cut matters.
