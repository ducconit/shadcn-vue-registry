<script setup lang="ts">
import { PasswordForm } from '@/registry/default/blocks/password-form'

function handleSubmit(payload: { currentPassword?: string, newPassword: string }) {
  void payload
}
</script>

<template>
  <div class="mx-auto w-full max-w-4xl">
    <PasswordForm mode="change" @submit="handleSubmit" />
  </div>
</template>
