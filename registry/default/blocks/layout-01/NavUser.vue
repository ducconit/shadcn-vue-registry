<script setup lang="ts">
import type { LayoutUser } from './types'
import {
  CreditCardIcon,
  Logout01Icon,
  SparklesIcon,
  UserIcon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import { computed } from 'vue'
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const props = defineProps<{
  user: LayoutUser
}>()

const emits = defineEmits<{
  (e: 'action', action: 'upgrade' | 'account' | 'billing' | 'logout'): void
}>()

const fallbackInitials = computed(() => {
  if (props.user.initials)
    return props.user.initials
  return props.user.name
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('') || 'U'
})
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button
        variant="ghost"
        class="h-10 gap-2.5 rounded-lg px-2 text-left"
        aria-label="Open user menu"
      >
        <Avatar size="sm">
          <AvatarImage v-if="props.user.avatar" :src="props.user.avatar" :alt="props.user.name" />
          <AvatarFallback>{{ fallbackInitials }}</AvatarFallback>
        </Avatar>
        <div class="hidden max-w-36 flex-col text-left leading-tight sm:flex">
          <span class="truncate text-sm font-medium text-foreground">
            {{ props.user.name }}
          </span>
          <span class="truncate text-xs text-muted-foreground">
            {{ props.user.email }}
          </span>
        </div>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" class="w-56 rounded-lg">
      <DropdownMenuLabel class="p-0 font-normal">
        <div class="flex items-center gap-2.5 px-2 py-2 text-left text-sm">
          <Avatar size="sm">
            <AvatarImage v-if="props.user.avatar" :src="props.user.avatar" :alt="props.user.name" />
            <AvatarFallback>{{ fallbackInitials }}</AvatarFallback>
          </Avatar>
          <div class="grid flex-1 text-left text-sm leading-tight">
            <span class="truncate font-semibold text-foreground">{{ props.user.name }}</span>
            <span class="truncate text-xs text-muted-foreground">{{ props.user.email }}</span>
          </div>
        </div>
      </DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuItem @click="emits('action', 'upgrade')">
          <HugeiconsIcon :icon="SparklesIcon" :stroke-width="2" />
          <span>Upgrade to Pro</span>
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuItem @click="emits('action', 'account')">
          <HugeiconsIcon :icon="UserIcon" :stroke-width="2" />
          <span>Account</span>
        </DropdownMenuItem>
        <DropdownMenuItem @click="emits('action', 'billing')">
          <HugeiconsIcon :icon="CreditCardIcon" :stroke-width="2" />
          <span>Billing</span>
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuItem variant="destructive" @click="emits('action', 'logout')">
          <HugeiconsIcon :icon="Logout01Icon" :stroke-width="2" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuGroup>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
