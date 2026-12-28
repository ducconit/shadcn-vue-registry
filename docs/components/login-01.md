---
title: Login 01
description: Split-screen authentication login card with brand showcase panel, email/password validation, visibility toggle, and Google/Apple OAuth actions.
outline: [2, 3]
---

<ComponentHeader
  title="Login 01"
  description="Split-screen authentication login card built with default shadcn-vue semantic colors, HugeIcons password visibility toggle, inline validation, and Google/Apple OAuth actions."
  registry-item="login-01"
  type="block"
/>

<BlockViewer block="login-01" />

## Installation

<InstallTabs
  item="login-01"
  :dependencies="['@hugeicons/vue', '@hugeicons/core-free-icons']"
  :registry-dependencies="['button', 'input', 'field', 'separator']"
/>

## Usage

```vue
<script setup lang="ts">
import { LoginForm } from '@/components/blocks/login-01'

function handleSubmit(payload: { email: string, password: string }) {
  console.log('Login submitted', payload)
}

function handleOAuth(provider: 'google' | 'apple') {
  console.log('OAuth provider', provider)
}
</script>

<template>
  <LoginForm
    brand-name="Acme Inc."
    headline="Build Faster."
    headline-accent="Ship Everywhere."
    @submit="handleSubmit"
    @oauth="handleOAuth"
  />
</template>
```

You can also pass `image-src="/path/to/cover.jpg"` to replace the default monochrome geometric showcase panel with your own cover image, or customize the `#brand` and `#tagline` slots.

## Responsive Behavior

Switch between **Desktop (`100%`)**, **Tablet (`768px`)**, and **Mobile (`375px`)** in the Quick View toolbar above:

- **Mobile (`375px`)**: Compact single-column form with top brand mark and stacked OAuth buttons.
- **Tablet (`768px`)**: Side-by-side Google/Apple OAuth buttons (`sm:grid-cols-2`).
- **Desktop (`100%`)**: Two-column split-screen card with the inset brand showcase panel on the left and the form on the right (`lg:grid-cols-[46%_54%]`).

## API Reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brandName` | `string` | `'Acme Inc.'` | Brand name displayed in the showcase panel and mobile header. |
| `headline` | `string` | `'Build Faster.'` | First line of the bottom-left showcase headline. |
| `headlineAccent` | `string` | `'Ship Everywhere.'` | Second muted line of the showcase headline. |
| `title` | `string` | `'Login to your account'` | Form heading. |
| `description` | `string` | contextual | Form subtitle. |
| `imageSrc` | `string` | — | Optional cover image URL replacing the default geometric backdrop. |
| `forgotPasswordHref` | `string` | `'#'` | Link destination for "Forgot Password?". |
| `signupHref` | `string` | `'#'` | Link destination for "Create an account". |
| `class` | `HTMLAttributes['class']` | — | Optional layout classes applied to the outer container. |

### Events

| Event | Payload | Description |
| --- | --- | --- |
| `submit` | `{ email: string, password: string }` | Emitted when email and password validation pass. |
| `oauth` | `'google' \| 'apple'` | Emitted when an OAuth provider button is clicked. |
| `forgot-password` | — | Emitted when clicking "Forgot Password?". |
| `signup` | — | Emitted when clicking "Create an account". |

### Slots

| Slot | Description |
| --- | --- |
| `#brand` | Custom brand mark and name in the top-left of the showcase panel. |
| `#tagline` | Custom headline/copy in the bottom-left of the showcase panel. |
