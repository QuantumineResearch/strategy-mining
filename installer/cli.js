#!/usr/bin/env node
import { parseArgs } from 'node:util'
import * as p from '@clack/prompts'
import { detectAgents } from 'skills'
import { MODULES, VERSION, install, readManifest, remove } from './lib.js'
import { TOOLS } from './tools.js'

const HELP = `strategy-mining ${VERSION}

Usage: npx github:QuantumineResearch/strategy-mining [command] [options]

Commands
  install   Install the skills and sub-agents (default)
  update    Bring an installation up to date
  remove    Remove what was installed

Options
  -y, --yes            Ask nothing. Installs for the agents found on this computer
  -a, --agent <name>   Install for this agent. Repeat it for more
  -m, --module <name>  Install this module. Repeat it for more
  -g, --global         For all your projects, instead of this folder
      --force          Also replace or remove files that were changed
  -h, --help           Show this text
  -v, --version        Show the version`

const stop = (value) => {
  if (!p.isCancel(value)) return value
  p.cancel('Nothing was changed.')
  process.exit(0)
}
const count = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`
const list = (values) => [...new Set((values ?? []).flatMap((value) => value.split(',')).map((value) => value.trim()).filter(Boolean))]

async function askTools(found, before) {
  const others = found.filter((agent) => !agent.universal && !TOOLS.some((tool) => tool.id === agent.id))
  return stop(await p.multiselect({
    message: 'Which agents do you use? (space to select, Enter to continue)',
    options: [
      ...TOOLS.map((tool) => ({ value: tool.id, label: tool.label, hint: 'skills and sub-agents' })),
      ...others.map((agent) => ({ value: agent.id, label: agent.name, hint: 'skills' })),
      { value: 'universal', label: 'Another agent', hint: 'skills, in .agents/skills' },
    ],
    initialValues: before ?? found.filter((agent) => TOOLS.some((tool) => tool.id === agent.id)).map((agent) => agent.id),
    required: true,
  }))
}

function report(result) {
  if (result.kept.length) {
    const why = { changed: 'changed since it was installed', foreign: 'was already there' }
    p.log.warn(`Left alone:\n${result.kept.map((item) => `  ${item.path} (${why[item.state]})`).join('\n')}\nAdd --force to replace or remove them.`)
  }
  if (result.failed.length) {
    p.log.error(`Failed:\n${result.failed.map((item) => `  ${item}`).join('\n')}`)
    process.exitCode = 1
  }
}

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      yes: { type: 'boolean', short: 'y' },
      agent: { type: 'string', short: 'a', multiple: true },
      module: { type: 'string', short: 'm', multiple: true },
      global: { type: 'boolean', short: 'g' },
      force: { type: 'boolean' },
      help: { type: 'boolean', short: 'h' },
      version: { type: 'boolean', short: 'v' },
    },
  })
  if (values.help) return console.log(HELP)
  if (values.version) return console.log(VERSION)
  const command = positionals[0] ?? 'install'
  if (!['install', 'update', 'remove'].includes(command) || positionals.length > 1) throw new Error(`Unknown command "${positionals.join(' ')}". Try --help`)

  const cwd = process.cwd()
  const { force } = values
  // Nobody can answer when a script or an agent runs this.
  const quiet = values.yes || !process.stdin.isTTY
  let scope = values.global ? 'global' : 'project'
  p.intro(`Strategy mining ${VERSION}`)

  if (command !== 'install') {
    const manifest = readManifest(scope, cwd)
    if (!manifest) throw new Error(`Nothing is installed ${scope === 'global' ? 'for all projects' : 'in this folder. Add --global for the one shared by all projects'}`)
    if (command === 'update') {
      const result = await install({ ...manifest, scope, cwd, force })
      report(result)
      return p.outro(`${count(result.skills.length, 'skill')} and ${count(result.agents.length, 'sub-agent file')} are at version ${VERSION}.`)
    }
    if (!quiet && !stop(await p.confirm({ message: 'Remove Strategy mining? Your studies are kept.' }))) return p.outro('Nothing was changed.')
    const result = await remove({ scope, cwd, force })
    report(result)
    return p.outro(`Removed ${count(result.removed.length, 'item')}.`)
  }

  let modules = list(values.module)
  if (!modules.length) {
    modules = MODULES.length === 1 || quiet ? MODULES.map((item) => item.id) : stop(await p.multiselect({
      message: 'What do you want to install?',
      options: MODULES.map((item) => ({ value: item.id, label: item.title, hint: item.description })),
      initialValues: MODULES.map((item) => item.id),
      required: true,
    }))
  }
  if (!values.global && !quiet) {
    scope = stop(await p.select({
      message: 'Where?',
      options: [
        { value: 'project', label: 'This folder', hint: cwd },
        { value: 'global', label: 'All my projects', hint: 'your home folder' },
      ],
    }))
  }
  const before = readManifest(scope, cwd)
  let tools = list(values.agent)
  if (!tools.length) {
    const found = (await detectAgents({ cwd })).agents
    if (!quiet) tools = await askTools(found, before?.tools)
    else tools = before?.tools ?? found.map((agent) => agent.id).filter((id) => TOOLS.some((tool) => tool.id === id))
    if (!tools.length) tools = ['universal']
  } else if (before) tools = [...new Set([...before.tools, ...tools])]
  if (before) modules = [...new Set([...before.modules, ...modules])]

  const spin = p.spinner()
  spin.start('Installing')
  let result
  try {
    result = await install({ modules, tools, scope, cwd, force })
  } catch (error) {
    spin.error('Not installed')
    throw error
  }
  spin.stop(`Installed ${count(result.skills.length, 'skill')} and ${count(result.agents.length, 'sub-agent file')}`)
  report(result)
  p.outro('Open your agent and ask: Use the strategy-mining skill. Is buying BTC 4-hour breakouts worth trading?')
}

main().catch((error) => {
  p.log.error(error.message)
  process.exitCode = 1
})
