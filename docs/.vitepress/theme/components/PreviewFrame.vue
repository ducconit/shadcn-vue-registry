<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { DEMO_REGISTRY } from './demos/registry'

const demoId = ref('')
const containerRef = ref<HTMLElement | null>(null)
const ready = ref(false)

const currentDemo = computed(() => DEMO_REGISTRY[demoId.value] ?? null)

let resizeObserver: ResizeObserver | null = null

function applyDarkMode(isDark: boolean) {
  if (typeof document === 'undefined')
    return
  document.documentElement.classList.toggle('dark', isDark)
}

function detectInitialTheme(): boolean {
  if (typeof window === 'undefined')
    return false
  try {
    if (window.parent && window.parent !== window) {
      return window.parent.document.documentElement.classList.contains('dark')
    }
  }
  catch {
    // Ignore cross-origin parent access
  }
  const saved = window.localStorage.getItem('vitepress-theme-appearance')
  if (saved === 'dark')
    return true
  if (saved === 'light')
    return false
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
}

function postHeight() {
  if (typeof window === 'undefined' || !containerRef.value || !demoId.value)
    return
  const height = Math.ceil(containerRef.value.getBoundingClientRect().height)
  window.parent?.postMessage(
    {
      type: 'registry-preview-height',
      demo: demoId.value,
      height,
    },
    '*',
  )
}

function handleMessage(event: MessageEvent) {
  if (!event.data || typeof event.data !== 'object')
    return
  if (event.data.type === 'registry-preview-theme') {
    applyDarkMode(Boolean(event.data.dark))
  }
  else if (event.data.type === 'registry-preview-request-height') {
    postHeight()
  }
}

onMounted(() => {
  const params = new URLSearchParams(window.location.search)
  demoId.value = params.get('demo') ?? ''
  applyDarkMode(detectInitialTheme())
  ready.value = true

  window.addEventListener('message', handleMessage)
  window.addEventListener('resize', postHeight)

  if (typeof ResizeObserver !== 'undefined' && containerRef.value) {
    resizeObserver = new ResizeObserver(() => {
      postHeight()
    })
    resizeObserver.observe(containerRef.value)
  }

  requestAnimationFrame(postHeight)
  setTimeout(postHeight, 120)
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('message', handleMessage)
    window.removeEventListener('resize', postHeight)
  }
  resizeObserver?.disconnect()
})
</script>

<template>
  <div
    ref="containerRef"
    :class="currentDemo?.fullBleed
      ? 'min-h-[680px] w-full bg-background text-foreground'
      : 'flex min-h-[160px] w-full items-center justify-center bg-background p-4 text-foreground sm:p-6'"
  >
    <template v-if="ready">
      <component :is="currentDemo.component" v-if="currentDemo" />
      <div
        v-else
        class="rounded-lg border border-dashed px-4 py-6 text-center text-sm text-muted-foreground"
      >
        Unknown preview demo: <code>{{ demoId || '(empty)' }}</code>
      </div>
    </template>
  </div>
</template>
