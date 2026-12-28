# ducconit/shadcn-vue-registry

Custom **shadcn-vue** component registry with **HugeIcons** defaults and a **VitePress** documentation site featuring live 3-device previews (`Mobile` / `Tablet` / `Desktop`).

- **Documentation & Live Previews:** https://ducconit.github.io/shadcn-vue-registry/
- **Registry Index JSON:** https://ducconit.github.io/shadcn-vue-registry/r/registry.json

## Available Items

| Name | Type | Description |
| --- | --- | --- |
| `password` | `registry:ui` | Composable password input (`Password`, `PasswordInput`, `PasswordToggle`, `PasswordCopy`, `PasswordGenerate`, `PasswordStrength`, `PasswordRequirements`). |
| `password-form` | `registry:block` | Responsive create/change password form block with live validation and requirements sidebar. |

## Quick Install

### From GitHub (no config required)

```bash
pnpm dlx shadcn-vue@latest add ducconit/shadcn-vue-registry/password
pnpm dlx shadcn-vue@latest add ducconit/shadcn-vue-registry/password-form
```

### From Hosted URL

```bash
pnpm dlx shadcn-vue@latest add https://ducconit.github.io/shadcn-vue-registry/r/password.json
pnpm dlx shadcn-vue@latest add https://ducconit.github.io/shadcn-vue-registry/r/password-form.json
```

### Using Namespace (`components.json`)

```json
{
  "registries": {
    "@ducconit": "https://ducconit.github.io/shadcn-vue-registry/r/{name}.json"
  }
}
```

```bash
pnpm dlx shadcn-vue@latest add @ducconit/password
pnpm dlx shadcn-vue@latest add @ducconit/password-form
```

## Icons

Configured with `iconLibrary: "hugeicons"` (`@hugeicons/vue` + `@hugeicons/core-free-icons`). All `Password*` components expose named icon slots so you can easily swap icons for Lucide, Tabler, Phosphor, or RemixIcon.

## Local Development

```bash
pnpm install
pnpm registry:build   # Build registry JSON files into docs/public/r/
pnpm docs:dev         # Start VitePress dev server
pnpm typecheck        # Run vue-tsc --noEmit
pnpm docs:build       # Build registry JSONs + VitePress static site
pnpm docs:preview     # Preview built site locally
```
