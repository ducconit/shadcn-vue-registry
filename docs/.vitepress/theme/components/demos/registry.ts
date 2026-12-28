import type { Component } from 'vue'
import Layout01BlockDemo from './Layout01BlockDemo.vue'
import Layout01BlockRaw from './Layout01BlockDemo.vue?raw'
import Loading01BlockDemo from './Loading01BlockDemo.vue'
import Loading01BlockRaw from './Loading01BlockDemo.vue?raw'
import Loading02BlockDemo from './Loading02BlockDemo.vue'
import Loading02BlockRaw from './Loading02BlockDemo.vue?raw'
import Loading03BlockDemo from './Loading03BlockDemo.vue'
import Loading03BlockRaw from './Loading03BlockDemo.vue?raw'
import Loading04BlockDemo from './Loading04BlockDemo.vue'
import Loading04BlockRaw from './Loading04BlockDemo.vue?raw'
import Loading05BlockDemo from './Loading05BlockDemo.vue'
import Loading05BlockRaw from './Loading05BlockDemo.vue?raw'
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
  'loading-01': {
    title: 'Loading 01 — Brand Pulse Splash',
    component: Loading01BlockDemo,
    rawCode: Loading01BlockRaw,
    minHeight: 540,
    fullBleed: true,
  },
  'loading-02': {
    title: 'Loading 02 — Linear Progress Splash',
    component: Loading02BlockDemo,
    rawCode: Loading02BlockRaw,
    minHeight: 540,
    fullBleed: true,
  },
  'loading-03': {
    title: 'Loading 03 — Minimal Backdrop Overlay',
    component: Loading03BlockDemo,
    rawCode: Loading03BlockRaw,
    minHeight: 540,
    fullBleed: true,
  },
  'loading-04': {
    title: 'Loading 04 — Multi-Step Initialization',
    component: Loading04BlockDemo,
    rawCode: Loading04BlockRaw,
    minHeight: 540,
    fullBleed: true,
  },
  'loading-05': {
    title: 'Loading 05 — App Shell Skeleton',
    component: Loading05BlockDemo,
    rawCode: Loading05BlockRaw,
    minHeight: 600,
    fullBleed: true,
  },
}
