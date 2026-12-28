<script setup lang="ts">
import { LoginForm } from '@/registry/default/blocks/login-01'

function handleSubmit(payload: { email: string, password: string }) {
  void payload
}

function handleOAuth(provider: 'google' | 'apple') {
  void provider
}
</script>

<template>
  <div class="mx-auto w-full max-w-5xl">
    <LoginForm @submit="handleSubmit" @oauth="handleOAuth" />
  </div>
</template>
