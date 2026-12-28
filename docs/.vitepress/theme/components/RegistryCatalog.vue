<script setup lang="ts">
import {
  ArrowRight01Icon,
  Copy01Icon,
  Search01Icon,
  Tick02Icon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import { withBase } from 'vitepress'
import { computed, onBeforeUnmount, ref } from 'vue'
import registryData from '../../../../registry.json'
import { usePackageManager } from '../composables/usePackageManager'

type FilterKind = 'all' | 'registry:ui' | 'registry:block'

interface RegistryItemEntry {
  name: string
  type: string
  title?: string
  description?: string
  categories?: string[]
  files?: Array<{ path: string, type: string }>
}

const props = withDefaults(defineProps<{
  searchable?: boolean
  limit?: number
}>(), {
  searchable: false,
  limit: 0,
})

// Map registry item names to their docs route (defaults to /components/<name>)
const ITEM_DOCS_ROUTES: Record<string, string> = {
  'layout-01': '/components/layout-01',
  'login-01': '/components/login-01',
  'password': '/components/password',
  'password-form': '/components/password-form',
  'loading-01': '/components/screen-loading',
  'loading-02': '/components/screen-loading',
  'loading-03': '/components/screen-loading',
  'loading-04': '/components/screen-loading',
  'loading-05': '/components/screen-loading',
}

const allItems = computed<RegistryItemEntry[]>(() =>
  (registryData.items as RegistryItemEntry[]) ?? [],
)

const { manager, managers, setManager, dlxCommand } = usePackageManager()
const activeFilter = ref<FilterKind>('all')
const query = ref('')
const copiedItem = ref<string | null>(null)
let copyTimer: ReturnType<typeof setTimeout> | undefined

const filterTabs = computed(() => [
  { id: 'all' as FilterKind, label: 'All', count: allItems.value.length },
  {
    id: 'registry:ui' as FilterKind,
    label: 'UI Primitives',
    count: allItems.value.filter(i => i.type === 'registry:ui' || i.type === 'registry:component').length,
  },
  {
    id: 'registry:block' as FilterKind,
    label: 'Blocks',
    count: allItems.value.filter(i => i.type === 'registry:block').length,
  },
])

const filteredItems = computed(() => {
  const q = query.value.trim().toLowerCase()
  const list = allItems.value.filter((item) => {
    const matchesType = activeFilter.value === 'all'
      || item.type === activeFilter.value
      || (activeFilter.value === 'registry:ui' && item.type === 'registry:component')
    if (!matchesType)
      return false
    if (!q)
      return true
    return [
      item.name,
      item.title ?? '',
      item.description ?? '',
      ...(item.categories ?? []),
    ].some(field => field.toLowerCase().includes(q))
  })
  return props.limit > 0 ? list.slice(0, props.limit) : list
})

function formatTypeBadge(type: string) {
  if (type === 'registry:block')
    return 'Block'
  if (type === 'registry:ui')
    return 'UI'
  if (type === 'registry:hook')
    return 'Composable'
  return type.replace('registry:', '')
}

function getDocsUrl(item: RegistryItemEntry) {
  return withBase(ITEM_DOCS_ROUTES[item.name] ?? `/components/${item.name}`)
}

function getInstallCmd(item: RegistryItemEntry) {
  return dlxCommand(`add ducconit/shadcn-vue-registry/${item.name}`)
}

async function copyInstall(item: RegistryItemEntry) {
  if (typeof navigator === 'undefined')
    return
  try {
    await navigator.clipboard.writeText(getInstallCmd(item))
    copiedItem.value = item.name
    if (copyTimer)
      clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copiedItem.value = null
    }, 1800)
  }
  catch {
    copiedItem.value = null
  }
}

onBeforeUnmount(() => {
  if (copyTimer)
    clearTimeout(copyTimer)
})
</script>

<template>
  <div class="vp-raw flex flex-col gap-5">
    <!-- Filter & Search Bar -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div
        class="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg border border-border bg-muted/40 p-1"
        role="tablist"
        aria-label="Filter registry items by type"
      >
        <button
          v-for="tab in filterTabs"
          :key="tab.id"
          type="button"
          role="tab"
          :aria-selected="activeFilter === tab.id"
          :class="[
            'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
            activeFilter === tab.id
              ? 'bg-background text-foreground shadow-xs'
              : 'text-muted-foreground hover:text-foreground',
          ]"
          @click="activeFilter = tab.id"
        >
          <span>{{ tab.label }}</span>
          <span class="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            {{ tab.count }}
          </span>
        </button>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <div
          class="inline-flex items-center gap-0.5 rounded-lg border border-border bg-muted/40 p-0.5"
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
              'rounded-md px-2 py-1 font-mono text-[11px] font-medium transition-colors',
              manager === pm
                ? 'bg-background text-foreground shadow-xs'
                : 'text-muted-foreground hover:text-foreground',
            ]"
            @click="setManager(pm)"
          >
            {{ pm }}
          </button>
        </div>

        <div v-if="props.searchable" class="relative w-full sm:w-64">
          <HugeiconsIcon
            :icon="Search01Icon"
            :stroke-width="2"
            class="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            v-model="query"
            type="search"
            placeholder="Search components, blocks..."
            aria-label="Search registry items"
            class="h-9 w-full rounded-lg border border-border bg-background pr-3 pl-9 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-ring"
          >
        </div>
      </div>
    </div>

    <!-- Catalog Grid -->
    <div v-if="filteredItems.length" class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <article
        v-for="item in filteredItems"
        :key="item.name"
        class="group flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-5 text-card-foreground transition-colors hover:border-foreground/25"
      >
        <div class="flex flex-col gap-3">
          <div class="flex items-start justify-between gap-3">
            <div class="flex flex-col gap-1">
              <div class="flex items-center gap-2">
                <h3 class="m-0 text-base font-semibold tracking-tight text-foreground">
                  {{ item.title ?? item.name }}
                </h3>
                <span class="rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                  {{ formatTypeBadge(item.type) }}
                </span>
              </div>
              <code class="font-mono text-xs text-muted-foreground">
                @ducconit/{{ item.name }}
              </code>
            </div>

            <a
              :href="getDocsUrl(item)"
              class="inline-flex shrink-0 items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground no-underline transition-colors hover:bg-accent"
            >
              <span>Preview</span>
              <HugeiconsIcon :icon="ArrowRight01Icon" :stroke-width="2" class="size-3.5" />
            </a>
          </div>

          <p class="m-0 text-sm leading-relaxed text-muted-foreground">
            {{ item.description }}
          </p>

          <div v-if="item.categories?.length" class="flex flex-wrap gap-1.5">
            <span
              v-for="cat in item.categories"
              :key="cat"
              class="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
            >
              {{ cat }}
            </span>
          </div>
        </div>

        <div class="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 py-2">
          <code class="truncate font-mono text-[11px] text-foreground">
            {{ getInstallCmd(item) }}
          </code>
          <button
            type="button"
            class="inline-flex shrink-0 items-center gap-1 rounded-md border border-border bg-background px-2 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-accent"
            :aria-label="`Copy install command for ${item.name}`"
            @click="copyInstall(item)"
          >
            <HugeiconsIcon
              :icon="copiedItem === item.name ? Tick02Icon : Copy01Icon"
              :stroke-width="2"
              class="size-3"
            />
            <span>{{ copiedItem === item.name ? 'Copied' : 'Copy' }}</span>
          </button>
        </div>
      </article>
    </div>

    <div
      v-else
      class="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground"
    >
      No registry items matched <strong>"{{ query }}"</strong>.
    </div>
  </div>
</template>
