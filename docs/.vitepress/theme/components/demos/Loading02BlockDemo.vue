<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Button } from '@/components/ui/button'
import { LoadingProgress } from '@/registry/default/blocks/loading-02'

const progress = ref(0)
let timer: ReturnType<typeof setInterval> | undefined

const statusText = computed(() => {
  if (progress.value < 30)
    return 'Connecting to workspace...'
  if (progress.value < 70)
    return 'Fetching modules and settings...'
  if (progress.value < 100)
    return 'Finalizing interface...'
  return 'Ready to launch.'
})

function start() {
  if (timer)
    clearInterval(timer)
  progress.value = 0
  timer = setInterval(() => {
    if (progress.value >= 100) {
      if (timer)
        clearInterval(timer)
      return
    }
    progress.value = Math.min(100, progress.value + 4)
  }, 120)
}

onMounted(() => {
  start()
})

onBeforeUnmount(() => {
  if (timer)
    clearInterval(timer)
})
</script>

<template>
  <div class="relative min-h-[540px] w-full">
    <LoadingProgress
      :fullscreen="false"
      :progress="progress"
      :message="statusText"
      class="min-h-[540px]"
    />
    <Button
      v-if="progress >= 100"
      variant="outline"
      size="sm"
      class="absolute top-4 right-4"
      @click="start"
    >
      Replay
    </Button>
  </div>
</template>
