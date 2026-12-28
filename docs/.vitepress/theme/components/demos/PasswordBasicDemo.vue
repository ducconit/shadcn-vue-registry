<script setup lang="ts">
import { ref } from 'vue'
import { Field, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Password, PasswordInput } from '@/components/ui/password'

const password = ref('')
</script>

<template>
  <div class="mx-auto w-full max-w-sm">
    <FieldGroup>
      <Field>
        <FieldLabel for="basic-password">Password</FieldLabel>
        <Password v-model="password">
          <PasswordInput id="basic-password" placeholder="Enter your password" />
        </Password>
        <FieldDescription>Click the eye icon to toggle visibility.</FieldDescription>
      </Field>
    </FieldGroup>
  </div>
</template>
