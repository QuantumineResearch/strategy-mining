// The tools that get sub-agents as well as skills. Each keeps them in its own folder and format.
// To support another tool, add an entry. `id` is the tool's name in the `skills` package.
import { homedir } from 'node:os'
import { join } from 'node:path'

const home = (env, folder) => process.env[env]?.trim() || join(homedir(), folder)
const markdown = (extra = {}) => ({
  extension: '.md',
  render: ({ name, description, body }) =>
    `---\n${Object.entries({ name, description: JSON.stringify(description), ...extra })
      .map(([key, value]) => `${key}: ${value}`)
      .join('\n')}\n---\n${body}`,
})
const toml = {
  extension: '.toml',
  render: ({ name, description, body }) => {
    if (body.includes("'''")) throw new Error(`${name}: the text cannot contain '''`)
    return `name = ${JSON.stringify(name)}\ndescription = ${JSON.stringify(description)}\ndeveloper_instructions = '''\n${body}'''\n`
  },
}

export const TOOLS = [
  { id: 'claude-code', label: 'Claude Code', project: '.claude/agents', global: () => join(home('CLAUDE_CONFIG_DIR', '.claude'), 'agents'), ...markdown() },
  { id: 'codex', label: 'Codex', project: '.codex/agents', global: () => join(home('CODEX_HOME', '.codex'), 'agents'), ...toml },
  // Cursor became Grok Build in November 2026. The app still reads .cursor/agents.
  { id: 'cursor', label: 'Grok Build app (was Cursor)', project: '.cursor/agents', global: () => join(homedir(), '.cursor/agents'), ...markdown() },
  { id: 'gemini-cli', label: 'Gemini CLI', project: '.gemini/agents', global: () => join(homedir(), '.gemini/agents'), ...markdown() },
  {
    id: 'opencode',
    label: 'OpenCode',
    project: '.opencode/agents',
    global: () => join(process.env.XDG_CONFIG_HOME?.trim() || join(homedir(), '.config'), 'opencode/agents'),
    ...markdown({ mode: 'subagent' }),
  },
]
