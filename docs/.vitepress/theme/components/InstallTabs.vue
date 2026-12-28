<script setup lang="ts">
import { Copy01Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import { computed, onBeforeUnmount, ref } from 'vue'

type PackageManager = 'pnpm' | 'npm' | 'yarn' | 'bun'
type InstallSource = 'github' | 'url' | 'namespace'

const props = defineProps<{
  item: string
}>()

const managers: PackageManager[] = ['pnpm', 'npm', 'yarn', 'bun']
const sources: { id: InstallSource, label: string }[] = [
  { id: 'github', label: 'GitHub' },
  { id: 'url', label: 'URL' },
  { id: 'namespace', label: 'Namespace' },
]

const manager = ref<PackageManager>('pnpm')
const source = ref<InstallSource>('github')
const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

const runnerPrefix = computed(() => {
  switch (manager.value) {
    case 'pnpm':
      return 'pnpm dlx shadcn-vue@latest add'
    case 'yarn':
      return 'yarn dlx shadcn-vue@latest add'
    case 'bun':
      return 'bunx --bun shadcn-vue@latest add'
    default:
      return 'npx shadcn-vue@latest add'
  }
})

const targetArg = computed(() => {
  if (source.value === 'url')
    return `https://ducconit.github.io/shadcn-vue-registry/r/${props.item}.json`
  if (source.value === 'namespace')
    return `@ducconit/${props.item}`
  return `ducconit/shadcn-vue-registry/${props.item}`
})

const command = computed(() => `${runnerPrefix.value} ${targetArg.value}`)

async function copyCommand() {
  if (typeof navigator === 'undefined')
    return
  try {
    await navigator.clipboard.writeText(command.value)
    copied.value = true
    if (timer)
      clearTimeout(timer)
    timer = setTimeout(() => {
      copied.value = false
    }, 1800)
  }
  catch {
    copied.value = false
  }
}

onBeforeUnmount(() => {
  if (timer)
    clearTimeout(timer)
})
</script>

<template>
  <div class="vp-raw my-4 overflow-hidden rounded-xl border bg-background text-foreground">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b bg-muted/40 px-3 py-2">
      <div class="inline-flex items-center gap-1">
        <button
          v-for="pm in managers"
          :key="pm"
          type="button"
          :class="[
            'rounded-md px-2 py-1 font-mono text-xs font-medium transition-colors',
            manager === pm
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground',
          ]"
          @click="manager = pm"
        >
          {{ pm }}
        </button>
      </div>

      <div class="inline-flex items-center gap-1 rounded-lg border bg-background p-0.5">
        <button
          v-for="s in sources"
          :key="s.id"
          type="button"
          :class="[
            'rounded-md px-2 py-0.5 text-xs font-medium transition-colors',
            source === s.id
              ? 'bg-accent text-accent-foreground'
              : 'text-muted-foreground hover:text-foreground',
          ]"
          @click="source = s.id"
        >
          {{ s.label }}
        </button>
      </div>
    </div>

    <div class="flex items-center justify-between gap-3 px-4 py-3">
      <code class="overflow-x-auto font-mono text-xs text-foreground">{{ command }}</code>
      <button
        type="button"
        class="inline-flex shrink-0 items-center gap-1.5 rounded-md border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-accent"
        :aria-label="copied ? 'Command copied' : 'Copy install command'"
        @click="copyCommand"
      >
        <HugeiconsIcon :icon="copied ? Tick02Icon : Copy01Icon" :stroke-width="2" class="size-3.5" />
        <span>{{ copied ? 'Copied' : 'Copy' }}</span>
      </button>
    </div>
  </div>
</template>
