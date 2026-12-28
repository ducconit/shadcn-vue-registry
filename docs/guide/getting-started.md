# Getting Started

This repository is a public **shadcn-vue** component registry hosted on GitHub Pages with built JSON payloads under `/r/{name}.json`.

## Prerequisites

- Vue 3 + Tailwind CSS v4 project initialized with `shadcn-vue` (`components.json`).
- Default icon setup uses **HugeIcons** (`@hugeicons/vue` and `@hugeicons/core-free-icons`). See the [Icons guide](/guide/icons) for details and slot overrides.

## Option 1: Install from GitHub (Zero-config)

Because `registry.json` sits at the repository root, you can install directly without editing `components.json`:

```bash
pnpm dlx shadcn-vue@latest add ducconit/shadcn-vue-registry/password
pnpm dlx shadcn-vue@latest add ducconit/shadcn-vue-registry/password-form
```

You can also browse items directly with:

```bash
pnpm dlx shadcn-vue@latest search ducconit/shadcn-vue-registry
```

## Option 2: Install via Hosted Registry URL

```bash
pnpm dlx shadcn-vue@latest add https://ducconit.github.io/shadcn-vue-registry/r/password.json
pnpm dlx shadcn-vue@latest add https://ducconit.github.io/shadcn-vue-registry/r/password-form.json
```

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

```bash
pnpm dlx shadcn-vue@latest search @ducconit
pnpm dlx shadcn-vue@latest view @ducconit/password
pnpm dlx shadcn-vue@latest add @ducconit/password
pnpm dlx shadcn-vue@latest add @ducconit/password-form
```

## Using with shadcn MCP Server

Once `@ducconit` is configured in `components.json`, any MCP-enabled assistant configured with `shadcn-vue mcp init` can automatically discover and install components from this registry.
