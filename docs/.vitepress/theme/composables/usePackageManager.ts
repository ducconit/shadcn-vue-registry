import { onMounted, ref } from 'vue'

export type PackageManager = 'pnpm' | 'npm' | 'yarn' | 'bun'

export const PACKAGE_MANAGERS: PackageManager[] = ['pnpm', 'npm', 'yarn', 'bun']

const STORAGE_KEY = 'shadcn-vue-registry:pm'

// Shared module-level ref so every switcher stays in sync across pages
const manager = ref<PackageManager>('pnpm')
let hydrated = false

function isValidPm(value: unknown): value is PackageManager {
  return typeof value === 'string' && PACKAGE_MANAGERS.includes(value as PackageManager)
}

export function usePackageManager() {
  onMounted(() => {
    if (hydrated || typeof window === 'undefined')
      return
    hydrated = true
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (isValidPm(saved))
        manager.value = saved
    }
    catch {
      // Ignore storage errors
    }
  })

  function setManager(next: PackageManager) {
    manager.value = next
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, next)
      }
      catch {
        // Ignore storage errors
      }
    }
  }

  function dlxCommand(args: string): string {
    switch (manager.value) {
      case 'pnpm':
        return `pnpm dlx shadcn-vue@latest ${args}`
      case 'yarn':
        return `yarn dlx shadcn-vue@latest ${args}`
      case 'bun':
        return `bunx --bun shadcn-vue@latest ${args}`
      default:
        return `npx shadcn-vue@latest ${args}`
    }
  }

  function addDepsCommand(deps: string[]): string {
    const joined = deps.join(' ')
    switch (manager.value) {
      case 'pnpm':
        return `pnpm add ${joined}`
      case 'yarn':
        return `yarn add ${joined}`
      case 'bun':
        return `bun add ${joined}`
      default:
        return `npm install ${joined}`
    }
  }

  return {
    manager,
    managers: PACKAGE_MANAGERS,
    setManager,
    dlxCommand,
    addDepsCommand,
  }
}
