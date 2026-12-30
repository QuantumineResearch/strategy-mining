# Changelog

## 0.1.0

- First version: 18 skills and 4 sub-agents.
- An installer, `npx github:QuantumineResearch/strategy-mining`, that adds the skills and the sub-agents, updates them and removes them.
- A template for `map.html`, the page that shows a study as a tree of cards and a comparison table. It opens from disk in any browser and draws what `map-data.js` beside it holds.
- Each card on the map links its own report, `analysis/<question>.md`.
- The map says what is wrong when its data has not the form it reads.
- The six steps are the full route. A smaller request takes a shorter one, which the user decides. Sample routes are in `plugin/skills/strategy-mining/references/routes.md`.
- A sample work loop, in `plugin/skills/strategy-mining/references/work-loop.md`: each direction has its own researcher and developer, and a card's report is written in three parts, Design, Build and results, Analysis.
- The lead skill names every other skill, with the role that usually does the job.
- Submission conditions are the user's to decide. Samples, with what each guards against, are in `plugin/skills/research-plan/references/conditions.md`.
- A submitted version is frozen as a copy in `frozen/<version>/`, and every run is listed in `backtests/<direction>/runs.md`.
- A run on data held back for a final test is void after a fault and is not made again for a new verdict, the same in every skill.
