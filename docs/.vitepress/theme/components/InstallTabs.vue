<script setup lang="ts">
import { ArrowUpRight01Icon, Copy01Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import { withBase } from 'vitepress'
import { computed, onBeforeUnmount, ref } from 'vue'
import { usePackageManager } from '../composables/usePackageManager'

type InstallMode = 'cli' | 'manual'
type InstallSource = 'github' | 'url' | 'namespace'

const props = withDefaults(defineProps<{
  item: string
  dependencies?: string[]
  registryDependencies?: string[]
  hasCssVars?: boolean
}>(), {
  dependencies: () => [],
  registryDependencies: () => [],
  hasCssVars: false,
})

const { manager, managers, setManager, dlxCommand, addDepsCommand } = usePackageManager()
const mode = ref<InstallMode>('cli')
const sources: { id: InstallSource, label: string }[] = [
  { id: 'github', label: 'GitHub' },
  { id: 'url', label: 'URL' },
  { id: 'namespace', label: 'Namespace' },
]

const source = ref<InstallSource>('github')
const copiedKey = ref<string | null>(null)
let timer: ReturnType<typeof setTimeout> | undefined

const targetArg = computed(() => {
  if (source.value === 'url')
    return `https://ducconit.github.io/shadcn-vue-registry/r/${props.item}.json`
  if (source.value === 'namespace')
    return `@ducconit/${props.item}`
  return `ducconit/shadcn-vue-registry/${props.item}`
})

const cliCommand = computed(() => dlxCommand(`add ${targetArg.value}`))
const depsCommand = computed(() => addDepsCommand(props.dependencies))
const regDepsCommand = computed(() => dlxCommand(`add ${props.registryDependencies.join(' ')}`))

async function copyText(key: string, text: string) {
  if (typeof navigator === 'undefined')
    return
  try {
    await navigator.clipboard.writeText(text)
    copiedKey.value = key
    if (timer)
      clearTimeout(timer)
    timer = setTimeout(() => {
      copiedKey.value = null
    }, 1800)
  }
  catch {
    copiedKey.value = null
  }
}

onBeforeUnmount(() => {
  if (timer)
    clearTimeout(timer)
})
</script>

<template>
  <div class="vp-raw my-4">
    <!-- Underline Mode Switcher: CLI | Manual -->
    <div class="flex items-center gap-6 border-b border-border" role="tablist" aria-label="Installation method">
      <button
        type="button"
        role="tab"
        :aria-selected="mode === 'cli'"
        :class="[
          '-mb-px pb-2.5 text-sm font-medium transition-colors',
          mode === 'cli'
            ? 'border-b-2 border-foreground text-foreground'
            : 'border-b-2 border-transparent text-muted-foreground hover:text-foreground',
        ]"
        @click="mode = 'cli'"
      >
        CLI
      </button>
      <button
        type="button"
        role="tab"
        :aria-selected="mode === 'manual'"
        :class="[
          '-mb-px pb-2.5 text-sm font-medium transition-colors',
          mode === 'manual'
            ? 'border-b-2 border-foreground text-foreground'
            : 'border-b-2 border-transparent text-muted-foreground hover:text-foreground',
        ]"
        @click="mode = 'manual'"
      >
        Manual
      </button>
    </div>

    <!-- CLI Panel -->
    <div v-if="mode === 'cli'" class="mt-4 overflow-hidden rounded-xl border border-border bg-card text-foreground">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/40 px-3 py-2">
        <div class="flex items-center gap-1.5">
          <span
            class="inline-flex size-5 items-center justify-center rounded bg-muted font-mono text-[10px] font-bold text-muted-foreground"
            aria-hidden="true"
          >
            &gt;_
          </span>
          <button
            v-for="pm in managers"
            :key="pm"
            type="button"
            :class="[
              'rounded-md border px-2 py-0.5 font-mono text-xs font-medium transition-colors',
              manager === pm
                ? 'border-border bg-background text-foreground shadow-xs'
                : 'border-transparent text-muted-foreground hover:text-foreground',
            ]"
            @click="setManager(pm)"
          >
            {{ pm }}
          </button>
        </div>

        <div class="flex items-center gap-2">
          <div class="inline-flex items-center gap-0.5 rounded-lg border border-border bg-background p-0.5">
            <button
              v-for="s in sources"
              :key="s.id"
              type="button"
              :class="[
                'rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors',
                source === s.id
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              ]"
              @click="source = s.id"
            >
              {{ s.label }}
            </button>
          </div>

          <button
            type="button"
            class="inline-flex size-7 items-center justify-center rounded-md border border-transparent text-muted-foreground transition-colors hover:border-border hover:bg-accent hover:text-foreground"
            :aria-label="copiedKey === 'cli' ? 'Command copied' : 'Copy install command'"
            @click="copyText('cli', cliCommand)"
          >
            <HugeiconsIcon :icon="copiedKey === 'cli' ? Tick02Icon : Copy01Icon" :stroke-width="2" class="size-3.5" />
          </button>
        </div>
      </div>

      <div class="overflow-x-auto px-4 py-3.5">
        <code class="font-mono text-[13px] text-foreground">{{ cliCommand }}</code>
      </div>
    </div>

    <!-- Manual Panel -->
    <ol v-else class="m-0 mt-5 flex list-none flex-col gap-5 border-l border-border pl-6 text-sm">
      <li v-if="props.dependencies.length" class="relative flex flex-col gap-2">
        <span class="absolute -left-[33px] top-0.5 inline-flex size-4 items-center justify-center rounded-full border border-border bg-background font-mono text-[10px] font-semibold text-foreground">
          1
        </span>
        <p class="m-0 font-medium text-foreground">Install dependencies</p>
        <div class="flex items-center justify-between gap-2 overflow-hidden rounded-lg border border-border bg-card px-3.5 py-2.5">
          <code class="overflow-x-auto font-mono text-xs text-foreground">{{ depsCommand }}</code>
          <button
            type="button"
            class="inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            aria-label="Copy dependencies install command"
            @click="copyText('deps', depsCommand)"
          >
            <HugeiconsIcon :icon="copiedKey === 'deps' ? Tick02Icon : Copy01Icon" :stroke-width="2" class="size-3.5" />
          </button>
        </div>
      </li>

      <li v-if="props.registryDependencies.length" class="relative flex flex-col gap-2">
        <span class="absolute -left-[33px] top-0.5 inline-flex size-4 items-center justify-center rounded-full border border-border bg-background font-mono text-[10px] font-semibold text-foreground">
          {{ props.dependencies.length ? 2 : 1 }}
        </span>
        <p class="m-0 font-medium text-foreground">Install required shadcn-vue primitives</p>
        <div class="flex items-center justify-between gap-2 overflow-hidden rounded-lg border border-border bg-card px-3.5 py-2.5">
          <code class="overflow-x-auto font-mono text-xs text-foreground">{{ regDepsCommand }}</code>
          <button
            type="button"
            class="inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            aria-label="Copy registry dependencies install command"
            @click="copyText('regdeps', regDepsCommand)"
          >
            <HugeiconsIcon :icon="copiedKey === 'regdeps' ? Tick02Icon : Copy01Icon" :stroke-width="2" class="size-3.5" />
          </button>
        </div>
      </li>

      <li class="relative flex flex-col gap-2">
        <span class="absolute -left-[33px] top-0.5 inline-flex size-4 items-center justify-center rounded-full border border-border bg-background font-mono text-[10px] font-semibold text-foreground">
          {{ (props.dependencies.length ? 1 : 0) + (props.registryDependencies.length ? 1 : 0) + 1 }}
        </span>
        <p class="m-0 font-medium text-foreground">Copy and paste the component source code</p>
        <p class="m-0 text-xs leading-relaxed text-muted-foreground">
          Download the full file payload from
          <a
            :href="withBase(`/r/${props.item}.json`)"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-0.5 font-mono text-foreground underline underline-offset-2"
          >
            <span>/r/{{ props.item }}.json</span>
            <HugeiconsIcon :icon="ArrowUpRight01Icon" :stroke-width="2" class="size-3" />
          </a>
          and place each file into your project's <code>components/ui/</code> or <code>components/</code> directory, updating import aliases if needed.
        </p>
      </li>

      <li v-if="props.hasCssVars" class="relative flex flex-col gap-2">
        <span class="absolute -left-[33px] top-0.5 inline-flex size-4 items-center justify-center rounded-full border border-border bg-background font-mono text-[10px] font-semibold text-foreground">
          {{ (props.dependencies.length ? 1 : 0) + (props.registryDependencies.length ? 1 : 0) + 2 }}
        </span>
        <p class="m-0 font-medium text-foreground">Add theme CSS variables</p>
        <p class="m-0 text-xs leading-relaxed text-muted-foreground">
          Copy the <code>cssVars</code> tokens (<code>--password-weak</code>, <code>--password-fair</code>, <code>--password-good</code>, <code>--password-strong</code>) from <code>/r/{{ props.item }}.json</code> into your Tailwind v4 global CSS file (<code>@theme inline</code>, <code>:root</code>, and <code>.dark</code>).
        </p>
      </li>
    </ol>
  </div>
</template>
