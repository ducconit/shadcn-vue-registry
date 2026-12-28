<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Copy01Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import { InputGroupButton } from '@/components/ui/input-group'
import { cn } from '@/lib/utils'
import { usePasswordContext } from './context'

const props = withDefaults(defineProps<{
  copyLabel?: string
  copiedLabel?: string
  class?: HTMLAttributes['class']
}>(), {
  copyLabel: 'Copy password',
  copiedLabel: 'Password copied',
})

const emits = defineEmits<{
  (e: 'copy', success: boolean): void
}>()

const ctx = usePasswordContext('PasswordCopy')

async function handleCopy() {
  const success = await ctx.copyPassword()
  emits('copy', success)
}
</script>

<template>
  <InputGroupButton
    data-slot="password-copy"
    type="button"
    size="icon-xs"
    :disabled="ctx.disabled.value || !ctx.modelValue.value"
    :aria-label="ctx.copied.value ? props.copiedLabel : props.copyLabel"
    :class="cn(props.class)"
    @click="handleCopy"
  >
    <slot v-if="ctx.copied.value" name="copied-icon">
      <HugeiconsIcon :icon="Tick02Icon" :stroke-width="2" class="text-password-strong" />
    </slot>
    <slot v-else name="copy-icon">
      <HugeiconsIcon :icon="Copy01Icon" :stroke-width="2" />
    </slot>
  </InputGroupButton>
</template>
