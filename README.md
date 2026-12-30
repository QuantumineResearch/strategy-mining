<p align="center">
  <img src="assets/banner.webp" width="100%" alt="Strategy mining. Give your coding agent a trading idea. Find out if it holds up before you risk money on it. Beside the title is a fan of cards, one for each experiment, with the one that was kept in front.">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache_2.0-blue" alt="License: Apache 2.0"></a>
  <img src="https://img.shields.io/badge/skills-18-6f42c1" alt="18 skills">
  <img src="https://img.shields.io/badge/works_with-any_agent_that_reads_skills-1f883d" alt="Works with any agent that reads skills">
</p>

Coding agents have made the search for trading strategies fast. One can read a paper, turn its rules into code and run thousands of backtests in an afternoon. But the more you test, the easier it is to be fooled: some versions will look great on past data by luck alone.

**Strategy mining gives your agent a way to tell luck from alpha,** an edge that still works on data it was not built on. You bring an idea in plain words. You get back a strategy with its report, or a clear "no" and the reason.

<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/map-dark.webp">
  <img src="assets/map-light.webp" width="100%" alt="The map of a real study of US stocks, read from left to right. Six directions, five of them dropped. The first version is built in three steps and leads to two findings. Blended range, the one kept with Sharpe 2.02, goes through Optimize with 2,736 settings, a check for luck, a check of nearby settings, then its settings are locked. Out-of-sample, run once, failed with Sharpe 0.50, and the last card says where the edge went.">
</picture>
</p>

A real study of US stocks, read from left to right. Six ideas and 5,472 settings led to one winner with a Sharpe of **2.02**. On eleven months of data it had never seen, that fell to **0.50**. The final test did its job: it showed that this strategy was not ready to trade.

## What is Strategy mining?

A set of 18 [Agent Skills](https://agentskills.io): instructions your coding agent reads when it needs them, covering the work from a first idea to a final report. It is not a trading bot or a backtesting engine. The agent you already use does the work, with your backtester and your data.

| You ask | You get |
| --- | --- |
| **Find a strategy**<br>"Find a strategy for BTC and ETH on the 1-hour chart. Long and short are both fine, and I can accept a 20% drawdown." | Several different ideas, tested and ranked. If one passes the final test, you get its code and report. |
| **Test an idea**<br>"Buy BTC when a 4-hour candle closes above the 20-day high, sell when one closes below the 10-day low. Does it make money after fees?" | A yes or no with the reason: profit after fees, results year by year, and a comparison with buy and hold. |
| **Improve a strategy**<br>"Improve my strategy in strategies/rsi_dip. The entries look good, but it gives back most of the profit before it exits." | A new version beside your original, with what changed and how much each change helped. |
| **Lower the risk**<br>"My strategy makes money, but a 35% drawdown is too much for me. Get it under 15% and keep as much profit as you can." | A new order size and leverage, how much profit the lower risk costs you, and how bad a losing stretch could get. |
| **Find out what went wrong**<br>"My bot has been losing since March. Is it bad luck, or has it stopped working?" | The most likely cause, with the evidence. Your bot is not changed. |
| **Check before going live**<br>"I want to trade this strategy with real money next week. Try to break it first." | What it survives and what breaks it: higher fees, late entries, other settings, other markets. |

### How it works

<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/flow-dark.webp">
  <img src="assets/flow-light.webp" width="100%" alt="Six steps. 1, Plan: research the idea, write a plan, and you approve it. 2, Explore: build a baseline, then try many directions. 3, Submit: pick one or more that meet your conditions. 4, Optimize: tune the settings, only if it needs it. 5, Out-of-sample: test once on data kept closed until now. 6, Conclude: explain the result and suggest what to do next.">
</picture>
</p>

1. **Plan.** The agent reads papers and other sources, checks your data and writes a plan for you to read. No backtest runs until you approve it, unless you ask for one first.
2. **Explore.** It builds a first strategy as the baseline, then tries many directions and compares each one with it.
3. **Submit.** Directions that meet the conditions in your plan, and pass checks for look-ahead, missing costs and luck, are submitted. There can be one, several or none.
4. **Optimize.** It searches for better settings, if you want that. A strategy that already learns its own, such as a machine learning model, skips this step.
5. **Out-of-sample.** The last part of history, closed until now, is opened once.
6. **Conclude.** The agent explains the result. If the edge is gone, it looks for the reason, then suggests what to do next.

You can choose each step yourself, or let the agent work on its own after you approve the plan. These six steps are the full route, for finding a new strategy. A smaller question, such as the right size for a strategy you already have, takes a shorter one, and you decide which.

## Install

With [Node.js](https://nodejs.org) 22.20 or newer, run this in your project folder:

```
npx github:QuantumineResearch/strategy-mining
```

It asks where to install and which agents you use, then adds the skills and sub-agents. Files you made or changed are left alone. To skip the questions, add `--yes`.

Then open your agent and ask:

```
Use the strategy-mining skill. Is buying BTC 4-hour breakouts worth trading?
```

| Agent | Gets |
| --- | --- |
| Claude Code, Codex, Grok Build (was Cursor), Gemini CLI, OpenCode | 18 skills and four sub-agents |
| GitHub Copilot and [many more](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) | 18 skills. The agent does the sub-agents' work itself |

You also need a backtester and market data. The agent uses what your project has, and asks if it finds none.

**Update** with `npx github:QuantumineResearch/strategy-mining update`. **Remove** with `npx github:QuantumineResearch/strategy-mining remove`.

## What you get

### See every idea it tried

The map grows as the study moves on. Green was kept, gray was dropped, red failed. Press a card to see why.

<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/card-dark.webp">
  <img src="assets/card-light.webp" width="100%" alt="The lower part of the same map with the card Optimize pressed. It says Kept, explains why the highest Sharpe was not chosen, then shows 2,736 settings, 97% in profit, highest Sharpe 2.27, chosen 2.02, 7,566 trades and maximum drawdown -6.0%, with a button that opens the report.">
</picture>
</p>

### Know why the winner won

Every idea in one table, year by year. Here the winner did not make the most money. It made the most for the risk it took.

<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/compare-dark.webp">
  <img src="assets/compare-light.webp" width="100%" alt="The Compare view of the page: a table that ranks the six directions by Sharpe, with profit, maximum drawdown, trades, the result of each year from 2020 to 2025, and the verdict.">
</picture>
</p>

### Keep all of it

Everything is a plain file in your own folder: the strategy code, the report, every backtest behind it, and this page, which opens in any browser.

<details>
<summary>The folder of a study</summary>

```
mining/btc-breakout-4h/
  README.md       where it stands
  plan.md         what you approved
  map.html        the page in the pictures above
  map-data.js     its data
  strategies/     the code, one strategy per direction
  backtests/      runs and results, with a log of every run
  frozen/         the exact copy of each submitted version
  analysis/       reports and charts
  report/         the final report
  data/           safe to delete
```

A strategy that passes is also copied next to your own.

</details>

## What's inside

`strategy-mining` leads, and calls the other skills when they are needed.

| | |
| --- | --- |
| **Plan and explore** | `strategy-mining` `research-plan` `idea-research` `data-quality` `data-analysis` `hypothesis-testing` |
| **Build and test** | `experiment-design` `execution-modeling` `backtest-debugging` `optimize` |
| **Size the risk** | `position-sizing` `portfolio-construction` `risk-analysis` |
| **Break and report** | `lookahead-audit` `robustness-check` `submission-review` `strategy-analysis` `research-report` |

Four sub-agents each take one job, away from the main conversation: `quant-researcher`, `quant-developer`, `risk-manager` and `strategy-validator`. The validator did not build the strategy, so it can judge it fairly. Each direction can have its own pair: the researcher designs, the developer builds and runs, and the researcher reads the result.

<details>
<summary>Install as a plugin</summary>
<br>

- **Claude Code**, with the sub-agents: `/plugin marketplace add QuantumineResearch/strategy-mining`, then `/plugin install strategy-mining@quantumine-research`
- **Codex:** `codex plugin marketplace add QuantumineResearch/strategy-mining`, then `codex plugin add strategy-mining@quantumine-research`

</details>

## Contributing

Found a mistake, or a study where the agent went wrong? See [CONTRIBUTING.md](CONTRIBUTING.md). For security problems, see [SECURITY.md](SECURITY.md).

## Not financial advice

A backtest describes the past. A strategy that passes every test here can still lose money. The decision to trade, and the risk, are yours.

## License

[Apache License 2.0](LICENSE). Copyright 2026 Quantumine Research.
