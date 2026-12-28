<script setup lang="ts">
import { FullScreenIcon, MinimizeScreenIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { Button } from '@/components/ui/button'

const isFullscreen = ref(false)

function syncFullscreenState() {
  if (typeof document === 'undefined')
    return
  isFullscreen.value = Boolean(document.fullscreenElement)
}

async function toggleFullscreen() {
  if (typeof document === 'undefined')
    return
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen()
    }
    else if (document.documentElement.requestFullscreen) {
      await document.documentElement.requestFullscreen()
    }
  }
  catch {
    // Fullscreen can be blocked by sandboxed iframes or browser policies
  }
}

onMounted(() => {
  syncFullscreenState()
  document.addEventListener('fullscreenchange', syncFullscreenState)
})

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('fullscreenchange', syncFullscreenState)
  }
})
</script>

<template>
  <Button
    variant="ghost"
    size="icon"
    class="size-8"
    :title="isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'"
    :aria-label="isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'"
    :aria-pressed="isFullscreen"
    @click="toggleFullscreen"
  >
    <HugeiconsIcon
      :icon="isFullscreen ? MinimizeScreenIcon : FullScreenIcon"
      :stroke-width="2"
    />
  </Button>
</template>
