import { cp, mkdir, readdir, readFile, rm } from 'node:fs/promises'
import { dirname, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const sourceRoot = resolve(projectRoot, '.agents/skills')
const claudeRoot = resolve(projectRoot, '.claude/skills')
const checkOnly = process.argv.includes('--check')

async function listSkillNames() {
  const entries = await readdir(sourceRoot, { withFileTypes: true })

  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()
}

async function listFiles(root, directory = root) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = await Promise.all(
    entries.map(async (entry) => {
      const path = resolve(directory, entry.name)

      if (entry.isDirectory()) {
        return listFiles(root, path)
      }

      return [relative(root, path)]
    }),
  )

  return files.flat().sort()
}

async function directoriesMatch(source, target) {
  try {
    const [sourceFiles, targetFiles] = await Promise.all([listFiles(source), listFiles(target)])

    if (sourceFiles.join('\n') !== targetFiles.join('\n')) {
      return false
    }

    const comparisons = await Promise.all(
      sourceFiles.map(async (file) => {
        const [sourceContent, targetContent] = await Promise.all([
          readFile(resolve(source, file)),
          readFile(resolve(target, file)),
        ])

        return sourceContent.equals(targetContent)
      }),
    )

    return comparisons.every(Boolean)
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      return false
    }

    throw error
  }
}

await mkdir(claudeRoot, { recursive: true })

for (const skillName of await listSkillNames()) {
  const source = resolve(sourceRoot, skillName)
  const target = resolve(claudeRoot, skillName)

  if (checkOnly) {
    if (!(await directoriesMatch(source, target))) {
      console.error(`[skills] ${skillName} 未同步，请运行 pnpm skills:sync`)
      process.exitCode = 1
    }
    continue
  }

  await rm(target, { recursive: true, force: true })
  await cp(source, target, { recursive: true })
  console.log(`[skills] 已同步 ${skillName} -> .claude/skills/${skillName}`)
}

if (checkOnly && process.exitCode !== 1) {
  console.log('[skills] Claude 与 Codex Skill 已同步')
}
