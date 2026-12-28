<script setup lang="ts">
import { ref } from 'vue'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import {
  Password,
  PasswordInput,
  PasswordRequirements,
  PasswordStrength,
  PasswordToggle,
} from '@/components/ui/password'

const password = ref('')
</script>

<template>
  <div class="mx-auto w-full max-w-sm">
    <FieldGroup>
      <Field>
        <FieldLabel for="strength-password">New password</FieldLabel>
        <Password v-model="password">
          <PasswordInput
            id="strength-password"
            autocomplete="new-password"
            placeholder="Try typing a password..."
          >
            <PasswordToggle />
          </PasswordInput>
          <PasswordStrength />
          <PasswordRequirements class="mt-1" />
        </Password>
      </Field>
    </FieldGroup>
  </div>
</template>
