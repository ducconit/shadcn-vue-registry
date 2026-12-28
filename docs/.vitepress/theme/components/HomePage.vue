<script setup lang="ts">
import {
  ArrowRight01Icon,
  CodeIcon,
  ComputerIcon,
  Copy01Icon,
  SmartPhone01Icon,
  SparklesIcon,
  Tick02Icon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import { withBase } from 'vitepress'
import { computed, onBeforeUnmount, ref } from 'vue'
import { usePackageManager } from '../composables/usePackageManager'
import RegistryCatalog from './RegistryCatalog.vue'

type CliTab = 'search' | 'namespace'

const { manager, managers, setManager, dlxCommand } = usePackageManager()
const cliTab = ref<CliTab>('search')
const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

const snippet = computed(() =>
  cliTab.value === 'search'
    ? dlxCommand('search ducconit/shadcn-vue-registry')
    : '{\n  "registries": {\n    "@ducconit": "https://ducconit.github.io/shadcn-vue-registry/r/{name}.json"\n  }\n}',
)

async function copySnippet() {
  if (typeof navigator === 'undefined')
    return
  try {
    await navigator.clipboard.writeText(snippet.value)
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

const pillars = [
  {
    title: 'shadcn-vue CLI Native',
    description: 'Install any component or block via GitHub shorthand, hosted JSON URL, or @ducconit namespace.',
    icon: CodeIcon,
  },
  {
    title: 'HugeIcons by Default',
    description: 'Built with @hugeicons/vue and @hugeicons/core-free-icons, plus named slots to swap any icon library.',
    icon: SparklesIcon,
  },
  {
    title: '3-Device Live Preview',
    description: 'Every item renders inside an isolated iframe across Mobile (375px), Tablet (768px), and Desktop (100%).',
    icon: SmartPhone01Icon,
  },
  {
    title: 'MCP Server Ready',
    description: 'Works with the official shadcn MCP Server so coding assistants can browse and install registry items.',
    icon: ComputerIcon,
  },
]
</script>

<template>
  <div class="vp-raw min-h-screen bg-background text-foreground">
    <!-- Hero -->
    <section class="relative overflow-hidden border-b border-border">
      <div class="hero-grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_30%,#000_55%,transparent_100%)]" />
      <div class="relative mx-auto flex w-full flex-col items-center gap-6 px-6 py-20 text-center sm:py-28 lg:px-12">
        <a
          :href="withBase('/guide/getting-started')"
          class="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-3.5 py-1 text-xs font-medium text-foreground no-underline backdrop-blur transition-colors hover:bg-accent"
        >
          <span class="rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold text-primary-foreground">MIT</span>
          <span class="text-muted-foreground">Open-source registry built for shadcn-vue</span>
          <HugeiconsIcon :icon="ArrowRight01Icon" :stroke-width="2" class="size-3.5 text-muted-foreground" />
        </a>

        <h1 class="m-0 max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Build faster with shadcn-vue Registry.
        </h1>

        <p class="m-0 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          A growing collection of accessible Vue 3 components and responsive blocks tailored for Tailwind CSS v4, Reka UI, and HugeIcons — install directly with the shadcn-vue CLI.
        </p>

        <div class="flex flex-wrap items-center justify-center gap-3 pt-1">
          <a
            :href="withBase('/components/')"
            class="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground no-underline transition-opacity hover:opacity-90"
          >
            <span>Browse Components</span>
            <HugeiconsIcon :icon="ArrowRight01Icon" :stroke-width="2" class="size-4" />
          </a>
          <a
            :href="withBase('/blocks/')"
            class="inline-flex h-10 items-center rounded-lg border border-border bg-background px-5 text-sm font-medium text-foreground no-underline transition-colors hover:bg-accent"
          >
            Browse Blocks
          </a>
          <a
            :href="withBase('/guide/getting-started')"
            class="inline-flex h-10 items-center rounded-lg px-4 text-sm font-medium text-muted-foreground no-underline transition-colors hover:bg-accent hover:text-foreground"
          >
            Get Started
          </a>
        </div>

        <!-- Quick CLI Bar -->
        <div class="mt-4 w-full max-w-2xl overflow-hidden rounded-xl border border-border bg-card text-left shadow-xs">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/40 px-3 py-2">
            <div class="flex flex-wrap items-center gap-2">
              <div class="inline-flex items-center gap-1">
                <button
                  type="button"
                  :class="[
                    'rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                    cliTab === 'search'
                      ? 'bg-background text-foreground shadow-xs'
                      : 'text-muted-foreground hover:text-foreground',
                  ]"
                  @click="cliTab = 'search'"
                >
                  CLI Search
                </button>
                <button
                  type="button"
                  :class="[
                    'rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                    cliTab === 'namespace'
                      ? 'bg-background text-foreground shadow-xs'
                      : 'text-muted-foreground hover:text-foreground',
                  ]"
                  @click="cliTab = 'namespace'"
                >
                  components.json
                </button>
              </div>

              <span v-if="cliTab === 'search'" class="hidden h-4 w-px bg-border sm:block" aria-hidden="true" />

              <div
                v-if="cliTab === 'search'"
                class="inline-flex items-center gap-0.5 rounded-lg border border-border bg-background p-0.5"
                role="tablist"
                aria-label="Package manager"
              >
                <button
                  v-for="pm in managers"
                  :key="pm"
                  type="button"
                  role="tab"
                  :aria-selected="manager === pm"
                  :class="[
                    'rounded-md px-2 py-0.5 font-mono text-[11px] font-medium transition-colors',
                    manager === pm
                      ? 'bg-accent text-accent-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  ]"
                  @click="setManager(pm)"
                >
                  {{ pm }}
                </button>
              </div>
            </div>

            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-accent"
              @click="copySnippet"
            >
              <HugeiconsIcon :icon="copied ? Tick02Icon : Copy01Icon" :stroke-width="2" class="size-3.5" />
              <span>{{ copied ? 'Copied' : 'Copy' }}</span>
            </button>
          </div>
          <pre class="m-0 overflow-x-auto px-4 py-3 font-mono text-xs leading-6 text-foreground"><code>{{ snippet }}</code></pre>
        </div>
      </div>
    </section>

    <!-- Live Registry Catalog -->
    <section class="mx-auto flex w-full flex-col gap-6 px-6 py-16 lg:px-12">
      <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div class="flex flex-col gap-1">
          <h2 class="m-0 text-2xl font-semibold tracking-tight text-foreground">
            Components &amp; Blocks
          </h2>
          <p class="m-0 text-sm text-muted-foreground">
            Auto-indexed from <code>registry.json</code>. Every item includes live responsive previews and raw JSON endpoints.
          </p>
        </div>
        <a
          :href="withBase('/components/')"
          class="inline-flex w-fit items-center gap-1 text-sm font-medium text-foreground no-underline hover:underline"
        >
          <span>View all items</span>
          <HugeiconsIcon :icon="ArrowRight01Icon" :stroke-width="2" class="size-4" />
        </a>
      </div>

      <RegistryCatalog :searchable="false" />
    </section>

    <!-- Pillars -->
    <section class="border-t border-border bg-muted/20">
      <div class="mx-auto flex w-full flex-col gap-8 px-6 py-16 lg:px-12">
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="pillar in pillars"
            :key="pillar.title"
            class="flex flex-col gap-3 rounded-xl border border-border bg-card p-5"
          >
            <div class="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-muted/60 text-foreground">
              <HugeiconsIcon :icon="pillar.icon" :stroke-width="2" class="size-4" />
            </div>
            <div class="flex flex-col gap-1.5">
              <h3 class="m-0 text-sm font-semibold text-foreground">
                {{ pillar.title }}
              </h3>
              <p class="m-0 text-xs leading-relaxed text-muted-foreground">
                {{ pillar.description }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
