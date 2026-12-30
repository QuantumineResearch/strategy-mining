# Contributing

Thank you for helping. Reports from real studies are the most useful thing you can send.

## Report a problem

Open an [issue](https://github.com/QuantumineResearch/strategy-mining/issues) and tell us:

- what you asked, in your own words
- what the agent did, and what you expected
- which agent and model you used

Leave out anything private: API keys, account details, and strategies you do not want to share. Issues can be read by anyone who can see this repository.

Found a security problem? Follow [SECURITY.md](SECURITY.md) instead.

## Suggest a change

For anything larger than a small fix, open an issue first so we can agree on it before you write it.

The skills are in `plugin/skills/`, one folder each, and the sub-agents are in `plugin/agents/`. When you edit them:

- **Fix the cause.** Do not add a rule for one mistake by one model. Change the instruction that led to it.
- **Keep it general.** The skills must work with any agent, backtester and market.
- **Keep it short.** An agent reads every word each time it opens a skill.
- **Write plainly.** The reader may not know statistics. Explain a term the first time you use it.

To try your version, run `npm install` once in your copy. Then, in another folder:

```
node path/to/strategy-mining/installer/cli.js
```

Then ask your agent something the change affects, and say in the pull request what you asked and what happened.

The installer is in `installer/`. Run `npm test` after you change it. To support another agent's sub-agents, add it to `installer/tools.js`. To add a new set of skills, add it to `installer/modules.json`, and list its folder under `files` in `package.json`.

By contributing, you agree that your work is shared under the [Apache License 2.0](LICENSE).
