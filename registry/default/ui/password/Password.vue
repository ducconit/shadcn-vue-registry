<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PasswordGeneratorOptions, PasswordRequirement } from './context'
import { useVModel } from '@vueuse/core'
import { computed, onBeforeUnmount, provide, ref } from 'vue'
import { cn } from '@/lib/utils'
import {
  DEFAULT_PASSWORD_REQUIREMENTS,
  evaluatePasswordStrength,
  generateSecurePassword,
  PASSWORD_CONTEXT_KEY,
} from './context'

const props = withDefaults(defineProps<{
  modelValue?: string
  defaultValue?: string
  visible?: boolean
  defaultVisible?: boolean
  disabled?: boolean
  invalid?: boolean
  requirements?: PasswordRequirement[]
  class?: HTMLAttributes['class']
}>(), {
  defaultValue: '',
  defaultVisible: false,
  disabled: false,
  invalid: false,
})

const emits = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'update:visible', value: boolean): void
}>()

const rawModelValue = useVModel(props, 'modelValue', emits, {
  passive: true,
  defaultValue: props.defaultValue,
})

const rawVisible = useVModel(props, 'visible', emits, {
  passive: true,
  defaultValue: props.defaultVisible,
})

const modelValue = computed<string>({
  get: () => rawModelValue.value ?? '',
  set: (value) => {
    rawModelValue.value = value
  },
})

const visible = computed<boolean>({
  get: () => rawVisible.value ?? false,
  set: (value) => {
    rawVisible.value = value
  },
})

const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | undefined

const disabled = computed(() => props.disabled)
const invalid = computed(() => props.invalid)

const strength = computed(() =>
  evaluatePasswordStrength(
    modelValue.value ?? '',
    props.requirements ?? DEFAULT_PASSWORD_REQUIREMENTS,
  ),
)

const requirements = computed(() => strength.value.results)

function toggleVisibility() {
  if (disabled.value)
    return
  visible.value = !visible.value
}

async function copyPassword(): Promise<boolean> {
  const value = modelValue.value ?? ''
  if (!value || disabled.value)
    return false

  let success = false

  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value)
      success = true
    }
    catch {
      success = false
    }
  }

  if (!success && typeof document !== 'undefined') {
    const textarea = document.createElement('textarea')
    textarea.value = value
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    try {
      success = document.execCommand('copy')
    }
    catch {
      success = false
    }
    document.body.removeChild(textarea)
  }

  if (success) {
    copied.value = true
    if (copyTimer)
      clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copied.value = false
    }, 1800)
  }

  return success
}

function generatePassword(options?: PasswordGeneratorOptions, reveal = true): string {
  const nextPassword = generateSecurePassword(options)
  modelValue.value = nextPassword
  if (reveal)
    visible.value = true
  return nextPassword
}

onBeforeUnmount(() => {
  if (copyTimer)
    clearTimeout(copyTimer)
})

provide(PASSWORD_CONTEXT_KEY, {
  modelValue,
  visible,
  disabled,
  invalid,
  copied,
  requirements,
  strength,
  toggleVisibility,
  copyPassword,
  generatePassword,
})
</script>

<template>
  <div
    data-slot="password"
    :data-disabled="disabled || undefined"
    :data-invalid="invalid || undefined"
    :class="cn('flex flex-col gap-2', props.class)"
  >
    <slot :visible="visible" :strength="strength" :copied="copied" />
  </div>
</template>
