import type { Component } from 'vue'
import Layout01BlockDemo from './Layout01BlockDemo.vue'
import Layout01BlockRaw from './Layout01BlockDemo.vue?raw'
import Login01BlockDemo from './Login01BlockDemo.vue'
import Login01BlockRaw from './Login01BlockDemo.vue?raw'
import PasswordBasicDemo from './PasswordBasicDemo.vue'
import PasswordBasicRaw from './PasswordBasicDemo.vue?raw'
import PasswordFormBlockDemo from './PasswordFormBlockDemo.vue'
import PasswordFormBlockRaw from './PasswordFormBlockDemo.vue?raw'
import PasswordGeneratorDemo from './PasswordGeneratorDemo.vue'
import PasswordGeneratorRaw from './PasswordGeneratorDemo.vue?raw'
import PasswordStrengthDemo from './PasswordStrengthDemo.vue'
import PasswordStrengthRaw from './PasswordStrengthDemo.vue?raw'

export interface DemoEntry {
  title: string
  component: Component
  rawCode: string
  minHeight: number
  fullBleed?: boolean
}

export const DEMO_REGISTRY: Record<string, DemoEntry> = {
  'password-basic': {
    title: 'Basic Password Input',
    component: PasswordBasicDemo,
    rawCode: PasswordBasicRaw,
    minHeight: 170,
  },
  'password-strength': {
    title: 'Password Strength & Requirements',
    component: PasswordStrengthDemo,
    rawCode: PasswordStrengthRaw,
    minHeight: 290,
  },
  'password-generator': {
    title: 'Password Generator & Copy',
    component: PasswordGeneratorDemo,
    rawCode: PasswordGeneratorRaw,
    minHeight: 190,
  },
  'password-form': {
    title: 'Password Form Block',
    component: PasswordFormBlockDemo,
    rawCode: PasswordFormBlockRaw,
    minHeight: 460,
  },
  'login-01': {
    title: 'Login 01 — Split-Screen Authentication',
    component: Login01BlockDemo,
    rawCode: Login01BlockRaw,
    minHeight: 620,
  },
  'layout-01': {
    title: 'Layout 01 — Sidebar & Header App Shell',
    component: Layout01BlockDemo,
    rawCode: Layout01BlockRaw,
    minHeight: 680,
    fullBleed: true,
  },
}
