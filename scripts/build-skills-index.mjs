// 스킬 목록 만들기 — .claude/skills/*/SKILL.md 를 읽어 .claude/skills/README.md 를 다시 씀
// 각 스킬이 다루는 코드(RELATED)가 스킬보다 나중에 바뀌었으면 '⚠️ 점검 필요'를 붙임
// 사용: node scripts/build-skills-index.mjs  (GitHub Actions 'Skills index'가 main에 올라올 때 자동 실행)
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'

const DIR = '.claude/skills'

// 스킬마다 그 스킬이 설명하는 코드·파일 (이것이 바뀌면 스킬도 점검)
const RELATED = {
  'palistudy-work-routine': ['scripts/sync-shared.mjs', '.github/workflows/deploy.yml', 'primer/package.json', 'suttalog/package.json'],
  'palistudy-sutta-content': ['scripts/pali_hangul.py', 'shared/pali-hangul.ts', 'suttalog/scripts/gen-gloss.py', 'suttalog/scripts/inject-commentary.py', 'suttalog/scripts/order-teach.py', 'suttalog/text'],
  'palistudy-pronunciation': ['shared/pali-voice.ts', 'primer/scripts/tts', 'suttalog/scripts/tts-texts.mts', 'share/pali-tts', '.github/workflows/tts.yml', '.github/workflows/share-sync.yml'],
  'palistudy-textbook-pdf': ['scripts/textbook', 'primer/scripts/export-textbook-data.mts', 'primer/src/features/review/Textbook.tsx', 'shared/simple/views-textbook.ts', 'primer/src/features/grammar/types.ts'],
  'pwa-home-screen-install': ['shared/install-prompt.ts', 'shared/install-steps.ts', 'shared/InstallNudge.tsx', 'shared/InstallApp.tsx'],
}

// 마지막으로 바뀐 때 (git 기록, 없으면 0)
function lastChange(paths) {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%ct', '--', ...paths], { encoding: 'utf8' }).trim()
    return out ? Number(out) : 0
  } catch { return 0 }
}

// SKILL.md 머리말에서 name·description 꺼내기
function frontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---/)
  const get = (k) => (m?.[1].match(new RegExp(`^${k}:\\s*"?(.*?)"?\\s*$`, 'm'))?.[1] ?? '')
  return { name: get('name'), description: get('description') }
}

const day = (t) => (t ? new Date(t * 1000).toISOString().slice(0, 10) : '-')
const rows = []
const problems = []
for (const dir of readdirSync(DIR, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue
  const file = join(DIR, dir.name, 'SKILL.md')
  if (!existsSync(file)) { problems.push(`${dir.name}: SKILL.md 없음`); continue }
  const { name, description } = frontmatter(readFileSync(file, 'utf8'))
  if (name !== dir.name) problems.push(`${dir.name}: 머리말 name(${name})이 폴더 이름과 다름`)
  if (!description) problems.push(`${dir.name}: description 없음`)
  const skillT = lastChange([join(DIR, dir.name)])
  const related = (RELATED[dir.name] ?? []).filter((p) => existsSync(p))
  const codeT = related.length ? lastChange(related) : 0
  const stale = codeT > skillT
  rows.push(`| [${dir.name}](${dir.name}/SKILL.md) | ${description.replace(/\|/g, '/')} | ${day(skillT)} | ${stale ? `⚠️ 점검 필요 (관련 코드 ${day(codeT)} 변경)` : '✅'} |`)
}

if (problems.length) { console.error(problems.join('\n')); process.exit(1) }

const md = `# palistudy 작업 스킬

빠알리어 공부 앱(빠알리 프라이머·경전으로 배우기)을 만들고 고칠 때 Claude가 따르는 작업 방법입니다.
이 저장소를 붙인 Claude Code 세션에서는 이 폴더의 스킬이 자동으로 읽힙니다.

- 원본은 이 폴더입니다. 기능을 바꾸면 같은 커밋에서 관련 스킬도 고칩니다.
- 이 목록은 main에 올라올 때 자동으로 다시 만들어집니다(\`scripts/build-skills-index.mjs\`). 직접 고치지 마세요.
- '⚠️ 점검 필요'는 스킬이 설명하는 코드가 스킬보다 나중에 바뀌었다는 표시입니다.

| 스킬 | 언제 쓰나 | 스킬 고친 날 | 상태 |
|---|---|---|---|
${rows.sort().join('\n')}
`
writeFileSync(join(DIR, 'README.md'), md)
console.log(`스킬 ${rows.length}개 → ${DIR}/README.md`)
