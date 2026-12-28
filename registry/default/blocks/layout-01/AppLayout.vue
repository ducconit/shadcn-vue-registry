<script setup lang="ts">
import type {
  LayoutBrand,
  LayoutBreadcrumbItem,
  LayoutNavItem,
  LayoutNotification,
  LayoutProjectItem,
  LayoutUser,
} from './types'
import {
  BookOpen01Icon,
  BotIcon,
  CommandLineIcon,
  FrameIcon,
  MapsIcon,
  PieChartIcon,
  Settings02Icon,
} from '@hugeicons/core-free-icons'
import { ref } from 'vue'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Separator } from '@/components/ui/separator'
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar'
import AppSidebar from './AppSidebar.vue'
import FullscreenToggle from './FullscreenToggle.vue'
import GlobalSearch from './GlobalSearch.vue'
import NavUser from './NavUser.vue'
import NotificationsPopover from './NotificationsPopover.vue'

const defaultBrand: LayoutBrand = {
  name: 'Acme Inc',
  subtitle: 'Workspace',
  url: '#',
}

const defaultNavMain: LayoutNavItem[] = [
  {
    title: 'Playground',
    url: '#',
    icon: CommandLineIcon,
    isActive: true,
    items: [
      { title: 'History', url: '#' },
      { title: 'Starred', url: '#' },
      { title: 'Settings', url: '#' },
    ],
  },
  {
    title: 'Models',
    url: '#',
    icon: BotIcon,
    items: [
      { title: 'Genesis', url: '#' },
      { title: 'Explorer', url: '#' },
      { title: 'Quantum', url: '#' },
    ],
  },
  {
    title: 'Documentation',
    url: '#',
    icon: BookOpen01Icon,
    items: [
      { title: 'Introduction', url: '#' },
      { title: 'Get Started', url: '#' },
      { title: 'Tutorials', url: '#' },
    ],
  },
  {
    title: 'Settings',
    url: '#',
    icon: Settings02Icon,
    items: [
      { title: 'General', url: '#' },
      { title: 'Billing', url: '#' },
      { title: 'Security', url: '#' },
    ],
  },
]

const defaultProjects: LayoutProjectItem[] = [
  { name: 'Design Engineering', url: '#', icon: FrameIcon },
  { name: 'Sales & Marketing', url: '#', icon: PieChartIcon },
  { name: 'Travel', url: '#', icon: MapsIcon },
]

const defaultNotifications: LayoutNotification[] = [
  {
    id: '1',
    title: 'Deployment succeeded',
    description: 'Production build v2.4.1 is now live.',
    time: '2 minutes ago',
    read: false,
  },
  {
    id: '2',
    title: 'New comment on Design Engineering',
    description: 'Minh left feedback on the dashboard layout.',
    time: '1 hour ago',
    read: false,
  },
  {
    id: '3',
    title: 'Weekly usage report ready',
    description: 'Your workspace summary is available to download.',
    time: 'Yesterday',
    read: true,
  },
]

const defaultUser: LayoutUser = {
  name: 'shadcn',
  email: 'm@example.com',
  initials: 'SC',
}

const props = withDefaults(defineProps<{
  brand?: LayoutBrand
  navMain?: LayoutNavItem[]
  projects?: LayoutProjectItem[]
  notifications?: LayoutNotification[]
  user?: LayoutUser
  breadcrumbs?: LayoutBreadcrumbItem[]
  defaultOpen?: boolean
}>(), {
  brand: undefined,
  navMain: undefined,
  projects: undefined,
  notifications: undefined,
  user: undefined,
  breadcrumbs: undefined,
  defaultOpen: true,
})

const emits = defineEmits<{
  (e: 'navigate', payload: { title: string, url: string, parent?: string }): void
  (e: 'project-action', payload: { action: 'view' | 'share' | 'delete', project: LayoutProjectItem }): void
  (e: 'user-action', action: 'upgrade' | 'account' | 'billing' | 'logout'): void
}>()

const activeBreadcrumbs = ref<LayoutBreadcrumbItem[]>(
  props.breadcrumbs ?? [
    { label: 'Building Your Application', href: '#' },
    { label: 'Data Fetching' },
  ],
)

function handleNavigate(payload: { title: string, url: string, parent?: string }) {
  activeBreadcrumbs.value = payload.parent
    ? [{ label: payload.parent, href: '#' }, { label: payload.title }]
    : [{ label: payload.title }]
  emits('navigate', payload)
}
</script>

<template>
  <SidebarProvider :default-open="props.defaultOpen">
    <AppSidebar
      :brand="props.brand ?? defaultBrand"
      :nav-main="props.navMain ?? defaultNavMain"
      :projects="props.projects ?? defaultProjects"
      @navigate="handleNavigate"
      @project-action="emits('project-action', $event)"
    >
      <template v-if="$slots.logo" #logo>
        <slot name="logo" />
      </template>
    </AppSidebar>

    <SidebarInset>
      <header class="sticky top-0 z-10 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-border bg-background/95 px-4 backdrop-blur transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
        <!-- Left: Sidebar trigger + Breadcrumbs -->
        <div class="flex min-w-0 items-center gap-2">
          <SidebarTrigger class="-ml-1 shrink-0" />
          <Separator orientation="vertical" class="mr-1 data-[orientation=vertical]:h-4" />
          <Breadcrumb class="min-w-0">
            <BreadcrumbList class="flex-nowrap">
              <template v-for="(crumb, index) in activeBreadcrumbs" :key="`${crumb.label}-${index}`">
                <BreadcrumbItem :class="index < activeBreadcrumbs.length - 1 ? 'hidden md:block' : 'min-w-0'">
                  <BreadcrumbLink v-if="index < activeBreadcrumbs.length - 1" :href="crumb.href ?? '#'">
                    {{ crumb.label }}
                  </BreadcrumbLink>
                  <BreadcrumbPage v-else class="truncate">
                    {{ crumb.label }}
                  </BreadcrumbPage>
                </BreadcrumbItem>
                <BreadcrumbSeparator
                  v-if="index < activeBreadcrumbs.length - 1"
                  class="hidden md:block"
                />
              </template>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <!-- Right: Global Search + Fullscreen + Notifications + UserNav (far right) -->
        <div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <GlobalSearch
            :nav-items="props.navMain ?? defaultNavMain"
            :projects="props.projects ?? defaultProjects"
            @select="handleNavigate"
          />
          <FullscreenToggle />
          <NotificationsPopover :items="props.notifications ?? defaultNotifications" />
          <Separator orientation="vertical" class="hidden data-[orientation=vertical]:h-4 sm:block" />
          <NavUser :user="props.user ?? defaultUser" @action="emits('user-action', $event)" />
        </div>
      </header>

      <main class="flex flex-1 flex-col gap-4 p-4">
        <slot>
          <div class="grid auto-rows-min gap-4 md:grid-cols-3">
            <div class="aspect-video rounded-xl bg-muted/50" />
            <div class="aspect-video rounded-xl bg-muted/50" />
            <div class="aspect-video rounded-xl bg-muted/50" />
          </div>
          <div class="min-h-[380px] flex-1 rounded-xl bg-muted/50 md:min-h-[420px]" />
        </slot>
      </main>
    </SidebarInset>
  </SidebarProvider>
</template>
