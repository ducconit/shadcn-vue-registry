import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'shadcn-vue Registry',
  description: 'Custom shadcn-vue components and blocks registry with HugeIcons defaults and responsive previews.',
  base: '/shadcn-vue-registry/',
  cleanUrls: false,
  lastUpdated: true,

  head: [
    ['meta', { name: 'theme-color', content: '#171717' }],
  ],

  themeConfig: {
    siteTitle: 'ducconit/registry',
    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Components', link: '/components/password' },
      { text: 'Icons', link: '/guide/icons' },
      {
        text: 'registry.json',
        link: 'https://ducconit.github.io/shadcn-vue-registry/r/registry.json',
      },
    ],

    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Getting Started', link: '/guide/getting-started' },
          { text: 'Icons (HugeIcons Default)', link: '/guide/icons' },
        ],
      },
      {
        text: 'Components & Blocks',
        items: [
          { text: 'Password', link: '/components/password' },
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
      message: 'Released under the MIT License.',
      copyright: 'Built with VitePress, Tailwind CSS v4 & shadcn-vue.',
    },
  },

  vite: {
    plugins: [tailwindcss()],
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
