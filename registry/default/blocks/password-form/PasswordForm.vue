<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { LockPasswordIcon, Tick02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import { computed, ref } from 'vue'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import {
  DEFAULT_PASSWORD_REQUIREMENTS,
  evaluatePasswordStrength,
  Password,
  PasswordCopy,
  PasswordGenerate,
  PasswordInput,
  PasswordRequirements,
  PasswordStrength,
  PasswordToggle,
} from '@/components/ui/password'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'

const props = withDefaults(defineProps<{
  mode?: 'create' | 'change'
  title?: string
  description?: string
  class?: HTMLAttributes['class']
}>(), {
  mode: 'change',
})

const emits = defineEmits<{
  (e: 'submit', payload: { currentPassword?: string, newPassword: string }): void
}>()

const currentPassword = ref('')
const newPassword = ref('')
const confirmPassword = ref('')
const submitted = ref(false)
const successMessage = ref('')

const resolvedTitle = computed(() =>
  props.title ?? (props.mode === 'create' ? 'Create password' : 'Update password'),
)

const resolvedDescription = computed(() =>
  props.description ?? (
    props.mode === 'create'
      ? 'Set a strong password to protect your account.'
      : 'Choose a new password that meets all security requirements.'
  ),
)

const strength = computed(() =>
  evaluatePasswordStrength(newPassword.value, DEFAULT_PASSWORD_REQUIREMENTS),
)

const currentError = computed(() => {
  if (!submitted.value || props.mode !== 'change')
    return ''
  return currentPassword.value.trim() ? '' : 'Please enter your current password.'
})

const newPasswordError = computed(() => {
  if (!submitted.value)
    return ''
  if (!newPassword.value)
    return 'Please enter a new password.'
  if (strength.value.score < 3)
    return 'Please choose a stronger password (Good or Strong).'
  return ''
})

const confirmError = computed(() => {
  if (!submitted.value)
    return ''
  if (!confirmPassword.value)
    return 'Please confirm your new password.'
  if (confirmPassword.value !== newPassword.value)
    return 'Passwords do not match.'
  return ''
})

function handleSubmit() {
  submitted.value = true
  successMessage.value = ''

  if (currentError.value || newPasswordError.value || confirmError.value)
    return

  emits('submit', {
    ...(props.mode === 'change' ? { currentPassword: currentPassword.value } : {}),
    newPassword: newPassword.value,
  })

  successMessage.value = props.mode === 'create'
    ? 'Your password has been created.'
    : 'Your password has been updated.'
}

function handleReset() {
  currentPassword.value = ''
  newPassword.value = ''
  confirmPassword.value = ''
  submitted.value = false
  successMessage.value = ''
}

function handleGenerated(value: string) {
  confirmPassword.value = value
  successMessage.value = ''
}
</script>

<template>
  <Card :class="cn('w-full max-w-4xl overflow-hidden', props.class)">
    <form @submit.prevent="handleSubmit">
      <CardHeader class="border-b">
        <div class="flex items-start gap-3">
          <div class="flex size-9 shrink-0 items-center justify-center rounded-lg border bg-muted text-foreground">
            <HugeiconsIcon :icon="LockPasswordIcon" :stroke-width="2" class="size-4" />
          </div>
          <div class="flex flex-col gap-1">
            <CardTitle>{{ resolvedTitle }}</CardTitle>
            <CardDescription>{{ resolvedDescription }}</CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent class="p-0">
        <div class="grid grid-cols-1 lg:grid-cols-[1fr_280px]">
          <div class="p-4 sm:p-6">
            <FieldGroup>
              <Field v-if="props.mode === 'change'" :data-invalid="!!currentError || undefined">
                <FieldLabel for="password-form-current">Current password</FieldLabel>
                <Password v-model="currentPassword" :invalid="!!currentError">
                  <PasswordInput
                    id="password-form-current"
                    name="currentPassword"
                    autocomplete="current-password"
                    placeholder="Enter current password"
                  />
                </Password>
                <FieldError v-if="currentError">{{ currentError }}</FieldError>
              </Field>

              <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Field :data-invalid="!!newPasswordError || undefined">
                  <FieldLabel for="password-form-new">New password</FieldLabel>
                  <Password v-model="newPassword" :invalid="!!newPasswordError">
                    <PasswordInput
                      id="password-form-new"
                      name="newPassword"
                      autocomplete="new-password"
                      placeholder="Create a strong password"
                    >
                      <PasswordGenerate @generate="handleGenerated" />
                      <PasswordCopy />
                      <PasswordToggle />
                    </PasswordInput>
                    <PasswordStrength />
                  </Password>
                  <FieldDescription>
                    Use the refresh icon to generate a 16-character password.
                  </FieldDescription>
                  <FieldError v-if="newPasswordError">{{ newPasswordError }}</FieldError>
                </Field>

                <Field :data-invalid="!!confirmError || undefined">
                  <FieldLabel for="password-form-confirm">Confirm password</FieldLabel>
                  <Password v-model="confirmPassword" :invalid="!!confirmError">
                    <PasswordInput
                      id="password-form-confirm"
                      name="confirmPassword"
                      autocomplete="new-password"
                      placeholder="Re-enter new password"
                    />
                  </Password>
                  <FieldDescription>
                    Must match your new password exactly.
                  </FieldDescription>
                  <FieldError v-if="confirmError">{{ confirmError }}</FieldError>
                </Field>
              </div>
            </FieldGroup>

            <div
              v-if="successMessage"
              role="status"
              class="mt-4 flex items-center gap-2 rounded-lg border bg-muted/50 px-3 py-2 text-sm text-foreground"
            >
              <HugeiconsIcon :icon="Tick02Icon" :stroke-width="2" class="size-4 shrink-0 text-password-strong" />
              <span>{{ successMessage }}</span>
            </div>
          </div>

          <Separator class="lg:hidden" />

          <aside class="flex flex-col gap-4 bg-muted/30 p-4 sm:p-6 lg:border-l">
            <div class="flex flex-col gap-1">
              <h3 class="text-sm font-medium text-foreground">Security requirements</h3>
              <p class="text-xs text-muted-foreground">
                Your password is checked live as you type.
              </p>
            </div>
            <Password v-model="newPassword">
              <PasswordRequirements />
            </Password>
          </aside>
        </div>
      </CardContent>

      <CardFooter class="flex flex-col-reverse gap-2 border-t sm:flex-row sm:justify-end">
        <Button type="button" variant="outline" class="w-full sm:w-auto" @click="handleReset">
          Reset
        </Button>
        <Button type="submit" class="w-full sm:w-auto">
          {{ props.mode === 'create' ? 'Create password' : 'Save password' }}
        </Button>
      </CardFooter>
    </form>
  </Card>
</template>
