import type { ComputedRef, InjectionKey, Ref } from 'vue'
import { inject } from 'vue'

export interface PasswordRequirement {
  id: string
  label: string
  test: (password: string) => boolean
}

export interface PasswordRequirementResult extends PasswordRequirement {
  met: boolean
}

export type PasswordStrengthLevel = 0 | 1 | 2 | 3 | 4

export interface PasswordStrengthResult {
  score: PasswordStrengthLevel
  label: string
  percentage: number
  metCount: number
  totalCount: number
  results: PasswordRequirementResult[]
}

export interface PasswordGeneratorOptions {
  length?: number
  uppercase?: boolean
  lowercase?: boolean
  numbers?: boolean
  symbols?: boolean
}

export interface PasswordContext {
  modelValue: Ref<string>
  visible: Ref<boolean>
  disabled: ComputedRef<boolean>
  invalid: ComputedRef<boolean>
  copied: Ref<boolean>
  requirements: ComputedRef<PasswordRequirementResult[]>
  strength: ComputedRef<PasswordStrengthResult>
  toggleVisibility: () => void
  copyPassword: () => Promise<boolean>
  generatePassword: (options?: PasswordGeneratorOptions, reveal?: boolean) => string
}

export const PASSWORD_CONTEXT_KEY: InjectionKey<PasswordContext> = Symbol('PASSWORD_CONTEXT')

export const DEFAULT_PASSWORD_REQUIREMENTS: PasswordRequirement[] = [
  {
    id: 'min-length',
    label: 'At least 8 characters',
    test: password => password.length >= 8,
  },
  {
    id: 'lowercase',
    label: 'At least one lowercase letter',
    test: password => /[a-z]/.test(password),
  },
  {
    id: 'uppercase',
    label: 'At least one uppercase letter',
    test: password => /[A-Z]/.test(password),
  },
  {
    id: 'number',
    label: 'At least one number',
    test: password => /\d/.test(password),
  },
  {
    id: 'symbol',
    label: 'At least one special character',
    test: password => /[^A-Za-z0-9]/.test(password),
  },
]

export const DEFAULT_STRENGTH_LABELS: Record<PasswordStrengthLevel, string> = {
  0: 'Empty',
  1: 'Weak',
  2: 'Fair',
  3: 'Good',
  4: 'Strong',
}

export function evaluatePasswordStrength(
  password: string,
  requirements: PasswordRequirement[] = DEFAULT_PASSWORD_REQUIREMENTS,
): PasswordStrengthResult {
  const results = requirements.map(rule => ({
    ...rule,
    met: rule.test(password),
  }))

  const totalCount = results.length
  const metCount = results.filter(item => item.met).length

  if (!password) {
    return {
      score: 0,
      label: DEFAULT_STRENGTH_LABELS[0],
      percentage: 0,
      metCount: 0,
      totalCount,
      results,
    }
  }

  const ratio = totalCount > 0 ? metCount / totalCount : 0
  let score: PasswordStrengthLevel = 1

  if (ratio >= 1 && password.length >= 10) {
    score = 4
  }
  else if (ratio >= 0.8) {
    score = 3
  }
  else if (ratio >= 0.5) {
    score = 2
  }
  else {
    score = 1
  }

  return {
    score,
    label: DEFAULT_STRENGTH_LABELS[score],
    percentage: (score / 4) * 100,
    metCount,
    totalCount,
    results,
  }
}

function getCryptoRandomInt(max: number): number {
  if (max <= 1)
    return 0

  const cryptoObj = globalThis.crypto
  if (cryptoObj && typeof cryptoObj.getRandomValues === 'function') {
    const array = new Uint32Array(1)
    const limit = Math.floor(0x100000000 / max) * max
    let value = 0
    do {
      cryptoObj.getRandomValues(array)
      value = array[0] ?? 0
    } while (value >= limit)
    return value % max
  }

  return Math.floor(Math.random() * max)
}

export function generateSecurePassword(options: PasswordGeneratorOptions = {}): string {
  const {
    length = 16,
    uppercase = true,
    lowercase = true,
    numbers = true,
    symbols = true,
  } = options

  const charsets: string[] = []
  if (lowercase)
    charsets.push('abcdefghijkmnopqrstuvwxyz')
  if (uppercase)
    charsets.push('ABCDEFGHJKLMNPQRSTUVWXYZ')
  if (numbers)
    charsets.push('23456789')
  if (symbols)
    charsets.push('!@#$%^&*()-_=+[]{}?')

  if (charsets.length === 0) {
    charsets.push('abcdefghijkmnopqrstuvwxyz', 'ABCDEFGHJKLMNPQRSTUVWXYZ', '23456789')
  }

  const targetLength = Math.max(length, charsets.length)
  const pool = charsets.join('')
  const chars: string[] = []

  for (const charset of charsets) {
    chars.push(charset[getCryptoRandomInt(charset.length)]!)
  }

  while (chars.length < targetLength) {
    chars.push(pool[getCryptoRandomInt(pool.length)]!)
  }

  for (let i = chars.length - 1; i > 0; i--) {
    const j = getCryptoRandomInt(i + 1)
    const temp = chars[i]!
    chars[i] = chars[j]!
    chars[j] = temp
  }

  return chars.join('')
}

export function usePasswordContext(componentName: string): PasswordContext {
  const context = inject(PASSWORD_CONTEXT_KEY, null)
  if (!context) {
    throw new Error(`<${componentName}> must be used inside a <Password> component.`)
  }
  return context
}
