<script setup lang="ts">
import type { LayoutBrand } from './types'
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'

const props = defineProps<{
  brand: LayoutBrand
}>()
</script>

<template>
  <SidebarMenu>
    <SidebarMenuItem>
      <SidebarMenuButton size="lg" as-child>
        <a :href="props.brand.url ?? '#'" @click="props.brand.url ? undefined : $event.preventDefault()">
          <slot name="logo">
            <div class="flex aspect-square size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
              <svg viewBox="0 0 24 24" fill="none" class="size-4" aria-hidden="true">
                <line x1="16.2" y1="6.8" x2="7.8" y2="17.2" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
                <line x1="17.4" y1="12.4" x2="13.2" y2="17.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" opacity="0.55" />
                <line x1="6.5" y1="8.6" x2="10" y2="8.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" />
              </svg>
            </div>
          </slot>
          <div class="grid flex-1 text-left text-sm leading-tight">
            <span class="truncate font-semibold">{{ props.brand.name }}</span>
            <span v-if="props.brand.subtitle" class="truncate text-xs text-muted-foreground">
              {{ props.brand.subtitle }}
            </span>
          </div>
        </a>
      </SidebarMenuButton>
    </SidebarMenuItem>
  </SidebarMenu>
</template>
