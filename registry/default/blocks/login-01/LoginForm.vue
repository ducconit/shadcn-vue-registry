<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Tick02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import { ref } from 'vue'
import { Button } from '@/components/ui/button'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Password, PasswordInput } from '@/components/ui/password'
import { cn } from '@/lib/utils'

const props = withDefaults(defineProps<{
  brandName?: string
  headline?: string
  headlineAccent?: string
  title?: string
  description?: string
  imageSrc?: string
  forgotPasswordHref?: string
  signupHref?: string
  autofocus?: boolean
  class?: HTMLAttributes['class']
}>(), {
  brandName: 'Acme Inc.',
  headline: 'Build Faster.',
  headlineAccent: 'Ship Everywhere.',
  title: 'Login to your account',
  description: 'Manage daily workflows, access your workspace and stay synced from anywhere.',
  forgotPasswordHref: '#',
  signupHref: '#',
  autofocus: true,
})

const emits = defineEmits<{
  (e: 'submit', payload: { email: string, password: string }): void
  (e: 'oauth', provider: 'google' | 'apple'): void
  (e: 'forgot-password'): void
  (e: 'signup'): void
}>()

const email = ref('')
const password = ref('')
const submitted = ref(false)
const emailError = ref('')
const passwordError = ref('')
const statusMessage = ref('')

function validate(): boolean {
  const trimmedEmail = email.value.trim()
  if (!trimmedEmail) {
    emailError.value = 'Please enter your email address.'
  }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    emailError.value = 'Please enter a valid email address.'
  }
  else {
    emailError.value = ''
  }

  if (!password.value) {
    passwordError.value = 'Please enter your password.'
  }
  else {
    passwordError.value = ''
  }

  return !emailError.value && !passwordError.value
}

function handleSubmit() {
  submitted.value = true
  statusMessage.value = ''
  if (!validate())
    return

  emits('submit', {
    email: email.value.trim(),
    password: password.value,
  })
  statusMessage.value = `Signed in as ${email.value.trim()}.`
}

function handleForgot(event: MouseEvent) {
  if (props.forgotPasswordHref === '#')
    event.preventDefault()
  emits('forgot-password')
}

function handleSignup(event: MouseEvent) {
  if (props.signupHref === '#')
    event.preventDefault()
  emits('signup')
}
</script>

<template>
  <div
    data-slot="login-01"
    :class="cn(
      'w-full max-w-5xl overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm',
      props.class,
    )"
  >
    <div class="grid grid-cols-1 lg:grid-cols-[46%_54%]">
      <!-- Left Showcase Panel -->
      <div class="hidden p-3 lg:flex">
        <div class="relative flex min-h-[540px] w-full flex-col justify-between overflow-hidden rounded-xl bg-primary p-8 text-primary-foreground">
          <template v-if="props.imageSrc">
            <img
              :src="props.imageSrc"
              :alt="props.brandName"
              class="absolute inset-0 size-full object-cover"
            >
            <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/20" />
          </template>
          <template v-else>
            <!-- Subtle monochrome geometric backdrop -->
            <div
              class="pointer-events-none absolute inset-0 opacity-[0.09]"
              style="background-image: linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px); background-size: 40px 40px;"
              aria-hidden="true"
            />
            <div
              class="pointer-events-none absolute inset-0 flex items-center justify-center"
              aria-hidden="true"
            >
              <svg viewBox="0 0 240 240" fill="none" class="size-64 text-primary-foreground opacity-20">
                <circle cx="120" cy="120" r="96" stroke="currentColor" stroke-width="1" />
                <circle cx="120" cy="120" r="64" stroke="currentColor" stroke-width="1" stroke-dasharray="4 6" />
                <path d="M120 24V216M24 120H216" stroke="currentColor" stroke-width="0.75" opacity="0.5" />
                <path d="M148 76L92 164" stroke="currentColor" stroke-width="8" stroke-linecap="round" opacity="0.9" />
                <path d="M156 122L126 168" stroke="currentColor" stroke-width="6" stroke-linecap="round" opacity="0.55" />
                <path d="M84 86H112" stroke="currentColor" stroke-width="6" stroke-linecap="round" opacity="0.9" />
              </svg>
            </div>
          </template>

          <!-- Brand Top-Left -->
          <div class="relative z-10 flex items-center gap-2.5">
            <slot name="brand">
              <div class="flex size-8 items-center justify-center rounded-lg bg-primary-foreground text-primary">
                <svg viewBox="0 0 24 24" fill="none" class="size-4" aria-hidden="true">
                  <line x1="16.2" y1="6.8" x2="7.8" y2="17.2" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
                  <line x1="17.4" y1="12.4" x2="13.2" y2="17.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" opacity="0.55" />
                  <line x1="6.5" y1="8.6" x2="10" y2="8.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" />
                </svg>
              </div>
              <span class="text-base font-semibold tracking-tight">{{ props.brandName }}</span>
            </slot>
          </div>

          <!-- Tagline Bottom-Left -->
          <div class="relative z-10 flex flex-col gap-1">
            <slot name="tagline">
              <p class="m-0 text-3xl leading-tight font-semibold tracking-tight">
                {{ props.headline }}
              </p>
              <p class="m-0 text-3xl leading-tight font-semibold tracking-tight text-primary-foreground/75">
                {{ props.headlineAccent }}
              </p>
            </slot>
          </div>
        </div>
      </div>

      <!-- Right Form Panel -->
      <div class="flex flex-col justify-center px-6 py-8 sm:px-10 lg:px-14 lg:py-12">
        <!-- Mobile & Tablet Brand Header -->
        <div class="mb-6 flex items-center gap-2.5 lg:hidden">
          <div class="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <svg viewBox="0 0 24 24" fill="none" class="size-4" aria-hidden="true">
              <line x1="16.2" y1="6.8" x2="7.8" y2="17.2" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
              <line x1="17.4" y1="12.4" x2="13.2" y2="17.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" opacity="0.55" />
              <line x1="6.5" y1="8.6" x2="10" y2="8.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" />
            </svg>
          </div>
          <span class="text-sm font-semibold tracking-tight text-foreground">{{ props.brandName }}</span>
        </div>

        <div class="flex flex-col gap-1.5">
          <h1 class="m-0 text-2xl font-semibold tracking-tight text-foreground">
            {{ props.title }}
          </h1>
          <p class="m-0 text-sm leading-relaxed text-muted-foreground">
            {{ props.description }}
          </p>
        </div>

        <form class="mt-6 flex flex-col gap-5" novalidate @submit.prevent="handleSubmit">
          <FieldGroup>
            <Field :data-invalid="(submitted && !!emailError) || undefined">
              <FieldLabel for="login-01-email">
                Email
                <span class="text-destructive" aria-hidden="true">*</span>
              </FieldLabel>
              <Input
                id="login-01-email"
                v-model="email"
                type="email"
                name="email"
                autocomplete="email"
                placeholder="Enter Email Address"
                :autofocus="props.autofocus || undefined"
                :aria-invalid="(submitted && !!emailError) || undefined"
                @input="submitted && validate()"
              />
              <FieldError v-if="submitted && emailError">{{ emailError }}</FieldError>
            </Field>

            <Field :data-invalid="(submitted && !!passwordError) || undefined">
              <FieldLabel for="login-01-password">
                Password
                <span class="text-destructive" aria-hidden="true">*</span>
              </FieldLabel>
              <Password
                v-model="password"
                :invalid="submitted && !!passwordError"
                @update:model-value="submitted && validate()"
              >
                <PasswordInput
                  id="login-01-password"
                  name="password"
                  autocomplete="current-password"
                  placeholder="Enter Password"
                />
              </Password>
              <div class="flex items-center justify-between gap-2">
                <FieldError v-if="submitted && passwordError">{{ passwordError }}</FieldError>
                <span v-else />
                <a
                  :href="props.forgotPasswordHref"
                  tabindex="-1"
                  class="shrink-0 text-xs font-medium text-foreground underline-offset-4 hover:underline"
                  @click="handleForgot"
                >
                  Forgot Password?
                </a>
              </div>
            </Field>
          </FieldGroup>

          <Button type="submit" class="w-full">
            Login
          </Button>

          <div
            v-if="statusMessage"
            role="status"
            class="flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-2 text-xs text-foreground"
          >
            <HugeiconsIcon :icon="Tick02Icon" :stroke-width="2" class="size-4 shrink-0 text-password-strong" />
            <span>{{ statusMessage }}</span>
          </div>

          <FieldSeparator class="my-1 [&_[data-slot=field-separator-content]]:bg-card">
            OR
          </FieldSeparator>

          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Button
              type="button"
              variant="outline"
              class="w-full"
              @click="emits('oauth', 'google')"
            >
              <svg viewBox="0 0 24 24" class="size-4" aria-hidden="true">
                <path fill="currentColor" d="M21.8 12.23c0-.72-.06-1.41-.19-2.08H12v3.94h5.5a4.7 4.7 0 0 1-2.04 3.08v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.5Z" />
                <path fill="currentColor" d="M12 22c2.76 0 5.07-.91 6.76-2.47l-3.3-2.56c-.91.61-2.08.97-3.46.97-2.66 0-4.91-1.8-5.71-4.21H2.88v2.64A10 10 0 0 0 12 22Z" opacity="0.82" />
                <path fill="currentColor" d="M6.29 13.73a5.98 5.98 0 0 1 0-3.82V7.27H2.88a10 10 0 0 0 0 9.1l3.41-2.64Z" opacity="0.65" />
                <path fill="currentColor" d="M12 5.7c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.07 2.66 14.76 1.64 12 1.64a10 10 0 0 0-9.12 5.63l3.41 2.64C7.09 7.5 9.34 5.7 12 5.7Z" opacity="0.9" />
              </svg>
              <span>Continue with Google</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              class="w-full"
              @click="emits('oauth', 'apple')"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" class="size-4" aria-hidden="true">
                <path d="M16.37 12.64c-.02-2.03 1.66-3.01 1.74-3.06-.95-1.39-2.43-1.58-2.95-1.6-1.24-.13-2.45.75-3.08.75-.64 0-1.62-.73-2.67-.71-1.36.02-2.63.81-3.33 2.04-1.44 2.49-.37 6.17 1.02 8.19.68.99 1.49 2.1 2.55 2.06 1.03-.04 1.42-.66 2.66-.66 1.23 0 1.59.66 2.66.64 1.1-.02 1.8-.99 2.47-1.98.79-1.14 1.11-2.25 1.12-2.31-.02-.01-2.16-.83-2.19-3.36ZM14.35 6.62c.56-.69.94-1.64.84-2.6-.81.03-1.82.55-2.4 1.23-.51.6-.97 1.58-.85 2.51.91.07 1.84-.46 2.41-1.14Z" />
              </svg>
              <span>Continue with Apple</span>
            </Button>
          </div>

          <p class="m-0 text-center text-xs text-muted-foreground">
            Don't have an account?
            <a
              :href="props.signupHref"
              class="font-medium text-foreground underline-offset-4 hover:underline"
              @click="handleSignup"
            >
              Create an account
            </a>
          </p>
        </form>
      </div>
    </div>
  </div>
</template>
