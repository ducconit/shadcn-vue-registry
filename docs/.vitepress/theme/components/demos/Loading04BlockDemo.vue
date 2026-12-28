<script setup lang="ts">
import type { LoadingStep } from '@/registry/default/blocks/loading-04'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Button } from '@/components/ui/button'
import { LoadingSteps } from '@/registry/default/blocks/loading-04'

const baseSteps = [
  { id: 'auth', label: 'Verifying session', detail: 'Validating access token and permissions' },
  { id: 'prefs', label: 'Loading preferences', detail: 'Applying theme tokens and icon pack' },
  { id: 'modules', label: 'Syncing registry modules', detail: 'Checking latest component manifests' },
  { id: 'ready', label: 'Finishing up', detail: 'Mounting interactive workspace' },
]

const activeIndex = ref(0)
let timer: ReturnType<typeof setInterval> | undefined

const steps = computed<LoadingStep[]>(() =>
  baseSteps.map((item, idx) => ({
    ...item,
    status: idx < activeIndex.value ? 'done' : idx === activeIndex.value ? 'active' : 'pending',
  })),
)

function start() {
  if (timer)
    clearInterval(timer)
  activeIndex.value = 0
  timer = setInterval(() => {
    if (activeIndex.value >= baseSteps.length) {
      if (timer)
        clearInterval(timer)
      return
    }
    activeIndex.value += 1
  }, 1100)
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
    <LoadingSteps
      :fullscreen="false"
      :steps="steps"
      class="min-h-[540px]"
      @retry="start"
    />
    <Button
      v-if="activeIndex >= baseSteps.length"
      variant="outline"
      size="sm"
      class="absolute top-4 right-4"
      @click="start"
    >
      Replay
    </Button>
  </div>
</template>
