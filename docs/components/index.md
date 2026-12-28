---
title: Components & Blocks
description: Browse all UI primitives and responsive blocks available in the shadcn-vue Registry.
---

# Components & Blocks

Browse every item published in this registry. All components and blocks are auto-indexed from `registry.json` and support installation via GitHub shorthand, hosted URL, or the `@ducconit` namespace.

<RegistryCatalog :searchable="true" class="my-6" />

## Discover from the CLI

List all available items directly in your terminal:

::: code-group

```bash [pnpm]
pnpm dlx shadcn-vue@latest search ducconit/shadcn-vue-registry
```

```bash [npm]
npx shadcn-vue@latest search ducconit/shadcn-vue-registry
```

```bash [yarn]
yarn dlx shadcn-vue@latest search ducconit/shadcn-vue-registry
```

```bash [bun]
bunx --bun shadcn-vue@latest search ducconit/shadcn-vue-registry
```

:::

Or if you configured the `@ducconit` namespace in `components.json`:

::: code-group

```bash [pnpm]
pnpm dlx shadcn-vue@latest search @ducconit
```

```bash [npm]
npx shadcn-vue@latest search @ducconit
```

```bash [yarn]
yarn dlx shadcn-vue@latest search @ducconit
```

```bash [bun]
bunx --bun shadcn-vue@latest search @ducconit
```

:::

## Registry Endpoints

- **Registry index:** `https://ducconit.github.io/shadcn-vue-registry/r/registry.json`
