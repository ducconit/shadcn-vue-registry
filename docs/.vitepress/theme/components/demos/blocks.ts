import Layout01AppBrandRaw from '../../../../../registry/default/blocks/layout-01/AppBrand.vue?raw'
import Layout01AppLayoutRaw from '../../../../../registry/default/blocks/layout-01/AppLayout.vue?raw'
import Layout01AppSidebarRaw from '../../../../../registry/default/blocks/layout-01/AppSidebar.vue?raw'
import Layout01FullscreenRaw from '../../../../../registry/default/blocks/layout-01/FullscreenToggle.vue?raw'
import Layout01GlobalSearchRaw from '../../../../../registry/default/blocks/layout-01/GlobalSearch.vue?raw'
import Layout01IndexRaw from '../../../../../registry/default/blocks/layout-01/index.ts?raw'
import Layout01NavMainRaw from '../../../../../registry/default/blocks/layout-01/NavMain.vue?raw'
import Layout01NavProjectsRaw from '../../../../../registry/default/blocks/layout-01/NavProjects.vue?raw'
import Layout01NavUserRaw from '../../../../../registry/default/blocks/layout-01/NavUser.vue?raw'
import Layout01NotificationsRaw from '../../../../../registry/default/blocks/layout-01/NotificationsPopover.vue?raw'
import Layout01TypesRaw from '../../../../../registry/default/blocks/layout-01/types.ts?raw'
import Loading01IndexRaw from '../../../../../registry/default/blocks/loading-01/index.ts?raw'
import Loading01Raw from '../../../../../registry/default/blocks/loading-01/LoadingBrand.vue?raw'
import Loading02IndexRaw from '../../../../../registry/default/blocks/loading-02/index.ts?raw'
import Loading02Raw from '../../../../../registry/default/blocks/loading-02/LoadingProgress.vue?raw'
import Loading03IndexRaw from '../../../../../registry/default/blocks/loading-03/index.ts?raw'
import Loading03Raw from '../../../../../registry/default/blocks/loading-03/LoadingMinimal.vue?raw'
import Loading04IndexRaw from '../../../../../registry/default/blocks/loading-04/index.ts?raw'
import Loading04Raw from '../../../../../registry/default/blocks/loading-04/LoadingSteps.vue?raw'
import Loading05IndexRaw from '../../../../../registry/default/blocks/loading-05/index.ts?raw'
import Loading05Raw from '../../../../../registry/default/blocks/loading-05/LoadingSkeleton.vue?raw'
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
    name: 'layout-01',
    title: 'Layout 01',
    description: 'Collapsible sidebar app shell with global search, fullscreen toggle, notifications and header user menu',
    demo: 'layout-01',
    categories: ['layout', 'sidebar', 'dashboard'],
    minHeight: 680,
    files: [
      { folder: 'components/blocks/layout-01', name: 'AppLayout.vue', path: 'components/blocks/layout-01/AppLayout.vue', content: Layout01AppLayoutRaw },
      { folder: 'components/blocks/layout-01', name: 'AppSidebar.vue', path: 'components/blocks/layout-01/AppSidebar.vue', content: Layout01AppSidebarRaw },
      { folder: 'components/blocks/layout-01', name: 'AppBrand.vue', path: 'components/blocks/layout-01/AppBrand.vue', content: Layout01AppBrandRaw },
      { folder: 'components/blocks/layout-01', name: 'NavMain.vue', path: 'components/blocks/layout-01/NavMain.vue', content: Layout01NavMainRaw },
      { folder: 'components/blocks/layout-01', name: 'NavProjects.vue', path: 'components/blocks/layout-01/NavProjects.vue', content: Layout01NavProjectsRaw },
      { folder: 'components/blocks/layout-01', name: 'GlobalSearch.vue', path: 'components/blocks/layout-01/GlobalSearch.vue', content: Layout01GlobalSearchRaw },
      { folder: 'components/blocks/layout-01', name: 'FullscreenToggle.vue', path: 'components/blocks/layout-01/FullscreenToggle.vue', content: Layout01FullscreenRaw },
      { folder: 'components/blocks/layout-01', name: 'NotificationsPopover.vue', path: 'components/blocks/layout-01/NotificationsPopover.vue', content: Layout01NotificationsRaw },
      { folder: 'components/blocks/layout-01', name: 'NavUser.vue', path: 'components/blocks/layout-01/NavUser.vue', content: Layout01NavUserRaw },
      { folder: 'components/blocks/layout-01', name: 'types.ts', path: 'components/blocks/layout-01/types.ts', content: Layout01TypesRaw },
      { folder: 'components/blocks/layout-01', name: 'index.ts', path: 'components/blocks/layout-01/index.ts', content: Layout01IndexRaw },
    ],
  },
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
  {
    name: 'loading-01',
    title: 'Loading 01 — Brand Pulse',
    description: 'Centered brand splash screen with concentric pulsing rings and status message',
    demo: 'loading-01',
    categories: ['loading', 'feedback'],
    minHeight: 540,
    files: [
      { folder: 'components/blocks/loading-01', name: 'LoadingBrand.vue', path: 'components/blocks/loading-01/LoadingBrand.vue', content: Loading01Raw },
      { folder: 'components/blocks/loading-01', name: 'index.ts', path: 'components/blocks/loading-01/index.ts', content: Loading01IndexRaw },
    ],
  },
  {
    name: 'loading-02',
    title: 'Loading 02 — Linear Progress',
    description: 'Minimal boot screen with determinate percentage or indeterminate linear progress bar',
    demo: 'loading-02',
    categories: ['loading', 'feedback'],
    minHeight: 540,
    files: [
      { folder: 'components/blocks/loading-02', name: 'LoadingProgress.vue', path: 'components/blocks/loading-02/LoadingProgress.vue', content: Loading02Raw },
      { folder: 'components/blocks/loading-02', name: 'index.ts', path: 'components/blocks/loading-02/index.ts', content: Loading02IndexRaw },
    ],
  },
  {
    name: 'loading-03',
    title: 'Loading 03 — Minimal Backdrop Overlay',
    description: 'Translucent blur overlay with staggered dots or spinner variant for in-page transitions',
    demo: 'loading-03',
    categories: ['loading', 'feedback'],
    minHeight: 540,
    files: [
      { folder: 'components/blocks/loading-03', name: 'LoadingMinimal.vue', path: 'components/blocks/loading-03/LoadingMinimal.vue', content: Loading03Raw },
      { folder: 'components/blocks/loading-03', name: 'index.ts', path: 'components/blocks/loading-03/index.ts', content: Loading03IndexRaw },
    ],
  },
  {
    name: 'loading-04',
    title: 'Loading 04 — Multi-Step Initialization',
    description: 'Structured step-by-step boot checklist with live status icons, counter and retry action',
    demo: 'loading-04',
    categories: ['loading', 'feedback'],
    minHeight: 540,
    files: [
      { folder: 'components/blocks/loading-04', name: 'LoadingSteps.vue', path: 'components/blocks/loading-04/LoadingSteps.vue', content: Loading04Raw },
      { folder: 'components/blocks/loading-04', name: 'index.ts', path: 'components/blocks/loading-04/index.ts', content: Loading04IndexRaw },
    ],
  },
  {
    name: 'loading-05',
    title: 'Loading 05 — App Shell Skeleton',
    description: 'Full-screen sidebar, header and dashboard skeleton matching layout-01 for zero-CLS loading',
    demo: 'loading-05',
    categories: ['loading', 'feedback'],
    minHeight: 600,
    files: [
      { folder: 'components/blocks/loading-05', name: 'LoadingSkeleton.vue', path: 'components/blocks/loading-05/LoadingSkeleton.vue', content: Loading05Raw },
      { folder: 'components/blocks/loading-05', name: 'index.ts', path: 'components/blocks/loading-05/index.ts', content: Loading05IndexRaw },
    ],
  },
]

export const BLOCKS_BY_NAME: Record<string, BlockRegistryEntry> = Object.fromEntries(
  BLOCKS_LIST.map(entry => [entry.name, entry]),
)
