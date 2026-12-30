---
name: optimize
description: Whether a strategy's parameters are worth searching, how to search them, and how to read the result without picking a set that was only lucky. Use it when asking if optimising is worth it, choosing parameters, ranges or method, reading search results, picking or replacing a set, running walk-forward, or making sense of PBO and stable ratio.
---
# Searching parameters

The more parameter sets you try on the same data, the better the best looks, even for a worthless strategy.

## Is it worth it?

- **Usually yes** for simple logic with a few parameters still at customary values, once those defaults gain something after costs. Before that, a search mostly finds luck.
- **Usually not** for a strategy that already learns from data (machine, deep or reinforcement learning). It has been fitted once, and more searching mostly adds overfitting (fitting the noise of the past). Checking that each round of learning used only earlier data tells you more.

## Before searching

- **Few parameters.** Search the two or three that the idea's reasoning cannot fix; keep the rest constant.
- **Ranges and steps written before the run**, with reasons, e.g. no holding time so short that fees exceed the gain.
- **Spaced by ratio** for lengths: 10, 14, 20, 28, 40, 57 (each about 1.4 times the last). 10 to 12 changes a lot, 100 to 102 almost nothing.
- **Count the sets.** Three parameters of 8 values each make 512 sets.
- **Score** by the plan's main measure after all costs, or the winner may overtrade or win on something the plan never asked for.
- **Conditions on the score.** A few trades can score high by luck, so set a minimum trade count, maybe a drawdown cap.
- **Rule for choosing a set written before the run**, such as the middle of the widest good region, so that the choice cannot follow the result.
- **In-sample only** (the history kept for developing).
- **Several submitted strategies:** search each separately, with its own parameters and ranges but the same score and the same rule for choosing, written before the first search.

## Choosing the method

- **Grid** runs every combination. Suits two or three parameters when you want the whole surface; the count grows very fast with each one.
- **Random** draws sets within the ranges. A cheap first map for many parameters, some probably unimportant; parts of the space go untried.
- **Bayesian** uses earlier runs to guess which set to try next. Suits slow runs, when you can afford only a few sets; trials crowd around what looks good and leave the rest empty.
- **Genetic** keeps the good sets, then mixes and randomly changes them, round after round. Suits large spaces and linked parameters; needs many rounds, and with few sets is close to random.

Bayesian and genetic searches reach high scores faster, lucky peaks included, so run a small grid around their pick to see whether its neighbours are good too.

## Reading the result

- **Each parameter:** plot the median score at each value. A line that moves a lot marks a parameter that matters; a flat one can be fixed.
- **Each pair:** draw a two-way colour table. A good region running diagonally means one parameter's good value depends on the other.
- **Share of sets that gain.** Most gaining is more believable than a handful among losers.
- **Region or lone peak.** Choose the middle of a good region, even if slightly below the peak.
- **At the edge.** A good set at a range's end may mean the region continues outside. Widen only if the reasoning allows, since that adds trials.

## Stable ratio and PBO

**Stable ratio:** how close neighbouring sets come to the best one. Tools differ; one way is the lowest score around the chosen set divided by the best score. Write the way you use, and which neighbours count, beside its limit in the plan before the search. With a best Sharpe of 1.8, a chosen set at 1.5 and its neighbours at 1.4 and 1.3, it is 1.3 / 1.8 = 0.72. A peak of 1.8 with a neighbour at 0.4 gives 0.22.

**PBO** ([probability of backtest overfitting](https://doi.org/10.21314/JCF.2016.322)): cut the data into blocks, pick the best set on half of them, see where it ranks on the other half, and repeat over many splits. PBO is the share of splits where it ranks below the middle. Around 0.5 is no better than drawing lots; lower is better. It judges the ranking, not the profit: when every set loses, PBO can still be low.

## Walk-forward

Search one stretch, run the chosen set on the next, then slide both forward. With In-sample from January 2023 to February 2026, searching 12 months and testing 3 gives 8 full test stretches, from 2024 to the end of 2025.

- Joined, the test stretches are closer to real use than the score seen while searching.
- If the chosen values jump between stretches, no value holds up.
- Fix the rule for picking a set beforehand and apply it in every stretch.

## After the search

- Rerun the chosen set as a plain backtest and read its trades.
- It replaces the submitted version only if it still meets the plan's In-sample conditions and its limits for PBO and stable ratio, and is then reviewed again like any changed version.
- Otherwise keep the submitted version as it was. The search did not pick its values, so PBO and stable ratio do not judge it. Report the search and how many sets it tried.
- Count every set, over all searches, strategies and manual changes, and quote the result with that number: each was another chance for luck.
- Searching again with new scores or ranges until a number looks good is fitting too.
