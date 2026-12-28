<script setup lang="ts">
import type { LayoutNavItem, LayoutProjectItem } from './types'
import { Search01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { Button } from '@/components/ui/button'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command'

const props = withDefaults(defineProps<{
  navItems?: LayoutNavItem[]
  projects?: LayoutProjectItem[]
  placeholder?: string
}>(), {
  navItems: () => [],
  projects: () => [],
  placeholder: 'Search...',
})

const emits = defineEmits<{
  (e: 'select', payload: { title: string, url: string, parent?: string }): void
}>()

const open = ref(false)

function handleKeydown(event: KeyboardEvent) {
  if ((event.key === 'k' || event.key === 'K') && (event.metaKey || event.ctrlKey)) {
    event.preventDefault()
    open.value = !open.value
  }
}

function selectItem(title: string, url: string, parent?: string) {
  open.value = false
  emits('select', { title, url, parent })
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<template>
  <div>
    <!-- Desktop compact search pill -->
    <Button
      variant="outline"
      size="sm"
      class="hidden h-8 w-44 justify-between gap-2 text-muted-foreground sm:inline-flex md:w-56"
      @click="open = true"
    >
      <span class="inline-flex items-center gap-2 truncate">
        <HugeiconsIcon :icon="Search01Icon" :stroke-width="2" />
        <span class="truncate">{{ props.placeholder }}</span>
      </span>
      <kbd class="pointer-events-none inline-flex h-5 shrink-0 items-center rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
        ⌘K
      </kbd>
    </Button>

    <!-- Mobile icon trigger -->
    <Button
      variant="ghost"
      size="icon"
      class="size-8 sm:hidden"
      aria-label="Global search"
      @click="open = true"
    >
      <HugeiconsIcon :icon="Search01Icon" :stroke-width="2" />
    </Button>

    <CommandDialog
      v-model:open="open"
      title="Global Search"
      description="Search navigation pages, projects, and quick actions."
    >
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup v-if="props.navItems.length" heading="Platform">
          <template v-for="item in props.navItems" :key="item.title">
            <template v-if="item.items?.length">
              <CommandItem
                v-for="sub in item.items"
                :key="`${item.title}-${sub.title}`"
                :value="`${item.title} ${sub.title}`"
                @select="selectItem(sub.title, sub.url, item.title)"
              >
                <HugeiconsIcon v-if="item.icon" :icon="item.icon" :stroke-width="2" />
                <span>{{ item.title }} — {{ sub.title }}</span>
              </CommandItem>
            </template>
            <CommandItem
              v-else
              :value="item.title"
              @select="selectItem(item.title, item.url)"
            >
              <HugeiconsIcon v-if="item.icon" :icon="item.icon" :stroke-width="2" />
              <span>{{ item.title }}</span>
            </CommandItem>
          </template>
        </CommandGroup>

        <CommandSeparator v-if="props.navItems.length && props.projects.length" />

        <CommandGroup v-if="props.projects.length" heading="Projects">
          <CommandItem
            v-for="project in props.projects"
            :key="project.name"
            :value="project.name"
            @select="selectItem(project.name, project.url, 'Projects')"
          >
            <HugeiconsIcon v-if="project.icon" :icon="project.icon" :stroke-width="2" />
            <span>{{ project.name }}</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  </div>
</template>
