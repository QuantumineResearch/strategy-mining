# Strategy mining

18 skills and four sub-agents that take a trading idea, or a strategy you already have, to a backtested strategy with a report, or to a clear "no" and the reason.

To start, ask your agent:

```
Use the strategy-mining skill. Is buying BTC 4-hour breakouts worth trading?
```

`strategy-mining` leads, and calls the other skills when they are needed. How it works, with an example of a real study: [github.com/QuantumineResearch/strategy-mining](https://github.com/QuantumineResearch/strategy-mining).

A backtest describes the past. A strategy that passes every test here can still lose money. The decision to trade, and the risk, are yours.

[Apache License 2.0](LICENSE). Copyright 2026 Quantumine Research.
