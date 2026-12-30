/*
What map.html draws, beside this file. Everything after "study =" is JSON.

title, note   the study, and the version of its plan
plan, report  paths from here to the plan and to the final report; "" while there is none
compare       columns: names of figures, the plan's main measure first (it ranks the table, highest
              on top, so a drawdown there has its minus sign); note: the line above the table;
              foot: the line below it, saying how many versions were run, settings tried in a check included
cards         the directions, in the order they were tried. Each card has
  kind        direction, backtest, finding, check, out-of-sample or submitted;
              each version opened has its own out-of-sample card
  title, note the two lines on the card; a long one is cut off
  state       kept, dropped, failed, running, or "" when there is nothing to judge
  summary     one sentence on why, shown when the card is pressed and in the table
  figures     {"Sharpe": "1.34", ...}, written as they should be read. The table has a row for each
              direction, so a direction carries the figures of its best attempt, under the names in
              columns; one with none shows those of its best backtest
  report      path from here to the card's own report; "" while there is none
  cards       what grew out of this card, in the same form
*/
study = {
  "title": "Name of the study",
  "note": "Version 1, approved",
  "plan": "plan.md",
  "report": "",
  "compare": {
    "note": "In-sample, after costs. Ranked by Sharpe, the main measure in the plan.",
    "columns": ["Sharpe", "Trades", "Max drawdown %", "2024", "2025"],
    "foot": "1 direction finished in 2 backtests. The more you try, the more likely the best one is luck."
  },
  "cards": [
    {
      "kind": "direction",
      "title": "First direction",
      "note": "Sharpe 0.00, best so far",
      "state": "kept",
      "summary": "Why it was kept or dropped, in one sentence.",
      "figures": { "Sharpe": "0.00", "Trades": "0", "Max drawdown %": "0%", "2024": "+0%", "2025": "+0%" },
      "report": "analysis/first-direction.md",
      "cards": [
        {
          "kind": "backtest",
          "title": "One thing changed",
          "note": "Sharpe 0.00, 0 trades",
          "state": "dropped",
          "summary": "What the change did to the result.",
          "figures": { "Sharpe": "0.00", "Net PnL": "+0", "Trades": "0", "Max drawdown %": "0%" },
          "report": "analysis/one-thing-changed.md"
        }
      ]
    },
    {
      "kind": "direction",
      "title": "Second direction",
      "note": "Testing",
      "state": "running",
      "report": ""
    }
  ]
}
