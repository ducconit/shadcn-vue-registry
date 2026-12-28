<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PasswordGeneratorOptions } from './context'
import { RefreshIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import { InputGroupButton } from '@/components/ui/input-group'
import { cn } from '@/lib/utils'
import { usePasswordContext } from './context'

const props = withDefaults(defineProps<{
  options?: PasswordGeneratorOptions
  revealOnGenerate?: boolean
  label?: string
  class?: HTMLAttributes['class']
}>(), {
  revealOnGenerate: true,
  label: 'Generate strong password',
})

const emits = defineEmits<{
  (e: 'generate', value: string): void
}>()

const ctx = usePasswordContext('PasswordGenerate')

function handleGenerate() {
  const value = ctx.generatePassword(props.options, props.revealOnGenerate)
  emits('generate', value)
}
</script>

<template>
  <InputGroupButton
    data-slot="password-generate"
    type="button"
    size="icon-xs"
    :disabled="ctx.disabled.value"
    :aria-label="props.label"
    :title="props.label"
    :class="cn(props.class)"
    @click="handleGenerate"
  >
    <slot name="icon">
      <HugeiconsIcon :icon="RefreshIcon" :stroke-width="2" />
    </slot>
  </InputGroupButton>
</template>
