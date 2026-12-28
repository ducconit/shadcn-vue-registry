---
title: Getting Started
description: Learn how to install components and blocks from shadcn-vue Registry using GitHub shorthand, hosted URLs, namespace config, MCP Server, or llms.txt.
---

# Getting Started

This repository is an open-source (**MIT License**) **shadcn-vue** component registry hosted on GitHub Pages with built JSON payloads under `/r/{name}.json`.

## Prerequisites

- Vue 3 + Tailwind CSS v4 project initialized with `shadcn-vue` (`components.json`).
- Default icon setup uses **HugeIcons** (`@hugeicons/vue` and `@hugeicons/core-free-icons`). See the [Icons guide](/guide/icons) for details and slot overrides.

## Option 1: Install from GitHub (Zero-config)

Because `registry.json` sits at the repository root, you can install directly without editing `components.json`:

::: code-group

```bash [pnpm]
pnpm dlx shadcn-vue@latest search ducconit/shadcn-vue-registry
pnpm dlx shadcn-vue@latest add ducconit/shadcn-vue-registry/password
pnpm dlx shadcn-vue@latest add ducconit/shadcn-vue-registry/password-form
```

```bash [npm]
npx shadcn-vue@latest search ducconit/shadcn-vue-registry
npx shadcn-vue@latest add ducconit/shadcn-vue-registry/password
npx shadcn-vue@latest add ducconit/shadcn-vue-registry/password-form
```

```bash [yarn]
yarn dlx shadcn-vue@latest search ducconit/shadcn-vue-registry
yarn dlx shadcn-vue@latest add ducconit/shadcn-vue-registry/password
yarn dlx shadcn-vue@latest add ducconit/shadcn-vue-registry/password-form
```

```bash [bun]
bunx --bun shadcn-vue@latest search ducconit/shadcn-vue-registry
bunx --bun shadcn-vue@latest add ducconit/shadcn-vue-registry/password
bunx --bun shadcn-vue@latest add ducconit/shadcn-vue-registry/password-form
```

:::

## Option 2: Install via Hosted Registry URL

::: code-group

```bash [pnpm]
pnpm dlx shadcn-vue@latest add https://ducconit.github.io/shadcn-vue-registry/r/password.json
pnpm dlx shadcn-vue@latest add https://ducconit.github.io/shadcn-vue-registry/r/password-form.json
```

```bash [npm]
npx shadcn-vue@latest add https://ducconit.github.io/shadcn-vue-registry/r/password.json
npx shadcn-vue@latest add https://ducconit.github.io/shadcn-vue-registry/r/password-form.json
```

```bash [yarn]
yarn dlx shadcn-vue@latest add https://ducconit.github.io/shadcn-vue-registry/r/password.json
yarn dlx shadcn-vue@latest add https://ducconit.github.io/shadcn-vue-registry/r/password-form.json
```

```bash [bun]
bunx --bun shadcn-vue@latest add https://ducconit.github.io/shadcn-vue-registry/r/password.json
bunx --bun shadcn-vue@latest add https://ducconit.github.io/shadcn-vue-registry/r/password-form.json
```

:::

## Option 3: Configure `@ducconit` Namespace

Add the registry namespace to your project's `components.json`:

```json
{
  "registries": {
    "@ducconit": "https://ducconit.github.io/shadcn-vue-registry/r/{name}.json"
  }
}
```

Then install, search, or inspect items using `@ducconit`:

::: code-group

```bash [pnpm]
pnpm dlx shadcn-vue@latest search @ducconit
pnpm dlx shadcn-vue@latest view @ducconit/password
pnpm dlx shadcn-vue@latest add @ducconit/password
pnpm dlx shadcn-vue@latest add @ducconit/password-form
```

```bash [npm]
npx shadcn-vue@latest search @ducconit
npx shadcn-vue@latest view @ducconit/password
npx shadcn-vue@latest add @ducconit/password
npx shadcn-vue@latest add @ducconit/password-form
```

```bash [yarn]
yarn dlx shadcn-vue@latest search @ducconit
yarn dlx shadcn-vue@latest view @ducconit/password
yarn dlx shadcn-vue@latest add @ducconit/password
yarn dlx shadcn-vue@latest add @ducconit/password-form
```

```bash [bun]
bunx --bun shadcn-vue@latest search @ducconit
bunx --bun shadcn-vue@latest view @ducconit/password
bunx --bun shadcn-vue@latest add @ducconit/password
bunx --bun shadcn-vue@latest add @ducconit/password-form
```

:::

## Using with shadcn MCP Server & AI Assistants (`llms.txt`)

Once `@ducconit` is configured in `components.json`, any MCP-enabled assistant configured with `shadcn-vue mcp init` can automatically discover and install components from this registry.

This site also publishes standard [llmstxt.org](https://llmstxt.org/) files for AI coding tools:

- **Concise index:** `https://ducconit.github.io/shadcn-vue-registry/llms.txt`
- **Full docs & source bundle:** `https://ducconit.github.io/shadcn-vue-registry/llms-full.txt`
