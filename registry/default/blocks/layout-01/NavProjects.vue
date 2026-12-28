<script setup lang="ts">
import type { LayoutProjectItem } from './types'
import {
  Delete02Icon,
  Folder01Icon,
  MoreHorizontalIcon,
  Share01Icon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar'

const props = withDefaults(defineProps<{
  label?: string
  projects: LayoutProjectItem[]
}>(), {
  label: 'Projects',
})

const emits = defineEmits<{
  (e: 'navigate', payload: { title: string, url: string, parent?: string }): void
  (e: 'project-action', payload: { action: 'view' | 'share' | 'delete', project: LayoutProjectItem }): void
}>()

const { isMobile } = useSidebar()

function handleProjectClick(event: MouseEvent, item: LayoutProjectItem) {
  if (item.url === '#')
    event.preventDefault()
  emits('navigate', { title: item.name, url: item.url, parent: props.label })
}
</script>

<template>
  <SidebarGroup class="group-data-[collapsible=icon]:hidden">
    <SidebarGroupLabel>{{ props.label }}</SidebarGroupLabel>
    <SidebarMenu>
      <SidebarMenuItem v-for="item in props.projects" :key="item.name">
        <SidebarMenuButton as-child>
          <a :href="item.url" @click="handleProjectClick($event, item)">
            <HugeiconsIcon v-if="item.icon" :icon="item.icon" :stroke-width="2" />
            <span>{{ item.name }}</span>
          </a>
        </SidebarMenuButton>
        <DropdownMenu>
          <DropdownMenuTrigger as-child>
            <SidebarMenuAction show-on-hover>
              <HugeiconsIcon :icon="MoreHorizontalIcon" :stroke-width="2" />
              <span class="sr-only">More</span>
            </SidebarMenuAction>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            class="w-48 rounded-lg"
            :side="isMobile ? 'bottom' : 'right'"
            :align="isMobile ? 'end' : 'start'"
          >
            <DropdownMenuGroup>
              <DropdownMenuItem @click="emits('project-action', { action: 'view', project: item })">
                <HugeiconsIcon :icon="Folder01Icon" :stroke-width="2" class="text-muted-foreground" />
                <span>View Project</span>
              </DropdownMenuItem>
              <DropdownMenuItem @click="emits('project-action', { action: 'share', project: item })">
                <HugeiconsIcon :icon="Share01Icon" :stroke-width="2" class="text-muted-foreground" />
                <span>Share Project</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem
                variant="destructive"
                @click="emits('project-action', { action: 'delete', project: item })"
              >
                <HugeiconsIcon :icon="Delete02Icon" :stroke-width="2" />
                <span>Delete Project</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuButton class="text-sidebar-foreground/70">
          <HugeiconsIcon :icon="MoreHorizontalIcon" :stroke-width="2" class="text-sidebar-foreground/70" />
          <span>More</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  </SidebarGroup>
</template>
