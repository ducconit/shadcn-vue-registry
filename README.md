# shadcn-vue Registry

An open-source component and block registry built for **shadcn-vue** — featuring **HugeIcons** defaults, **Tailwind CSS v4**, and a **VitePress** documentation site with live 3-device previews (`Mobile` / `Tablet` / `Desktop`).

- **Documentation & Catalog:** https://ducconit.github.io/shadcn-vue-registry/
- **Components Directory:** https://ducconit.github.io/shadcn-vue-registry/components/
- **Registry Index JSON:** https://ducconit.github.io/shadcn-vue-registry/r/registry.json
- **LLM Context:** [`llms.txt`](https://ducconit.github.io/shadcn-vue-registry/llms.txt) · [`llms-full.txt`](https://ducconit.github.io/shadcn-vue-registry/llms-full.txt)
- **License:** [MIT](./LICENSE)

## Quick Install

### Browse from GitHub (no config required)

```bash
pnpm dlx shadcn-vue@latest search ducconit/shadcn-vue-registry
```

### Add items directly

```bash
# GitHub shorthand
pnpm dlx shadcn-vue@latest add ducconit/shadcn-vue-registry/password
pnpm dlx shadcn-vue@latest add ducconit/shadcn-vue-registry/password-form

# Hosted URL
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

## Available Items

See the live catalog on the [Components Directory](https://ducconit.github.io/shadcn-vue-registry/components/) or inspect [`registry.json`](./registry.json).

| Name | Type | Description |
| --- | --- | --- |
| `password` | `registry:ui` | Composable password input (`Password`, `PasswordInput`, `PasswordToggle`, `PasswordCopy`, `PasswordGenerate`, `PasswordStrength`, `PasswordRequirements`). |
| `password-form` | `registry:block` | Responsive create/change password form block with live validation and requirements sidebar. |
| `login-01` | `registry:block` | Split-screen authentication login card with brand showcase panel, validation, visibility toggle, and Google/Apple OAuth actions. |
| `layout-01` | `registry:block` | Collapsible sidebar app shell with logo header, global search (`⌘K`), fullscreen toggle, notifications popover, and right-aligned user menu. |
| `loading-01`..`loading-05` | `registry:block` | Five full-screen loading blocks: brand pulse, linear progress, minimal blur overlay, multi-step checklist, and app shell skeleton. |

## Icons

Configured with `iconLibrary: "hugeicons"` (`@hugeicons/vue` + `@hugeicons/core-free-icons`). All components expose named icon slots so you can easily swap icons for Lucide, Tabler, Phosphor, or RemixIcon.

## Local Development

```bash
pnpm install
pnpm registry:build   # Build registry JSON files into docs/public/r/
pnpm llms:build       # Generate docs/public/llms.txt and docs/public/llms-full.txt
pnpm docs:dev         # Start VitePress dev server
pnpm typecheck        # Run vue-tsc --noEmit
pnpm docs:build       # Build registry JSONs + llms.txt + VitePress static site
pnpm docs:preview     # Preview built site locally
```

## License

Released under the [MIT License](./LICENSE).
