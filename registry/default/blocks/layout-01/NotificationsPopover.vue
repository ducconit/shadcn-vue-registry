<script setup lang="ts">
import type { LayoutNotification } from './types'
import { Notification01Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import { computed, ref, watch } from 'vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Separator } from '@/components/ui/separator'

const props = withDefaults(defineProps<{
  items?: LayoutNotification[]
}>(), {
  items: () => [],
})

const notifications = ref<LayoutNotification[]>(props.items.map(n => ({ ...n })))

watch(
  () => props.items,
  (next) => {
    notifications.value = next.map(n => ({ ...n }))
  },
  { deep: true },
)

const unreadCount = computed(() =>
  notifications.value.filter(item => !item.read).length,
)

function toggleRead(id: string) {
  const target = notifications.value.find(item => item.id === id)
  if (target)
    target.read = !target.read
}

function markAllRead() {
  for (const item of notifications.value) {
    item.read = true
  }
}
</script>

<template>
  <Popover>
    <PopoverTrigger as-child>
      <Button
        variant="ghost"
        size="icon"
        class="relative size-8"
        aria-label="Notifications"
      >
        <HugeiconsIcon :icon="Notification01Icon" :stroke-width="2" />
        <span
          v-if="unreadCount > 0"
          class="absolute top-1.5 right-1.5 size-2 rounded-full bg-destructive ring-2 ring-background"
          aria-hidden="true"
        />
      </Button>
    </PopoverTrigger>
    <PopoverContent align="end" class="w-80 p-0">
      <div class="flex items-center justify-between px-4 py-3">
        <div class="flex items-center gap-2">
          <span class="text-sm font-semibold">Notifications</span>
          <Badge v-if="unreadCount > 0" variant="secondary">{{ unreadCount }}</Badge>
        </div>
        <Button
          v-if="unreadCount > 0"
          variant="ghost"
          size="sm"
          class="h-7 px-2 text-xs text-muted-foreground"
          @click="markAllRead"
        >
          <HugeiconsIcon :icon="Tick02Icon" data-icon="inline-start" :stroke-width="2" />
          Mark all read
        </Button>
      </div>
      <Separator />
      <div v-if="notifications.length" class="flex max-h-80 flex-col overflow-y-auto">
        <button
          v-for="item in notifications"
          :key="item.id"
          type="button"
          class="flex items-start gap-3 border-b border-border px-4 py-3 text-left transition-colors last:border-b-0 hover:bg-muted/50"
          @click="toggleRead(item.id)"
        >
          <span
            class="mt-1.5 size-2 shrink-0 rounded-full"
            :class="item.read ? 'bg-transparent' : 'bg-primary'"
            aria-hidden="true"
          />
          <div class="flex min-w-0 flex-1 flex-col gap-0.5">
            <span class="truncate text-sm font-medium text-foreground">{{ item.title }}</span>
            <span class="text-xs text-muted-foreground">{{ item.description }}</span>
            <span class="text-[11px] text-muted-foreground/80">{{ item.time }}</span>
          </div>
        </button>
      </div>
      <div v-else class="px-4 py-8 text-center text-xs text-muted-foreground">
        You're all caught up.
      </div>
    </PopoverContent>
  </Popover>
</template>
