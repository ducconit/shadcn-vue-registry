<script setup lang="ts">
import type { BlockFileEntry } from './demos/blocks'
import {
  CommandLineIcon,
  ComputerIcon,
  Copy01Icon,
  File02Icon,
  Folder01Icon,
  FullScreenIcon,
  RefreshIcon,
  SmartPhone01Icon,
  Tablet01Icon,
  Tick02Icon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import { withBase } from 'vitepress'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { usePackageManager } from '../composables/usePackageManager'
import { BLOCKS_BY_NAME } from './demos/blocks'

type ViewTab = 'preview' | 'code'
type ViewportMode = 'desktop' | 'tablet' | 'mobile'

const props = withDefaults(defineProps<{
  block: string
  defaultViewport?: ViewportMode
}>(), {
  defaultViewport: 'desktop',
})

const { manager, managers, setManager, dlxCommand } = usePackageManager()
const entry = computed(() => BLOCKS_BY_NAME[props.block])
const viewTab = ref<ViewTab>('preview')
const viewport = ref<ViewportMode>(props.defaultViewport)
const customWidthPx = ref<number | null>(null)
const isResizing = ref(false)
const reloadKey = ref(0)
const iframeRef = ref<HTMLIFrameElement | null>(null)
const canvasRef = ref<HTMLElement | null>(null)
const iframeHeight = ref<number>(entry.value?.minHeight ?? 520)

const activeFilePath = ref<string>(entry.value?.files[0]?.path ?? '')
const copiedCli = ref(false)
const copiedFile = ref(false)

let themeObserver: MutationObserver | null = null
let cliTimer: ReturnType<typeof setTimeout> | undefined
let fileTimer: ReturnType<typeof setTimeout> | undefined
let dragStartX = 0
let dragStartWidth = 0

const viewports: { id: ViewportMode, label: string, width: string, icon: typeof ComputerIcon }[] = [
  { id: 'desktop', label: 'Desktop (100%)', width: '100%', icon: ComputerIcon },
  { id: 'tablet', label: 'Tablet (768px)', width: '768px', icon: Tablet01Icon },
  { id: 'mobile', label: 'Mobile (375px)', width: '375px', icon: SmartPhone01Icon },
]

const cliCommand = computed(() =>
  dlxCommand(`add ducconit/shadcn-vue-registry/${props.block}`),
)

const previewUrl = computed(() =>
  withBase(`/preview.html?demo=${encodeURIComponent(entry.value?.demo ?? props.block)}`),
)

const frameWidthStyle = computed(() => {
  if (customWidthPx.value !== null)
    return `${customWidthPx.value}px`
  if (viewport.value === 'mobile')
    return '375px'
  if (viewport.value === 'tablet')
    return '768px'
  return '100%'
})

const isConstrained = computed(() => customWidthPx.value !== null || viewport.value !== 'desktop')

const groupedFiles = computed(() => {
  const groups = new Map<string, BlockFileEntry[]>()
  for (const file of entry.value?.files ?? []) {
    const existing = groups.get(file.folder) ?? []
    existing.push(file)
    groups.set(file.folder, existing)
  }
  return Array.from(groups.entries()).map(([folder, files]) => ({ folder, files }))
})

const activeFile = computed(() =>
  entry.value?.files.find(f => f.path === activeFilePath.value) ?? entry.value?.files[0] ?? null,
)

const activeFileLines = computed(() =>
  (activeFile.value?.content ?? '').replace(/\n$/, '').split('\n'),
)

function syncThemeToIframe() {
  if (typeof document === 'undefined' || !iframeRef.value?.contentWindow)
    return
  const isDark = document.documentElement.classList.contains('dark')
  iframeRef.value.contentWindow.postMessage(
    {
      type: 'registry-preview-theme',
      dark: isDark,
    },
    '*',
  )
}

function requestIframeHeight() {
  iframeRef.value?.contentWindow?.postMessage(
    {
      type: 'registry-preview-request-height',
    },
    '*',
  )
}

function handleIframeLoad() {
  syncThemeToIframe()
  requestIframeHeight()
}

function handleMessage(event: MessageEvent) {
  if (!event.data || typeof event.data !== 'object')
    return
  const demoId = entry.value?.demo ?? props.block
  if (event.data.type === 'registry-preview-height' && event.data.demo === demoId) {
    const nextHeight = Number(event.data.height)
    const min = entry.value?.minHeight ?? 420
    if (Number.isFinite(nextHeight) && nextHeight > 0) {
      iframeHeight.value = Math.max(min, Math.ceil(nextHeight))
    }
  }
}

function selectViewport(next: ViewportMode) {
  viewport.value = next
  customWidthPx.value = null
  viewTab.value = 'preview'
  setTimeout(requestIframeHeight, 240)
}

function refreshPreview() {
  reloadKey.value += 1
  viewTab.value = 'preview'
}

function startResize(event: MouseEvent) {
  if (!canvasRef.value)
    return
  event.preventDefault()
  const maxWidth = canvasRef.value.getBoundingClientRect().width
  const currentWidth = customWidthPx.value
    ?? (viewport.value === 'mobile' ? 375 : viewport.value === 'tablet' ? 768 : maxWidth)

  isResizing.value = true
  dragStartX = event.clientX
  dragStartWidth = currentWidth

  window.addEventListener('mousemove', onResizeMove)
  window.addEventListener('mouseup', stopResize)
}

function onResizeMove(event: MouseEvent) {
  if (!isResizing.value || !canvasRef.value)
    return
  const maxWidth = Math.floor(canvasRef.value.getBoundingClientRect().width)
  // Multiply delta by 2 because the frame is horizontally centered
  const delta = (event.clientX - dragStartX) * 2
  const next = Math.max(320, Math.min(maxWidth, Math.round(dragStartWidth + delta)))
  customWidthPx.value = next
}

function stopResize() {
  isResizing.value = false
  window.removeEventListener('mousemove', onResizeMove)
  window.removeEventListener('mouseup', stopResize)
  requestIframeHeight()
}

async function copyCli() {
  if (typeof navigator === 'undefined')
    return
  try {
    await navigator.clipboard.writeText(cliCommand.value)
    copiedCli.value = true
    if (cliTimer)
      clearTimeout(cliTimer)
    cliTimer = setTimeout(() => {
      copiedCli.value = false
    }, 1800)
  }
  catch {
    copiedCli.value = false
  }
}

async function copyActiveFile() {
  const content = activeFile.value?.content ?? ''
  if (!content || typeof navigator === 'undefined')
    return
  try {
    await navigator.clipboard.writeText(content)
    copiedFile.value = true
    if (fileTimer)
      clearTimeout(fileTimer)
    fileTimer = setTimeout(() => {
      copiedFile.value = false
    }, 1800)
  }
  catch {
    copiedFile.value = false
  }
}

onMounted(() => {
  window.addEventListener('message', handleMessage)
  themeObserver = new MutationObserver(() => {
    syncThemeToIframe()
  })
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  })
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('message', handleMessage)
    window.removeEventListener('mousemove', onResizeMove)
    window.removeEventListener('mouseup', stopResize)
  }
  themeObserver?.disconnect()
  if (cliTimer)
    clearTimeout(cliTimer)
  if (fileTimer)
    clearTimeout(fileTimer)
})
</script>

<template>
  <section v-if="entry" class="vp-raw my-6 flex flex-col gap-3">
    <!-- External Top Toolbar (matching shadcn-vue Blocks Viewer) -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <!-- Left: Preview/Code switcher + description -->
      <div class="flex min-w-0 items-center gap-3">
        <div
          class="inline-flex shrink-0 items-center rounded-lg border border-border bg-muted/50 p-0.5"
          role="tablist"
          aria-label="Block view mode"
        >
          <button
            type="button"
            role="tab"
            :aria-selected="viewTab === 'preview'"
            :class="[
              'rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
              viewTab === 'preview'
                ? 'bg-background text-foreground shadow-xs'
                : 'text-muted-foreground hover:text-foreground',
            ]"
            @click="viewTab = 'preview'"
          >
            Preview
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="viewTab === 'code'"
            :class="[
              'rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
              viewTab === 'code'
                ? 'bg-background text-foreground shadow-xs'
                : 'text-muted-foreground hover:text-foreground',
            ]"
            @click="viewTab = 'code'"
          >
            Code
          </button>
        </div>

        <span class="hidden h-4 w-px bg-border md:block" aria-hidden="true" />

        <p class="m-0 hidden max-w-md truncate text-sm font-medium text-foreground/90 md:block">
          {{ entry.description }}
        </p>
      </div>

      <!-- Right: Device icons + Fullscreen + Refresh + CLI Copy button -->
      <div class="flex flex-wrap items-center gap-2">
        <div
          class="inline-flex items-center gap-0.5 rounded-lg border border-border bg-background p-0.5"
          role="group"
          aria-label="Viewport controls"
        >
          <button
            v-for="vp in viewports"
            :key="vp.id"
            type="button"
            :title="vp.label"
            :aria-label="vp.label"
            :aria-pressed="customWidthPx === null && viewport === vp.id"
            :class="[
              'inline-flex size-7 items-center justify-center rounded-md transition-colors',
              customWidthPx === null && viewport === vp.id
                ? 'bg-accent text-accent-foreground'
                : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground',
            ]"
            @click="selectViewport(vp.id)"
          >
            <HugeiconsIcon :icon="vp.icon" :stroke-width="2" class="size-3.5" />
          </button>

          <span class="mx-0.5 h-4 w-px bg-border" aria-hidden="true" />

          <a
            :href="previewUrl"
            target="_blank"
            rel="noopener noreferrer"
            title="Open fullscreen preview"
            aria-label="Open fullscreen preview"
            class="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground no-underline transition-colors hover:bg-muted/60 hover:text-foreground"
          >
            <HugeiconsIcon :icon="FullScreenIcon" :stroke-width="2" class="size-3.5" />
          </a>

          <button
            type="button"
            title="Reload preview"
            aria-label="Reload preview"
            class="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
            @click="refreshPreview"
          >
            <HugeiconsIcon :icon="RefreshIcon" :stroke-width="2" class="size-3.5" />
          </button>
        </div>

        <span class="hidden h-4 w-px bg-border sm:block" aria-hidden="true" />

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

        <button
          type="button"
          class="inline-flex h-8 max-w-full items-center gap-2 rounded-lg border border-border bg-card px-3 font-mono text-xs text-foreground transition-colors hover:bg-accent"
          :title="`Copy: ${cliCommand}`"
          :aria-label="copiedCli ? 'Install command copied' : `Copy ${cliCommand}`"
          @click="copyCli"
        >
          <HugeiconsIcon
            :icon="copiedCli ? Tick02Icon : CommandLineIcon"
            :stroke-width="2"
            :class="['size-3.5 shrink-0', copiedCli ? 'text-password-strong' : 'text-muted-foreground']"
          />
          <span class="truncate">{{ copiedCli ? 'Copied command!' : cliCommand }}</span>
        </button>
      </div>
    </div>

    <!-- Main Viewer Frame -->
    <div class="overflow-hidden rounded-xl border border-border bg-muted/30">
      <!-- Preview Mode -->
      <div
        v-show="viewTab === 'preview'"
        ref="canvasRef"
        class="preview-canvas-grid relative flex w-full justify-center overflow-x-auto"
      >
        <div
          :class="[
            'relative max-w-full bg-background',
            isResizing ? '' : 'transition-[width] duration-200',
            isConstrained ? 'border-x border-border shadow-xs' : '',
          ]"
          :style="{ width: frameWidthStyle }"
        >
          <iframe
            :key="reloadKey"
            ref="iframeRef"
            :src="previewUrl"
            :title="entry.title"
            :class="[
              'block w-full border-0 bg-background',
              isResizing ? 'pointer-events-none' : 'transition-[height] duration-150',
            ]"
            :style="{ height: `${iframeHeight}px` }"
            @load="handleIframeLoad"
          />

          <!-- Drag-to-resize handle on right edge (desktop only) -->
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="Drag to resize preview width"
            class="absolute top-1/2 -right-2 hidden h-12 w-3 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-border bg-background/90 shadow-xs transition-colors hover:bg-accent lg:flex"
            @mousedown="startResize"
          >
            <span class="h-5 w-0.5 rounded-full bg-muted-foreground/60" />
          </div>
        </div>
      </div>

      <!-- Code Mode (2-Pane File Tree + Line-Numbered Viewer) -->
      <div
        v-if="viewTab === 'code'"
        class="grid min-h-[540px] max-h-[680px] grid-cols-1 bg-card md:grid-cols-[260px_1fr]"
      >
        <!-- Left File Explorer -->
        <aside class="overflow-y-auto border-b border-border bg-muted/20 p-2 md:border-r md:border-b-0">
          <div v-for="group in groupedFiles" :key="group.folder" class="mb-3 last:mb-0">
            <div class="flex items-center gap-1.5 px-2 py-1.5 text-[11px] font-medium text-muted-foreground">
              <HugeiconsIcon :icon="Folder01Icon" :stroke-width="2" class="size-3.5 shrink-0" />
              <span class="truncate">{{ group.folder }}</span>
            </div>
            <div class="flex flex-col gap-0.5 pl-2">
              <button
                v-for="file in group.files"
                :key="file.path"
                type="button"
                :class="[
                  'flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs transition-colors',
                  activeFile?.path === file.path
                    ? 'bg-accent font-medium text-accent-foreground'
                    : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground',
                ]"
                @click="activeFilePath = file.path"
              >
                <HugeiconsIcon :icon="File02Icon" :stroke-width="2" class="size-3.5 shrink-0" />
                <span class="truncate">{{ file.name }}</span>
              </button>
            </div>
          </div>
        </aside>

        <!-- Right Code Viewer -->
        <div class="flex min-w-0 flex-col overflow-hidden bg-background">
          <div class="flex items-center justify-between gap-2 border-b border-border bg-muted/30 px-4 py-2">
            <code class="truncate font-mono text-xs text-muted-foreground">
              {{ activeFile?.path }}
            </code>
            <button
              type="button"
              class="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-accent"
              @click="copyActiveFile"
            >
              <HugeiconsIcon
                :icon="copiedFile ? Tick02Icon : Copy01Icon"
                :stroke-width="2"
                class="size-3.5"
              />
              <span>{{ copiedFile ? 'Copied' : 'Copy' }}</span>
            </button>
          </div>

          <div class="flex-1 overflow-auto p-4 font-mono text-xs leading-6">
            <table class="w-full border-collapse">
              <tbody>
                <tr v-for="(line, idx) in activeFileLines" :key="idx">
                  <td class="w-10 select-none pr-4 text-right align-top text-muted-foreground/60">
                    {{ idx + 1 }}
                  </td>
                  <td class="whitespace-pre text-foreground">{{ line || ' ' }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
