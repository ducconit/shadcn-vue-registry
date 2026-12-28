import Login01IndexRaw from '../../../../../registry/default/blocks/login-01/index.ts?raw'
import Login01FormRaw from '../../../../../registry/default/blocks/login-01/LoginForm.vue?raw'
import PasswordFormIndexRaw from '../../../../../registry/default/blocks/password-form/index.ts?raw'
import PasswordFormRaw from '../../../../../registry/default/blocks/password-form/PasswordForm.vue?raw'
import PasswordContextRaw from '../../../../../registry/default/ui/password/context.ts?raw'
import PasswordIndexRaw from '../../../../../registry/default/ui/password/index.ts?raw'
import PasswordCopyRaw from '../../../../../registry/default/ui/password/PasswordCopy.vue?raw'
import PasswordGenerateRaw from '../../../../../registry/default/ui/password/PasswordGenerate.vue?raw'
import PasswordInputRaw from '../../../../../registry/default/ui/password/PasswordInput.vue?raw'
import PasswordRequirementsRaw from '../../../../../registry/default/ui/password/PasswordRequirements.vue?raw'
import PasswordStrengthRaw from '../../../../../registry/default/ui/password/PasswordStrength.vue?raw'
import PasswordToggleRaw from '../../../../../registry/default/ui/password/PasswordToggle.vue?raw'
import PasswordRaw from '../../../../../registry/default/ui/password/Password.vue?raw'

export interface BlockFileEntry {
  path: string
  folder: string
  name: string
  content: string
}

export interface BlockRegistryEntry {
  name: string
  title: string
  description: string
  demo: string
  categories: string[]
  minHeight: number
  files: BlockFileEntry[]
}

export const BLOCKS_LIST: BlockRegistryEntry[] = [
  {
    name: 'login-01',
    title: 'Login 01',
    description: 'Split-screen login card with brand showcase panel, password toggle and Google/Apple OAuth',
    demo: 'login-01',
    categories: ['authentication', 'login', 'forms'],
    minHeight: 620,
    files: [
      {
        folder: 'components/blocks/login-01',
        name: 'LoginForm.vue',
        path: 'components/blocks/login-01/LoginForm.vue',
        content: Login01FormRaw,
      },
      {
        folder: 'components/blocks/login-01',
        name: 'index.ts',
        path: 'components/blocks/login-01/index.ts',
        content: Login01IndexRaw,
      },
      {
        folder: 'components/ui/password',
        name: 'Password.vue',
        path: 'components/ui/password/Password.vue',
        content: PasswordRaw,
      },
      {
        folder: 'components/ui/password',
        name: 'PasswordInput.vue',
        path: 'components/ui/password/PasswordInput.vue',
        content: PasswordInputRaw,
      },
      {
        folder: 'components/ui/password',
        name: 'PasswordToggle.vue',
        path: 'components/ui/password/PasswordToggle.vue',
        content: PasswordToggleRaw,
      },
      {
        folder: 'components/ui/password',
        name: 'context.ts',
        path: 'components/ui/password/context.ts',
        content: PasswordContextRaw,
      },
      {
        folder: 'components/ui/password',
        name: 'index.ts',
        path: 'components/ui/password/index.ts',
        content: PasswordIndexRaw,
      },
    ],
  },
  {
    name: 'password-form',
    title: 'Password Form',
    description: 'Responsive create/change password form with strength meter, generator and live checklist',
    demo: 'password-form',
    categories: ['authentication', 'forms', 'password'],
    minHeight: 540,
    files: [
      {
        folder: 'components/blocks/password-form',
        name: 'PasswordForm.vue',
        path: 'components/blocks/password-form/PasswordForm.vue',
        content: PasswordFormRaw,
      },
      {
        folder: 'components/blocks/password-form',
        name: 'index.ts',
        path: 'components/blocks/password-form/index.ts',
        content: PasswordFormIndexRaw,
      },
      {
        folder: 'components/ui/password',
        name: 'Password.vue',
        path: 'components/ui/password/Password.vue',
        content: PasswordRaw,
      },
      {
        folder: 'components/ui/password',
        name: 'PasswordInput.vue',
        path: 'components/ui/password/PasswordInput.vue',
        content: PasswordInputRaw,
      },
      {
        folder: 'components/ui/password',
        name: 'PasswordToggle.vue',
        path: 'components/ui/password/PasswordToggle.vue',
        content: PasswordToggleRaw,
      },
      {
        folder: 'components/ui/password',
        name: 'PasswordCopy.vue',
        path: 'components/ui/password/PasswordCopy.vue',
        content: PasswordCopyRaw,
      },
      {
        folder: 'components/ui/password',
        name: 'PasswordGenerate.vue',
        path: 'components/ui/password/PasswordGenerate.vue',
        content: PasswordGenerateRaw,
      },
      {
        folder: 'components/ui/password',
        name: 'PasswordStrength.vue',
        path: 'components/ui/password/PasswordStrength.vue',
        content: PasswordStrengthRaw,
      },
      {
        folder: 'components/ui/password',
        name: 'PasswordRequirements.vue',
        path: 'components/ui/password/PasswordRequirements.vue',
        content: PasswordRequirementsRaw,
      },
      {
        folder: 'components/ui/password',
        name: 'context.ts',
        path: 'components/ui/password/context.ts',
        content: PasswordContextRaw,
      },
      {
        folder: 'components/ui/password',
        name: 'index.ts',
        path: 'components/ui/password/index.ts',
        content: PasswordIndexRaw,
      },
    ],
  },
]

export const BLOCKS_BY_NAME: Record<string, BlockRegistryEntry> = Object.fromEntries(
  BLOCKS_LIST.map(entry => [entry.name, entry]),
)
