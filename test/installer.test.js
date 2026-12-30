import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { test } from 'node:test'

const CLI = resolve(import.meta.dirname, '../installer/cli.js')
const SKILLS = readdirSync(resolve(import.meta.dirname, '../plugin/skills')).sort()

function place(t) {
  const root = mkdtempSync(join(tmpdir(), 'strategy-mining-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const home = join(root, 'home'), cwd = join(root, 'project')
  mkdirSync(home), mkdirSync(cwd)
  const env = { ...process.env, HOME: home, USERPROFILE: home }
  for (const name of ['CLAUDE_CONFIG_DIR', 'CODEX_HOME', 'XDG_CONFIG_HOME', 'XDG_STATE_HOME']) delete env[name]
  const run = (...args) => {
    const { status, stdout, stderr } = spawnSync(process.execPath, [CLI, ...args], { cwd, env, encoding: 'utf8' })
    return { status, text: stdout + stderr }
  }
  return { home, cwd, run, at: (path) => join(cwd, path), read: (path) => readFileSync(join(cwd, path), 'utf8') }
}
const ALL = ['claude-code', 'codex', 'cursor', 'gemini-cli', 'opencode'].flatMap((id) => ['--agent', id])

test('installs every skill, and sub-agents in the form each tool reads', (t) => {
  const { run, at, read } = place(t)
  const { status, text } = run('--yes', ...ALL)
  assert.equal(status, 0, text)
  assert.deepEqual(readdirSync(at('.agents/skills')).sort(), SKILLS)
  assert.deepEqual(readdirSync(at('.claude/skills')).sort(), SKILLS)
  for (const [folder, end] of [['.claude', 'md'], ['.codex', 'toml'], ['.cursor', 'md'], ['.gemini', 'md'], ['.opencode', 'md']]) {
    assert.deepEqual(readdirSync(at(`${folder}/agents`)).sort(), ['quant-developer', 'quant-researcher', 'risk-manager', 'strategy-validator'].map((name) => `${name}.${end}`))
  }
  assert.match(read('.opencode/agents/risk-manager.md'), /^mode: subagent$/m)
  assert.match(read('.codex/agents/risk-manager.toml'), /^name = "risk-manager"\ndescription = ".+"\ndeveloper_instructions = '''\nYou are the risk manager/)
  assert.ok(!existsSync(at('skills-lock.json')))
})

test('finds the agents on the computer', (t) => {
  const { home, run, at } = place(t)
  mkdirSync(join(home, '.codex'))
  assert.equal(run().status, 0)
  assert.ok(existsSync(at('.codex/agents')))
  assert.ok(!existsSync(at('.claude')))
})

test('installs the skills when no agent is found', (t) => {
  const { run, at } = place(t)
  assert.equal(run('-y').status, 0)
  assert.deepEqual(readdirSync(at('.agents/skills')).sort(), SKILLS)
})

test('installs for all projects, and leaves the current folder alone', (t) => {
  const { home, cwd, run } = place(t)
  assert.equal(run('-y', '-g', '-a', 'claude-code,codex').status, 0)
  assert.ok(existsSync(join(home, '.claude/agents/risk-manager.md')))
  assert.ok(existsSync(join(home, '.claude/skills/optimize/SKILL.md')))
  assert.deepEqual(readdirSync(cwd), [])
  assert.equal(run('remove', '-y', '-g').status, 0)
  assert.ok(!existsSync(join(home, '.claude/agents')))
  assert.ok(!existsSync(join(home, '.agents/skills/optimize')))
})

test('never overwrites what someone else made, unless forced', (t) => {
  const { run, at, read } = place(t)
  mkdirSync(at('.claude/agents'), { recursive: true }), mkdirSync(at('.claude/skills/optimize'), { recursive: true })
  writeFileSync(at('.claude/agents/risk-manager.md'), 'mine'), writeFileSync(at('.claude/skills/optimize/SKILL.md'), 'mine')
  const { text } = run('-y', '-a', 'claude-code')
  assert.match(text, /risk-manager\.md \(was already there\)/)
  assert.equal(read('.claude/agents/risk-manager.md'), 'mine')
  assert.equal(read('.claude/skills/optimize/SKILL.md'), 'mine')
  run('remove', '-y')
  assert.equal(read('.claude/agents/risk-manager.md'), 'mine')
  assert.equal(read('.claude/skills/optimize/SKILL.md'), 'mine')
  run('-y', '-a', 'claude-code', '--force')
  assert.match(read('.claude/agents/risk-manager.md'), /You are the risk manager/)
})

test('update restores missing files and keeps changed ones', (t) => {
  const { run, at, read } = place(t)
  run('-y', '-a', 'claude-code')
  appendFileSync(at('.claude/agents/risk-manager.md'), 'my note'), appendFileSync(at('.agents/skills/optimize/SKILL.md'), 'my note')
  rmSync(at('.claude/agents/quant-developer.md')), rmSync(at('.agents/skills/risk-analysis'), { recursive: true })
  const { status, text } = run('update')
  assert.equal(status, 0, text)
  assert.match(read('.claude/agents/risk-manager.md'), /my note/)
  assert.match(read('.agents/skills/optimize/SKILL.md'), /my note/)
  assert.ok(existsSync(at('.claude/agents/quant-developer.md')))
  assert.ok(existsSync(at('.claude/skills/risk-analysis/SKILL.md')))
  run('remove', '-y')
  assert.match(read('.claude/agents/risk-manager.md'), /my note/)
  assert.match(read('.agents/skills/optimize/SKILL.md'), /my note/)
  assert.ok(!existsSync(at('.agents/skills/risk-analysis')))
})

test('update replaces an older file and deletes one that is no longer shipped', async (t) => {
  const { run, at, read } = place(t)
  const { createHash } = await import('node:crypto')
  run('-y', '-a', 'claude-code')
  const manifest = JSON.parse(read('.agents/strategy-mining.json'))
  for (const [name, text] of [['risk-manager', 'old text'], ['old-role', 'old role']]) {
    writeFileSync(at(`.claude/agents/${name}.md`), text)
    manifest.agents[`.claude/agents/${name}.md`] = createHash('sha256').update(text).digest('hex')
  }
  writeFileSync(at('.agents/strategy-mining.json'), JSON.stringify(manifest))
  assert.equal(run('update').status, 0)
  assert.match(read('.claude/agents/risk-manager.md'), /You are the risk manager/)
  assert.ok(!existsSync(at('.claude/agents/old-role.md')))
})

test('installing again adds an agent and keeps the others', (t) => {
  const { run, read } = place(t)
  run('-y', '-a', 'claude-code'), run('-y', '-a', 'codex')
  assert.deepEqual(JSON.parse(read('.agents/strategy-mining.json')).tools, ['claude-code', 'codex'])
})

test('explains mistakes and writes nothing', (t) => {
  const { cwd, run } = place(t)
  for (const [args, message] of [[['-y', '-a', 'nope'], /Unknown agent "nope"/], [['-y', '-m', 'nope'], /Unknown module "nope"/], [['fly'], /Unknown command/], [['update'], /Nothing is installed/], [['remove', '-y'], /Nothing is installed/]]) {
    const { status, text } = run(...args)
    assert.equal(status, 1), assert.match(text, message)
  }
  assert.deepEqual(readdirSync(cwd), [])
})
