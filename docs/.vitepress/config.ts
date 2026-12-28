import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vitepress'

const SITE_URL = 'https://ducconit.github.io/shadcn-vue-registry'
const SITE_NAME = 'shadcn-vue Registry'
const SITE_DESCRIPTION = 'An open-source component and block registry built for shadcn-vue. Accessible Vue 3 primitives, Tailwind CSS v4, HugeIcons defaults, and responsive 3-device previews.'
const OG_IMAGE = `${SITE_URL}/og.svg`

function wrapVitePressBaseCss() {
  return {
    name: 'wrap-vitepress-base-css',
    enforce: 'pre' as const,
    transform(code: string, id: string) {
      if (id.includes('theme-default/styles/base.css')) {
        return `@layer base {\n${code}\n}`
      }
    },
  }
}

export default defineConfig({
  title: SITE_NAME,
  titleTemplate: `:title — ${SITE_NAME}`,
  description: SITE_DESCRIPTION,
  base: '/shadcn-vue-registry/',
  cleanUrls: false,
  lastUpdated: true,

  markdown: {
    lineNumbers: true,
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/shadcn-vue-registry/favicon.svg' }],
    ['link', { rel: 'alternate', type: 'text/plain', href: '/shadcn-vue-registry/llms.txt', title: 'LLMs.txt' }],
    ['meta', { name: 'theme-color', media: '(prefers-color-scheme: light)', content: '#ffffff' }],
    ['meta', { name: 'theme-color', media: '(prefers-color-scheme: dark)', content: '#09090b' }],
    ['meta', { name: 'author', content: 'ducconit' }],
    ['meta', { name: 'keywords', content: 'shadcn-vue, vue, registry, ui components, tailwind css, reka-ui, hugeicons, blocks, vitepress, llms.txt' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:image', content: OG_IMAGE }],
    ['meta', { property: 'og:image:type', content: 'image/svg+xml' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: OG_IMAGE }],
  ],

  transformHead({ pageData }) {
    const relativePath = pageData.relativePath
      .replace(/\/?index\.md$/, '/')
      .replace(/\.md$/, '.html')
    const canonical = `${SITE_URL}/${relativePath.replace(/^\//, '')}`
    const pageTitle = pageData.frontmatter.title
      ? `${pageData.frontmatter.title} — ${SITE_NAME}`
      : SITE_NAME
    const pageDescription = pageData.frontmatter.description || SITE_DESCRIPTION

    return [
      ['link', { rel: 'canonical', href: canonical }],
      ['meta', { property: 'og:url', content: canonical }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDescription }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
      ['meta', { name: 'twitter:description', content: pageDescription }],
    ]
  },

  themeConfig: {
    siteTitle: SITE_NAME,
    logo: {
      light: '/logo-light.svg',
      dark: '/logo-dark.svg',
      alt: SITE_NAME,
    },
    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Components', link: '/components/' },
      { text: 'Blocks', link: '/blocks/' },
      { text: 'Icons', link: '/guide/icons' },
      {
        text: 'registry.json',
        link: `${SITE_URL}/r/registry.json`,
      },
    ],

    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Getting Started', link: '/guide/getting-started' },
          { text: 'Icons (HugeIcons)', link: '/guide/icons' },
        ],
      },
      {
        text: 'Components & Blocks',
        items: [
          { text: 'Overview', link: '/components/' },
          { text: 'Blocks Showcase', link: '/blocks/' },
          { text: 'Layout 01', link: '/components/layout-01' },
          { text: 'Login 01', link: '/components/login-01' },
          { text: 'Password', link: '/components/password' },
          { text: 'Password Form', link: '/components/password-form' },
          { text: 'Screen Loading', link: '/components/screen-loading' },
        ],
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/ducconit/shadcn-vue-registry' },
    ],

    search: {
      provider: 'local',
    },

    footer: {
      message: 'Released under the <a href="https://github.com/ducconit/shadcn-vue-registry/blob/main/LICENSE" target="_blank" rel="noopener">MIT License</a>.',
      copyright: 'Open-source registry for shadcn-vue · <a href="/shadcn-vue-registry/llms.txt">llms.txt</a> · <a href="/shadcn-vue-registry/llms-full.txt">llms-full.txt</a>',
    },
  },

  vite: {
    plugins: [wrapVitePressBaseCss(), tailwindcss()],
    server: {
      allowedHosts: ['.trycloudflare.com'],
    },
    resolve: {
      alias: [
        {
          find: '@/components/ui/password',
          replacement: fileURLToPath(new URL('../../registry/default/ui/password', import.meta.url)),
        },
        {
          find: '@/registry',
          replacement: fileURLToPath(new URL('../../registry', import.meta.url)),
        },
        {
          find: '@',
          replacement: fileURLToPath(new URL('../../src', import.meta.url)),
        },
      ],
    },
  },
})
