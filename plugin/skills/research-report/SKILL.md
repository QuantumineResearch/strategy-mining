---
name: research-report
description: How to write up a strategy study for a trader, with templates for the report on each card of the study map and for the report on the whole study. Use it whenever an attempt, a direction or a version needs its report, when the study is concluding, and when a study found no edge.
---
# Writing it up

The reader trades and may not know statistics. They want to know what you found, what it does to their money and how far to trust it. Write in their language, headings included, put the answer first, and explain a term where it is first used.

## Which template

Every card on the study map (`map.html` in the study folder, drawn from `map-data.js`) has its own report, and the card's `report` field points to it. Open the one template you need:

| Report | Template | Saved as |
|---|---|---|
| `direction` card | `references/direction.md` | `analysis/<direction>.md` |
| `backtest`, `finding` or `check` card | `references/experiment.md` | `analysis/<question>.md` |
| `submitted` card | `references/version.md` | `analysis/<version>.md` |
| `out-of-sample` card, one per version opened | `references/version.md` | `analysis/<version>-out-of-sample.md` |
| Whole study, the map's "Report" button | `references/study.md` | `report/report.md`, in the map's top `report` field |

Charts and code go in the folder `analysis/<question>/`, named after the report. Drop any section that has nothing to say.

A submitted version's frozen copy is in `frozen/<version>/`, and every run is listed in `backtests/<direction>/runs.md`.

Start each card's report with its Design and finish it when the attempt ends, while the facts are at hand. The study report sums up and links to them rather than copying their detail.

## Three parts, written in turn

Every card's report has three parts in one file, each written by whoever did that work, in this order:

1. `## Design`, before any code, by whoever designs it: the reason, the exact rules or model, the result expected and the result that would drop it. For size or risk, the size rule and the loss it plans for.
2. `## Build and results`, by whoever coded and ran it: what was built and where it differs from the design, each run and where it is saved, any variants of their own (marked, with the reason), what was checked, how many versions were run.
3. `## Analysis`, after the results, by whoever designed it: what they show, keep or drop, and what to try next.

- Fill in the title and the one-line verdict last.
- Add your own part and leave earlier ones as written, so that what was expected can be set against what happened.
- The file is how the work is handed on, so each part must make sense to someone who has read nothing else.

## Keeping it believable

- **Name the source of every figure:** a saved run or script, so it can be checked. Compute with code, not by hand.
- **Keep apart** what you measured, what a source says (linked) and what you think.
- **Claim only what the evidence shows.** "Made money in this test" is a fact; "it works" is a promise.
- **Put bad news near the top,** with its size. "Worst drawdown (fall from a peak) 35%: 10,000 was 6,500 at the low" is easy to picture.
- **Give each figure its context:** period, In-sample or Out-of-sample, trade count, costs, and what it is compared with. A "best" result also needs the number of versions behind it.
- **State the result in the title,** so the user gets it by scanning the names.
- **Show, briefly.** A small table and one or two labelled charts beat long paragraphs. The log of experiments stays in the study folder.
