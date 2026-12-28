<script setup lang="ts">
import {
  CodeIcon,
  ComputerIcon,
  Copy01Icon,
  SmartPhone01Icon,
  Tablet01Icon,
  Tick02Icon,
  ViewIcon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import { withBase } from 'vitepress'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { DEMO_REGISTRY } from './demos/registry'

type ViewportMode = 'mobile' | 'tablet' | 'desktop'
type TabMode = 'preview' | 'code'

const props = withDefaults(defineProps<{
  demo: string
  defaultViewport?: ViewportMode
}>(), {
  defaultViewport: 'desktop',
})

const viewports: { id: ViewportMode, label: string, width: string, badge: string, icon: typeof ComputerIcon }[] = [
  { id: 'mobile', label: 'Mobile', width: '375px', badge: '375px', icon: SmartPhone01Icon },
  { id: 'tablet', label: 'Tablet', width: '768px', badge: '768px', icon: Tablet01Icon },
  { id: 'desktop', label: 'Desktop', width: '100%', badge: '100%', icon: ComputerIcon },
]

const activeTab = ref<TabMode>('preview')
const viewport = ref<ViewportMode>(props.defaultViewport)
const iframeRef = ref<HTMLIFrameElement | null>(null)
const copied = ref(false)
const iframeHeight = ref<number>(DEMO_REGISTRY[props.demo]?.minHeight ?? 240)

let themeObserver: MutationObserver | null = null
let copyTimer: ReturnType<typeof setTimeout> | undefined

const demoMeta = computed(() => DEMO_REGISTRY[props.demo])
const activeViewport = computed(() => viewports.find(v => v.id === viewport.value) ?? viewports[2]!)
const previewUrl = computed(() => withBase(`/preview.html?demo=${encodeURIComponent(props.demo)}`))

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
  if (event.data.type === 'registry-preview-height' && event.data.demo === props.demo) {
    const nextHeight = Number(event.data.height)
    const min = demoMeta.value?.minHeight ?? 160
    if (Number.isFinite(nextHeight) && nextHeight > 0) {
      iframeHeight.value = Math.max(min, Math.ceil(nextHeight))
    }
  }
}

async function copyCode() {
  const code = demoMeta.value?.rawCode ?? ''
  if (!code || typeof navigator === 'undefined')
    return
  try {
    await navigator.clipboard.writeText(code)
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

function setViewport(next: ViewportMode) {
  viewport.value = next
  activeTab.value = 'preview'
  setTimeout(requestIframeHeight, 240)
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
  }
  themeObserver?.disconnect()
  if (copyTimer)
    clearTimeout(copyTimer)
})
</script>

<template>
  <div class="vp-raw my-6 overflow-hidden rounded-xl border bg-background text-foreground">
    <!-- Toolbar -->
    <div class="flex flex-wrap items-center justify-between gap-2 border-b bg-muted/40 px-3 py-2">
      <!-- Preview / Code switcher -->
      <div class="inline-flex items-center gap-1 rounded-lg border bg-background p-0.5">
        <button
          type="button"
          :class="[
            'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
            activeTab === 'preview'
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground',
          ]"
          @click="activeTab = 'preview'"
        >
          <HugeiconsIcon :icon="ViewIcon" :stroke-width="2" class="size-3.5" />
          <span>Preview</span>
        </button>
        <button
          type="button"
          :class="[
            'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
            activeTab === 'code'
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground',
          ]"
          @click="activeTab = 'code'"
        >
          <HugeiconsIcon :icon="CodeIcon" :stroke-width="2" class="size-3.5" />
          <span>Code</span>
        </button>
      </div>

      <!-- 3-Device Viewport Switcher -->
      <div class="flex items-center gap-2">
        <div
          class="inline-flex items-center gap-1 rounded-lg border bg-background p-0.5"
          role="group"
          aria-label="Preview viewport size"
        >
          <button
            v-for="item in viewports"
            :key="item.id"
            type="button"
            :title="`${item.label} (${item.badge})`"
            :aria-label="`${item.label} viewport (${item.badge})`"
            :aria-pressed="viewport === item.id"
            :class="[
              'inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors',
              viewport === item.id
                ? 'bg-accent text-accent-foreground'
                : 'text-muted-foreground hover:text-foreground',
            ]"
            @click="setViewport(item.id)"
          >
            <HugeiconsIcon :icon="item.icon" :stroke-width="2" class="size-3.5" />
            <span class="hidden sm:inline">{{ item.label }}</span>
          </button>
        </div>

        <span class="hidden rounded-md border bg-background px-2 py-1 font-mono text-[11px] text-muted-foreground md:inline-block">
          {{ activeViewport.badge }}
        </span>

        <a
          :href="previewUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          Open
        </a>
      </div>
    </div>

    <!-- Preview Panel -->
    <div
      v-show="activeTab === 'preview'"
      class="preview-canvas-grid flex w-full justify-center overflow-x-auto p-3 sm:p-5"
    >
      <div
        class="max-w-full overflow-hidden rounded-lg border bg-background shadow-xs transition-[width] duration-200"
        :style="{ width: activeViewport.width }"
      >
        <iframe
          ref="iframeRef"
          :src="previewUrl"
          :title="demoMeta?.title ?? props.demo"
          class="block w-full border-0 bg-background transition-[height] duration-150"
          :style="{ height: `${iframeHeight}px` }"
          @load="handleIframeLoad"
        />
      </div>
    </div>

    <!-- Code Panel -->
    <div v-if="activeTab === 'code'" class="relative bg-muted/20">
      <button
        type="button"
        class="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-md border bg-background px-2.5 py-1 text-xs font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
        @click="copyCode"
      >
        <HugeiconsIcon :icon="copied ? Tick02Icon : Copy01Icon" :stroke-width="2" class="size-3.5" />
        <span>{{ copied ? 'Copied' : 'Copy' }}</span>
      </button>
      <pre class="m-0 overflow-x-auto p-4 pr-20 font-mono text-xs leading-6 text-foreground"><code>{{ demoMeta?.rawCode ?? '// Demo not found' }}</code></pre>
    </div>
  </div>
</template>
