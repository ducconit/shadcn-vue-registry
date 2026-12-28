---
title: Password
description: Composable password input primitives with visibility toggle, strength meter, live checklist, copy action, and secure password generator. Defaults to HugeIcons.
outline: [2, 3]
---

<ComponentHeader
  title="Password"
  description="Composable password input primitives with visibility toggle, strength meter, live requirements checklist, copy action, and secure password generator."
  registry-item="password"
  type="ui"
/>

<ComponentPreview demo="password-strength">
  <template #code>

<<< @/.vitepress/theme/components/demos/PasswordStrengthDemo.vue

  </template>
</ComponentPreview>

## Installation

<InstallTabs
  item="password"
  :dependencies="['@hugeicons/vue', '@hugeicons/core-free-icons', '@vueuse/core']"
  :registry-dependencies="['input-group']"
  :has-css-vars="true"
/>

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Password, PasswordInput } from '@/components/ui/password'

const password = ref('')
</script>

<template>
  <Password v-model="password">
    <PasswordInput placeholder="Enter your password" />
  </Password>
</template>
```

## Examples

### Basic

`<PasswordInput>` renders `<PasswordToggle />` automatically when no default slot content is provided.

<ComponentPreview demo="password-basic">
  <template #code>

<<< @/.vitepress/theme/components/demos/PasswordBasicDemo.vue

  </template>
</ComponentPreview>

### Generator & Copy

Combine `PasswordGenerate` (`crypto.getRandomValues`) and `PasswordCopy` inside `PasswordInput`.

<ComponentPreview demo="password-generator">
  <template #code>

<<< @/.vitepress/theme/components/demos/PasswordGeneratorDemo.vue

  </template>
</ComponentPreview>

### Responsive Form Block

Need a full create/change password flow with confirmation validation and a live security checklist sidebar? See the [Password Form block](/components/password-form).

## API Reference

### `Password`

Root state provider wrapping all password subcomponents.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` / `v-model` | `string` | `''` | Controlled password value. |
| `defaultValue` | `string` | `''` | Initial value for uncontrolled usage. |
| `visible` / `v-model:visible` | `boolean` | `false` | Controls plain-text visibility. |
| `defaultVisible` | `boolean` | `false` | Initial visibility state. |
| `disabled` | `boolean` | `false` | Disables the input and all action buttons. |
| `invalid` | `boolean` | `false` | Sets `data-invalid` and `aria-invalid` state. |
| `requirements` | `PasswordRequirement[]` | `DEFAULT_PASSWORD_REQUIREMENTS` | Custom validation rules for strength & checklist. |

### `PasswordInput`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id`, `name` | `string` | — | Forwarded to `<input>`. |
| `placeholder` | `string` | — | Input placeholder text. |
| `autocomplete` | `string` | `'current-password'` | HTML autocomplete attribute. |
| `required`, `readonly`, `disabled` | `boolean` | `false` | Standard input state flags. |
| `ariaInvalid` | `boolean` | inherits root `invalid` | Overrides `aria-invalid`. |
| `inputClass` | `HTMLAttributes['class']` | — | Additional classes for the inner `<input>`. |

Slots:
- `#prefix`: Optional inline-start addon content inside `InputGroupAddon`.
- `#default`: Inline-end action buttons (defaults to `<PasswordToggle />`).

### Action Components & Icon Slots

| Component | Key Props | Slots |
| --- | --- | --- |
| `PasswordToggle` | `showLabel`, `hideLabel` | `#visible-icon`, `#hidden-icon` |
| `PasswordCopy` | `copyLabel`, `copiedLabel` | `#copy-icon`, `#copied-icon` |
| `PasswordGenerate` | `options`, `revealOnGenerate`, `label` | `#icon` |
| `PasswordStrength` | `showLabel`, `labels` | — |
| `PasswordRequirements` | `class` | `#met-icon`, `#unmet-icon` |

### CSS Variables

Added automatically to your CSS file by the `shadcn-vue` CLI:

| Variable | Tailwind Token | Purpose |
| --- | --- | --- |
| `--password-weak` | `bg-password-weak` / `text-password-weak` | Weak strength segment (score 1) |
| `--password-fair` | `bg-password-fair` / `text-password-fair` | Fair strength segment (score 2) |
| `--password-good` | `bg-password-good` / `text-password-good` | Good strength segment (score 3) |
| `--password-strong` | `bg-password-strong` / `text-password-strong` | Strong strength segment (score 4) & met rules |

### Utility Exports

- `DEFAULT_PASSWORD_REQUIREMENTS`
- `DEFAULT_STRENGTH_LABELS`
- `evaluatePasswordStrength(password, requirements?)`
- `generateSecurePassword(options?)`
- `usePasswordContext(componentName)`
