<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Cancel01Icon, Loading03Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import { computed } from 'vue'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export type LoadingStepStatus = 'pending' | 'active' | 'done' | 'error'

export interface LoadingStep {
  id: string
  label: string
  detail?: string
  status: LoadingStepStatus
}

const props = withDefaults(defineProps<{
  title?: string
  description?: string
  steps: LoadingStep[]
  fullscreen?: boolean
  class?: HTMLAttributes['class']
}>(), {
  title: 'Initializing workspace',
  description: 'Please wait while we prepare your environment.',
  fullscreen: true,
})

const emits = defineEmits<{
  (e: 'retry'): void
}>()

const doneCount = computed(() => props.steps.filter(s => s.status === 'done').length)
const hasError = computed(() => props.steps.some(s => s.status === 'error'))
const percentage = computed(() =>
  props.steps.length ? Math.round((doneCount.value / props.steps.length) * 100) : 0,
)
</script>

<template>
  <div
    data-slot="loading-steps"
    role="status"
    aria-live="polite"
    :aria-busy="!hasError && doneCount < props.steps.length"
    :class="cn(
      'flex flex-col items-center justify-center bg-background px-4 py-8 text-foreground',
      props.fullscreen ? 'fixed inset-0 z-50 min-h-svh w-full' : 'min-h-[540px] w-full',
      props.class,
    )"
  >
    <div class="flex w-full max-w-md flex-col gap-5 rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div class="flex items-start justify-between gap-3">
        <div class="flex flex-col gap-1">
          <h2 class="m-0 text-base font-semibold tracking-tight text-foreground">
            {{ props.title }}
          </h2>
          <p class="m-0 text-xs leading-relaxed text-muted-foreground">
            {{ props.description }}
          </p>
        </div>
        <span class="shrink-0 rounded-md border border-border bg-muted/60 px-2 py-0.5 font-mono text-xs font-medium tabular-nums text-foreground">
          {{ doneCount }}/{{ props.steps.length }}
        </span>
      </div>

      <div
        role="progressbar"
        :aria-valuenow="percentage"
        aria-valuemin="0"
        aria-valuemax="100"
        :aria-label="props.title"
        class="h-1.5 w-full overflow-hidden rounded-full bg-muted"
      >
        <div
          class="h-full rounded-full transition-[width] duration-300 ease-out"
          :class="hasError ? 'bg-destructive' : 'bg-primary'"
          :style="{ width: `${percentage}%` }"
        />
      </div>

      <ul class="m-0 flex list-none flex-col gap-2.5 p-0">
        <li
          v-for="step in props.steps"
          :key="step.id"
          class="flex items-start gap-3 rounded-lg border border-transparent px-2 py-1.5 transition-colors"
          :class="step.status === 'active' ? 'border-border bg-muted/40' : ''"
        >
          <span
            class="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full"
            :class="[
              step.status === 'done' ? 'bg-primary text-primary-foreground' : '',
              step.status === 'active' ? 'text-foreground' : '',
              step.status === 'error' ? 'bg-destructive/15 text-destructive' : '',
              step.status === 'pending' ? 'border border-border bg-background' : '',
            ]"
            aria-hidden="true"
          >
            <HugeiconsIcon
              v-if="step.status === 'done'"
              :icon="Tick02Icon"
              :stroke-width="2.5"
              class="size-3"
            />
            <HugeiconsIcon
              v-else-if="step.status === 'active'"
              :icon="Loading03Icon"
              :stroke-width="2"
              class="size-4 animate-spin motion-reduce:animate-none"
            />
            <HugeiconsIcon
              v-else-if="step.status === 'error'"
              :icon="Cancel01Icon"
              :stroke-width="2.5"
              class="size-3"
            />
          </span>

          <div class="flex min-w-0 flex-1 flex-col gap-0.5">
            <span
              class="text-sm font-medium leading-tight"
              :class="[
                step.status === 'pending' ? 'text-muted-foreground' : 'text-foreground',
                step.status === 'error' ? 'text-destructive' : '',
              ]"
            >
              {{ step.label }}
            </span>
            <span v-if="step.detail" class="text-xs text-muted-foreground">
              {{ step.detail }}
            </span>
          </div>
        </li>
      </ul>

      <div v-if="hasError" class="flex justify-end border-t border-border pt-4">
        <Button variant="outline" size="sm" @click="emits('retry')">
          Retry
        </Button>
      </div>
    </div>
  </div>
</template>
