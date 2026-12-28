---
title: Icons (HugeIcons Default)
description: How shadcn-vue Registry defaults to HugeIcons and how to swap in Lucide, Tabler, Phosphor, or RemixIcon using named component slots.
---

# Icons (HugeIcons Default)

This registry is configured with **`iconLibrary: "hugeicons"`** in `components.json`. All components and blocks default to:

- `@hugeicons/vue` (`HugeiconsIcon`)
- `@hugeicons/core-free-icons`

When you install an item into a project using the `shadcn-vue` CLI, dependencies are handled according to your project's `components.json`.

## Default Icons Used

| Component | Icon Name |
| --- | --- |
| `PasswordToggle` | `ViewIcon`, `ViewOffSlashIcon` |
| `PasswordCopy` | `Copy01Icon`, `Tick02Icon` |
| `PasswordGenerate` | `RefreshIcon` |
| `PasswordRequirements` | `Tick02Icon`, `Cancel01Icon` |
| `PasswordForm` | `LockPasswordIcon`, `Tick02Icon` |

## Using Another Icon Library (Lucide, Tabler, Phosphor, RemixIcon)

The `shadcn-vue` CLI's automatic icon transformer only rewrites Lucide imports from the official registry. To keep this registry flexible for every Vue project, every `Password*` component exposes **named icon slots**.

Example using `@lucide/vue`:

```vue
<script setup lang="ts">
import { CheckIcon, CopyIcon, EyeIcon, EyeOffIcon, RefreshCwIcon, XIcon } from '@lucide/vue'
import {
  Password,
  PasswordCopy,
  PasswordGenerate,
  PasswordInput,
  PasswordRequirements,
  PasswordToggle,
} from '@/components/ui/password'
</script>

<template>
  <Password>
    <PasswordInput placeholder="Enter password">
      <PasswordGenerate>
        <template #icon><RefreshCwIcon /></template>
      </PasswordGenerate>
      <PasswordCopy>
        <template #copy-icon><CopyIcon /></template>
        <template #copied-icon><CheckIcon /></template>
      </PasswordCopy>
      <PasswordToggle>
        <template #visible-icon><EyeOffIcon /></template>
        <template #hidden-icon><EyeIcon /></template>
      </PasswordToggle>
    </PasswordInput>
    <PasswordRequirements>
      <template #met-icon><CheckIcon class="size-3.5" /></template>
      <template #unmet-icon><XIcon class="size-3.5" /></template>
    </PasswordRequirements>
  </Password>
</template>
```

> **Tip:** If your project uses another icon library and you don't want `@hugeicons/*` installed, you can remove the unused HugeIcons imports inside the copied `password` files after adding them.
