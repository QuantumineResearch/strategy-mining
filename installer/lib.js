// Puts skills and sub-agents in place, and remembers what it wrote so that it never
// overwrites or deletes a file someone else made or changed.
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, rmdirSync, statSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, isAbsolute, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { getSupportedAgents, installSkills, removeSkills } from 'skills'
import { TOOLS } from './tools.js'

export const PACKAGE = resolve(dirname(fileURLToPath(import.meta.url)), '..')
export const VERSION = JSON.parse(readFileSync(join(PACKAGE, 'package.json'), 'utf8')).version
export const MODULES = JSON.parse(readFileSync(join(PACKAGE, 'installer/modules.json'), 'utf8'))
// Every tool that reads .agents/skills. It is always a target, so there is one shared copy.
const SHARED = 'universal'

const hash = (text) => createHash('sha256').update(text).digest('hex')
const normal = (buffer) => buffer.toString('utf8').replace(/\r\n/g, '\n')
export function hashFolder(folder) {
  const files = readdirSync(folder, { recursive: true })
    .map((file) => String(file).replaceAll('\\', '/'))
    .filter((file) => statSync(join(folder, file)).isFile())
    .sort()
  return hash(files.map((file) => `${file}\n${hash(normal(readFileSync(join(folder, file))))}`).join('\n'))
}

const baseOf = (scope, cwd) => (scope === 'global' ? homedir() : cwd)
const manifestPath = (scope, cwd) => join(baseOf(scope, cwd), '.agents/strategy-mining.json')

export function readManifest(scope, cwd) {
  const file = manifestPath(scope, cwd)
  if (!existsSync(file)) return null
  try {
    const { version, modules, tools, skills, agents } = JSON.parse(readFileSync(file, 'utf8'))
    if (!Array.isArray(modules) || !Array.isArray(tools) || !skills || !agents) throw new Error('fields are missing')
    return { version, modules, tools, skills, agents }
  } catch (error) {
    throw new Error(`Cannot read ${file}: ${error.message}. Fix or delete it, then try again.`)
  }
}

function writeManifest(scope, cwd, manifest) {
  const file = manifestPath(scope, cwd)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, JSON.stringify(manifest, null, 2) + '\n')
}

function readAgent(file) {
  const match = normal(readFileSync(file)).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  const field = (name) => match?.[1].match(new RegExp(`^${name}: (.+)$`, 'm'))?.[1].trim()
  const agent = { name: field('name'), description: field('description'), body: match?.[2] }
  if (!agent.name || !agent.description || !agent.body) throw new Error(`${file} needs a name, a description and a text`)
  return agent
}

const skillsOf = (module) => {
  const root = join(PACKAGE, module.skills)
  return readdirSync(root).filter((name) => existsSync(join(root, name, 'SKILL.md')))
}
const agentsOf = (module) => {
  if (!module.agents) return []
  const root = join(PACKAGE, module.agents)
  return readdirSync(root).filter((file) => file.endsWith('.md')).map((file) => readAgent(join(root, file)))
}
const modulesOf = (ids) => ids.map((id) => {
  const module = MODULES.find((item) => item.id === id)
  if (!module) throw new Error(`Unknown module "${id}". Available: ${MODULES.map((item) => item.id).join(', ')}`)
  return module
})

/** The folders in which the chosen tools look for skills. */
function skillFolders(tools, scope, cwd) {
  const known = new Map(getSupportedAgents().map((agent) => [agent.id, agent]))
  return [...new Set([SHARED, ...tools].map((id) => {
    const agent = known.get(id)
    if (!agent) throw new Error(`Unknown agent "${id}". See https://github.com/vercel-labs/skills/blob/main/docs/agents.md`)
    if (scope === 'global' && !agent.globalSkillsDir) throw new Error(`${agent.name} can only be installed in a project`)
    return scope === 'global' ? agent.globalSkillsDir : join(cwd, agent.projectSkillsDir)
  }))]
}

/** 'free' to write, 'mine' and unchanged, 'changed' since we wrote it, or 'foreign': we never wrote it. */
function stateOf(current, wanted, known) {
  if (current === null) return 'free'
  if (current === wanted || current === known) return 'mine'
  return known ? 'changed' : 'foreign'
}
function skillState(name, folders, wanted, known) {
  const states = folders.map((folder) => join(folder, name)).filter((path) => existsSync(path)).map((path) => stateOf(hashFolder(path), wanted, known))
  return states.find((state) => state !== 'mine') ?? (states.length ? 'mine' : 'free')
}

const agentKey = (scope, cwd, file) => {
  const path = relative(baseOf(scope, cwd), file)
  return (path.startsWith('..') || isAbsolute(path) ? file : path).replaceAll('\\', '/')
}
const fileHash = (file) => (existsSync(file) ? hash(normal(readFileSync(file))) : null)
function deleteFile(file) {
  rmSync(file)
  try { rmdirSync(dirname(file)) } catch {} // Only succeeds when the folder is empty.
}

/** Installs or updates. Returns what was written and what was left alone. */
export async function install({ modules, tools, scope, cwd, force = false }) {
  const chosen = modulesOf(modules)
  const old = readManifest(scope, cwd) ?? { skills: {}, agents: {} }
  const folders = skillFolders(tools, scope, cwd)
  const next = { version: VERSION, modules, tools, skills: {}, agents: {} }
  const result = { skills: [], agents: [], kept: [], removed: [], failed: [] }

  for (const module of chosen) {
    const ready = []
    for (const name of skillsOf(module)) {
      const wanted = hashFolder(join(PACKAGE, module.skills, name))
      const state = skillState(name, folders, wanted, old.skills[name])
      if (!force && (state === 'changed' || state === 'foreign')) {
        result.kept.push({ path: `skill ${name}`, state })
        if (old.skills[name]) next.skills[name] = old.skills[name]
      } else {
        ready.push(name)
        next.skills[name] = wanted
      }
    }
    if (ready.length) {
      const { installed, failed } = await installSkills(join(PACKAGE, module.skills), {
        cwd, scope, skills: ready, agents: [SHARED, ...tools.filter((id) => id !== SHARED)], lockfile: false, telemetry: false, audit: false,
      })
      const broken = new Set(failed.map((item) => item.skill))
      for (const item of failed) result.failed.push(`${item.skill}: ${item.message}`)
      for (const name of broken) delete next.skills[name]
      result.skills.push(...new Set(installed.map((item) => item.skill).filter((name) => !broken.has(name))))
    }

    for (const tool of TOOLS.filter((item) => tools.includes(item.id))) {
      const folder = scope === 'global' ? tool.global() : join(cwd, tool.project)
      for (const agent of agentsOf(module)) {
        const file = join(folder, agent.name + tool.extension)
        const key = agentKey(scope, cwd, file)
        const text = tool.render(agent)
        const state = stateOf(fileHash(file), hash(text), old.agents[key])
        if (!force && (state === 'changed' || state === 'foreign')) {
          result.kept.push({ path: key, state })
          if (old.agents[key]) next.agents[key] = old.agents[key]
          continue
        }
        mkdirSync(folder, { recursive: true })
        writeFileSync(file, text)
        next.agents[key] = hash(text)
        result.agents.push(key)
      }
    }
  }

  // What an earlier version installed and this one no longer has.
  const gone = {
    skills: Object.fromEntries(Object.entries(old.skills).filter(([name]) => !(name in next.skills) && !result.failed.some((item) => item.startsWith(`${name}:`)))),
    agents: Object.fromEntries(Object.entries(old.agents).filter(([key]) => !(key in next.agents))),
  }
  await erase(gone, folders, { scope, cwd, force }, result)
  writeManifest(scope, cwd, next)
  return result
}

async function erase({ skills, agents }, folders, { scope, cwd, force }, result) {
  const names = []
  for (const [name, known] of Object.entries(skills)) {
    const state = skillState(name, folders, known, known)
    if (state === 'changed' && !force) result.kept.push({ path: `skill ${name}`, state })
    else if (state !== 'free') names.push(name)
  }
  if (names.length) {
    const { removed, failed } = await removeSkills(names, { cwd, scope, lockfile: false, telemetry: false })
    result.removed.push(...removed.map((name) => `skill ${name}`))
    result.failed.push(...failed.map((item) => `${item.skill}: ${item.message}`))
  }
  for (const [key, known] of Object.entries(agents)) {
    const file = resolve(baseOf(scope, cwd), key)
    const current = fileHash(file)
    if (current === null) continue
    if (current !== known && !force) result.kept.push({ path: key, state: 'changed' })
    else {
      deleteFile(file)
      result.removed.push(key)
    }
  }
}

/** Removes everything recorded for this scope, except files that were changed. */
export async function remove({ scope, cwd, force = false }) {
  const manifest = readManifest(scope, cwd)
  if (!manifest) return null
  const result = { kept: [], removed: [], failed: [] }
  await erase(manifest, skillFolders(manifest.tools, scope, cwd), { scope, cwd, force }, result)
  if (!result.failed.length) deleteFile(manifestPath(scope, cwd))
  return result
}
