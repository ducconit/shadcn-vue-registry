<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { computed } from 'vue'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group'
import { cn } from '@/lib/utils'
import { usePasswordContext } from './context'
import PasswordToggle from './PasswordToggle.vue'

const props = withDefaults(defineProps<{
  id?: string
  name?: string
  placeholder?: string
  autocomplete?: string
  required?: boolean
  readonly?: boolean
  disabled?: boolean
  ariaInvalid?: boolean
  class?: HTMLAttributes['class']
  inputClass?: HTMLAttributes['class']
}>(), {
  autocomplete: 'current-password',
  required: false,
  readonly: false,
  disabled: false,
  ariaInvalid: undefined,
})

const ctx = usePasswordContext('PasswordInput')

const isDisabled = computed(() => props.disabled || ctx.disabled.value)
const isInvalid = computed(() => props.ariaInvalid ?? ctx.invalid.value)
</script>

<template>
  <InputGroup data-slot="password-input" :class="cn('w-full', props.class)">
    <InputGroupAddon v-if="$slots.prefix" align="inline-start">
      <slot name="prefix" />
    </InputGroupAddon>

    <InputGroupInput
      :id="props.id"
      v-model="ctx.modelValue.value"
      :name="props.name"
      :type="ctx.visible.value ? 'text' : 'password'"
      :placeholder="props.placeholder"
      :autocomplete="props.autocomplete"
      :required="props.required"
      :readonly="props.readonly"
      :disabled="isDisabled"
      :aria-invalid="isInvalid || undefined"
      :class="cn('font-sans', props.inputClass)"
    />

    <InputGroupAddon align="inline-end">
      <slot>
        <PasswordToggle />
      </slot>
    </InputGroupAddon>
  </InputGroup>
</template>
