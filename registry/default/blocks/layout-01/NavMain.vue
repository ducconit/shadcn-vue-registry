<script setup lang="ts">
import type { LayoutNavItem } from './types'
import { ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '@/components/ui/sidebar'

const props = withDefaults(defineProps<{
  label?: string
  items: LayoutNavItem[]
}>(), {
  label: 'Platform',
})

const emits = defineEmits<{
  (e: 'navigate', payload: { title: string, url: string, parent?: string }): void
}>()

function handleClick(event: MouseEvent, title: string, url: string, parent?: string) {
  if (url === '#')
    event.preventDefault()
  emits('navigate', { title, url, parent })
}
</script>

<template>
  <SidebarGroup>
    <SidebarGroupLabel>{{ props.label }}</SidebarGroupLabel>
    <SidebarMenu>
      <Collapsible
        v-for="item in props.items"
        :key="item.title"
        as-child
        :default-open="item.isActive"
        class="group/collapsible"
      >
        <SidebarMenuItem>
          <CollapsibleTrigger as-child>
            <SidebarMenuButton :tooltip="item.title">
              <HugeiconsIcon v-if="item.icon" :icon="item.icon" :stroke-width="2" />
              <span>{{ item.title }}</span>
              <HugeiconsIcon
                v-if="item.items?.length"
                :icon="ArrowRight01Icon"
                :stroke-width="2"
                class="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90"
              />
            </SidebarMenuButton>
          </CollapsibleTrigger>
          <CollapsibleContent v-if="item.items?.length">
            <SidebarMenuSub>
              <SidebarMenuSubItem v-for="subItem in item.items" :key="subItem.title">
                <SidebarMenuSubButton as-child>
                  <a
                    :href="subItem.url"
                    @click="handleClick($event, subItem.title, subItem.url, item.title)"
                  >
                    <span>{{ subItem.title }}</span>
                  </a>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            </SidebarMenuSub>
          </CollapsibleContent>
        </SidebarMenuItem>
      </Collapsible>
    </SidebarMenu>
  </SidebarGroup>
</template>
