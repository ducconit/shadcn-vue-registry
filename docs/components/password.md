# Password

A composable password input suite and responsive password form block built on shadcn-vue `InputGroup`, `Field`, and `Card`, with **HugeIcons** defaults.

## Installation

### Password Primitives (`password`)

<InstallTabs item="password" />

### Password Form Block (`password-form`)

<InstallTabs item="password-form" />

---

## Live Preview — Responsive Form Block (`password-form`)

Switch between **Mobile (`375px`)**, **Tablet (`768px`)**, and **Desktop (`100%`)** in the toolbar to inspect how the layout adapts across breakpoints inside an isolated `<iframe>`.

<ComponentPreview demo="password-form" />

---

## Examples

### Basic Password Input

`<PasswordInput>` renders `<PasswordToggle />` automatically when no default slot content is provided.

<ComponentPreview demo="password-basic" />

### Strength Meter & Requirements Checklist

Combine `PasswordStrength` and `PasswordRequirements` inside `Password` for live feedback.

<ComponentPreview demo="password-strength" />

### Secure Password Generator & Copy Action

Use `PasswordGenerate` (`crypto.getRandomValues`) and `PasswordCopy` together inside `PasswordInput`.

<ComponentPreview demo="password-generator" />

---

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
