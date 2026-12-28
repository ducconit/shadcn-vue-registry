<script setup lang="ts">
import { ref } from 'vue'
import { Field, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field'
import {
  Password,
  PasswordCopy,
  PasswordGenerate,
  PasswordInput,
  PasswordStrength,
  PasswordToggle,
} from '@/components/ui/password'

const password = ref('')
</script>

<template>
  <div class="mx-auto w-full max-w-md">
    <FieldGroup>
      <Field>
        <FieldLabel for="generator-password">API or Account Password</FieldLabel>
        <Password v-model="password">
          <PasswordInput
            id="generator-password"
            autocomplete="new-password"
            placeholder="Generate or enter a password"
          >
            <PasswordGenerate :options="{ length: 18, symbols: true }" />
            <PasswordCopy />
            <PasswordToggle />
          </PasswordInput>
          <PasswordStrength />
        </Password>
        <FieldDescription>
          Generates a cryptographically random password using <code>crypto.getRandomValues</code>.
        </FieldDescription>
      </Field>
    </FieldGroup>
  </div>
</template>
