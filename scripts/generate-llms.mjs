import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const ROOT = process.cwd()
const SITE_URL = 'https://ducconit.github.io/shadcn-vue-registry'
const REPO_URL = 'https://github.com/ducconit/shadcn-vue-registry'

const registry = JSON.parse(readFileSync(resolve(ROOT, 'registry.json'), 'utf8'))
const items = registry.items ?? []

const DOC_ROUTE_MAP = {
  'layout-01': '/components/layout-01.html',
  'login-01': '/components/login-01.html',
  'password': '/components/password.html',
  'password-form': '/components/password-form.html',
  'loading-01': '/components/screen-loading.html',
  'loading-02': '/components/screen-loading.html',
  'loading-03': '/components/screen-loading.html',
  'loading-04': '/components/screen-loading.html',
  'loading-05': '/components/screen-loading.html',
}

function stripFrontmatter(md) {
  return md.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n+/, '').trim()
}

function readDoc(relPath) {
  return stripFrontmatter(readFileSync(resolve(ROOT, relPath), 'utf8'))
}

// 1. Build docs/public/llms.txt following https://llmstxt.org/
const llmsLines = [
  '# shadcn-vue Registry',
  '',
  '> An open-source (MIT) component and block registry built for shadcn-vue. Crafted with Vue 3, TypeScript, Tailwind CSS v4, Reka UI primitives, and HugeIcons defaults (with named icon slots for swapping any icon library). Supports GitHub shorthand, hosted JSON URLs, `@ducconit` namespace config, MCP Server discovery, and responsive 3-device live previews (Mobile 375px / Tablet 768px / Desktop 100%).',
  '',
  '## Docs',
  '',
  `- [Getting Started](${SITE_URL}/guide/getting-started.html): Install via GitHub shorthand, hosted URL, \`@ducconit\` namespace, MCP Server, or llms.txt.`,
  `- [Icons (HugeIcons Default)](${SITE_URL}/guide/icons.html): Default \`@hugeicons/vue\` + \`@hugeicons/core-free-icons\` setup and slot overrides for Lucide, Tabler, Phosphor, and RemixIcon.`,
  `- [Components & Blocks Overview](${SITE_URL}/components/): Searchable, filterable directory of all published UI primitives and blocks.`,
  `- [Blocks Showcase](${SITE_URL}/blocks/): Full-width block viewer with Desktop/Tablet/Mobile preview, resize handle, reload, fullscreen, and multi-file code explorer.`,
  '',
  '## Components & Blocks',
  '',
  ...items.flatMap((item) => {
    const docUrl = `${SITE_URL}${DOC_ROUTE_MAP[item.name] ?? `/components/${item.name}.html`}`
    const jsonUrl = `${SITE_URL}/r/${item.name}.json`
    const categories = item.categories?.length ? ` Categories: ${item.categories.join(', ')}.` : ''
    return [
      `- [${item.title ?? item.name}](${docUrl}): \`${item.name}\` (\`${item.type}\`). ${item.description ?? ''}${categories} JSON: ${jsonUrl} | CLI: \`pnpm dlx shadcn-vue@latest add ducconit/shadcn-vue-registry/${item.name}\``,
    ]
  }),
  '',
  '## Registry Endpoints & Schemas',
  '',
  `- [Registry Index JSON](${SITE_URL}/r/registry.json): Full machine-readable index of all registry items.`,
  '- [shadcn-vue Registry Schema](https://shadcn-vue.com/schema/registry.json): JSON Schema specification for `registry.json`.',
  '- [shadcn-vue Registry Item Schema](https://shadcn-vue.com/schema/registry-item.json): JSON Schema specification for individual item payloads.',
  '',
  '## Full Context & Source',
  '',
  `- [llms-full.txt](${SITE_URL}/llms-full.txt): Complete documentation pages, \`registry.json\`, and full source code of every registry item.`,
  `- [GitHub Repository](${REPO_URL}): Source code, issues, and MIT license.`,
  `- [MIT License](${REPO_URL}/blob/main/LICENSE): Permissive open-source license.`,
  '',
]

// 2. Build docs/public/llms-full.txt
const fullSections = [
  '# shadcn-vue Registry — Full Context',
  '',
  '> Open-source (MIT) shadcn-vue component and block registry by ducconit.',
  `> Docs: ${SITE_URL}/`,
  `> Repo: ${REPO_URL}`,
  `> Registry Index: ${SITE_URL}/r/registry.json`,
  `> Concise Index: ${SITE_URL}/llms.txt`,
  '',
  '---',
  '',
  readDoc('docs/guide/getting-started.md'),
  '',
  '---',
  '',
  readDoc('docs/guide/icons.md'),
  '',
  '---',
  '',
  readDoc('docs/components/password.md'),
  '',
  '---',
  '',
  readDoc('docs/components/password-form.md'),
  '',
  '---',
  '',
  readDoc('docs/components/login-01.md'),
  '',
  '---',
  '',
  readDoc('docs/components/layout-01.md'),
  '',
  '---',
  '',
  readDoc('docs/components/screen-loading.md'),
  '',
  '---',
  '',
  '## registry.json',
  '',
  '```json',
  JSON.stringify(registry, null, 2),
  '```',
  '',
]

for (const item of items) {
  const itemPath = resolve(ROOT, 'docs/public/r', `${item.name}.json`)
  const payload = JSON.parse(readFileSync(itemPath, 'utf8'))

  fullSections.push(
    '---',
    '',
    `## Item: ${item.name} (${item.type})`,
    '',
    payload.description ?? '',
    '',
    `- Hosted JSON: ${SITE_URL}/r/${item.name}.json`,
    `- Install (GitHub): \`pnpm dlx shadcn-vue@latest add ducconit/shadcn-vue-registry/${item.name}\``,
    `- Install (URL): \`pnpm dlx shadcn-vue@latest add ${SITE_URL}/r/${item.name}.json\``,
    `- Install (Namespace): \`pnpm dlx shadcn-vue@latest add @ducconit/${item.name}\``,
    '',
  )

  if (payload.dependencies?.length) {
    fullSections.push(`Dependencies: ${payload.dependencies.map(d => `\`${d}\``).join(', ')}`, '')
  }
  if (payload.registryDependencies?.length) {
    fullSections.push(`Registry dependencies: ${payload.registryDependencies.map(d => `\`${d}\``).join(', ')}`, '')
  }

  for (const file of payload.files ?? []) {
    const ext = file.path.split('.').pop() || 'txt'
    fullSections.push(
      `### ${file.path} (\`${file.type}\`)`,
      '',
      `\`\`\`${ext}`,
      (file.content ?? '').trimEnd(),
      '```',
      '',
    )
  }
}

mkdirSync(resolve(ROOT, 'docs/public'), { recursive: true })
writeFileSync(resolve(ROOT, 'docs/public/llms.txt'), llmsLines.join('\n'), 'utf8')
writeFileSync(resolve(ROOT, 'docs/public/llms-full.txt'), fullSections.join('\n'), 'utf8')

console.log(`Generated docs/public/llms.txt and docs/public/llms-full.txt (${items.length} items).`)
