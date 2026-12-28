<script setup lang="ts">
import type { SidebarProps } from '@/components/ui/sidebar'
import type { LayoutBrand, LayoutNavItem, LayoutProjectItem } from './types'
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
} from '@/components/ui/sidebar'
import AppBrand from './AppBrand.vue'
import NavMain from './NavMain.vue'
import NavProjects from './NavProjects.vue'

const props = withDefaults(defineProps<SidebarProps & {
  brand: LayoutBrand
  navMain: LayoutNavItem[]
  projects: LayoutProjectItem[]
}>(), {
  collapsible: 'icon',
})

const emits = defineEmits<{
  (e: 'navigate', payload: { title: string, url: string, parent?: string }): void
  (e: 'project-action', payload: { action: 'view' | 'share' | 'delete', project: LayoutProjectItem }): void
}>()
</script>

<template>
  <Sidebar :side="props.side" :variant="props.variant" :collapsible="props.collapsible" :class="props.class">
    <SidebarHeader>
      <AppBrand :brand="props.brand">
        <template v-if="$slots.logo" #logo>
          <slot name="logo" />
        </template>
      </AppBrand>
    </SidebarHeader>
    <SidebarContent>
      <NavMain :items="props.navMain" @navigate="emits('navigate', $event)" />
      <NavProjects
        :projects="props.projects"
        @navigate="emits('navigate', $event)"
        @project-action="emits('project-action', $event)"
      />
    </SidebarContent>
    <SidebarRail />
  </Sidebar>
</template>
