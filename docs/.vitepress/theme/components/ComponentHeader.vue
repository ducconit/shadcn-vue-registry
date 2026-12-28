<script setup lang="ts">
import {
  ArrowUpRight01Icon,
  Copy01Icon,
  Tick02Icon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import { withBase } from 'vitepress'
import { computed, onBeforeUnmount, ref } from 'vue'

const props = withDefaults(defineProps<{
  title: string
  description: string
  registryItem: string
  type?: 'ui' | 'block'
  apiAnchor?: string
}>(), {
  type: 'ui',
  apiAnchor: '#api-reference',
})

const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | undefined

const SITE_URL = 'https://ducconit.github.io/shadcn-vue-registry'

const typeLabel = computed(() => (props.type === 'block' ? 'Block' : 'UI Primitive'))

const pageMarkdownSummary = computed(() => [
  `# ${props.title}`,
  '',
  props.description,
  '',
  `- Registry Item: \`@ducconit/${props.registryItem}\` (\`registry:${props.type}\`)`,
  `- Install (GitHub): \`pnpm dlx shadcn-vue@latest add ducconit/shadcn-vue-registry/${props.registryItem}\``,
  `- Hosted JSON: ${SITE_URL}/r/${props.registryItem}.json`,
  `- Docs: ${SITE_URL}/components/${props.registryItem}.html`,
  `- Full LLM Context: ${SITE_URL}/llms-full.txt`,
].join('\n'))

async function copyPage() {
  if (typeof navigator === 'undefined')
    return
  try {
    await navigator.clipboard.writeText(pageMarkdownSummary.value)
    copied.value = true
    if (copyTimer)
      clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copied.value = false
    }, 1800)
  }
  catch {
    copied.value = false
  }
}

onBeforeUnmount(() => {
  if (copyTimer)
    clearTimeout(copyTimer)
})
</script>

<template>
  <header class="vp-raw mb-8 flex flex-col gap-4">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div class="flex flex-col gap-2">
        <h1 class="m-0 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {{ props.title }}
        </h1>
        <p class="m-0 max-w-2xl text-base leading-relaxed text-muted-foreground">
          {{ props.description }}
        </p>
      </div>

      <button
        type="button"
        class="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg border border-border bg-muted/50 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-accent"
        :aria-label="copied ? 'Page summary copied' : 'Copy page summary'"
        @click="copyPage"
      >
        <HugeiconsIcon
          :icon="copied ? Tick02Icon : Copy01Icon"
          :stroke-width="2"
          class="size-3.5"
        />
        <span>{{ copied ? 'Copied' : 'Copy Page' }}</span>
      </button>
    </div>

    <div class="flex flex-wrap items-center gap-2">
      <span class="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 px-2.5 py-1 text-xs font-medium text-foreground">
        <span>{{ typeLabel }}</span>
        <span class="text-muted-foreground">·</span>
        <code class="font-mono text-[11px] text-muted-foreground">@ducconit/{{ props.registryItem }}</code>
      </span>

      <a
        :href="withBase(`/r/${props.registryItem}.json`)"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground no-underline transition-colors hover:bg-accent"
      >
        <span>Registry JSON</span>
        <HugeiconsIcon :icon="ArrowUpRight01Icon" :stroke-width="2" class="size-3 text-muted-foreground" />
      </a>

      <a
        :href="props.apiAnchor"
        class="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground no-underline transition-colors hover:bg-accent"
      >
        <span>API Reference</span>
      </a>
    </div>
  </header>
</template>
