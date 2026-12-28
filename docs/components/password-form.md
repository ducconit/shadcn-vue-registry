---
title: Password Form
description: Responsive create/change password form block with strength meter, live requirements checklist, secure generator, and confirmation validation.
outline: [2, 3]
---

<ComponentHeader
  title="Password Form"
  description="Responsive create/change password form block with live validation, strength meter, secure generator, and a security requirements sidebar."
  registry-item="password-form"
  type="block"
/>

<BlockViewer block="password-form" />

## Installation

<InstallTabs
  item="password-form"
  :dependencies="['@hugeicons/vue', '@hugeicons/core-free-icons']"
  :registry-dependencies="['card', 'button', 'field', 'separator']"
/>

## Usage

```vue
<script setup lang="ts">
import { PasswordForm } from '@/components/blocks/password-form'

function handleSubmit(payload: { currentPassword?: string, newPassword: string }) {
  console.log('Submitted password update', payload)
}
</script>

<template>
  <PasswordForm mode="change" @submit="handleSubmit" />
</template>
```

## Responsive Behavior

Switch between **Mobile (`375px`)**, **Tablet (`768px`)**, and **Desktop (`100%`)** in the Quick View toolbar above:

- **Mobile (`375px`)**: Single-column stacked form with full-width action buttons.
- **Tablet (`768px`)**: Side-by-side New Password / Confirm Password fields (`md:grid-cols-2`).
- **Desktop (`100%`)**: Two-column split card with the form on the left and a live Security Requirements sidebar on the right (`lg:grid-cols-[1fr_280px]`).

## API Reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` | `'create' \| 'change'` | `'change'` | Shows or hides the current password field and adjusts copy. |
| `title` | `string` | contextual | Custom card header title. |
| `description` | `string` | contextual | Custom card header description. |
| `class` | `HTMLAttributes['class']` | — | Optional layout classes applied to the root `Card`. |

### Events

| Event | Payload | Description |
| --- | --- | --- |
| `submit` | `{ currentPassword?: string, newPassword: string }` | Emitted when validation passes (strength `Good` or `Strong` and passwords match). |
