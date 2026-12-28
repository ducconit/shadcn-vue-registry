---
title: Layout 01
description: App shell layout with collapsible icon sidebar (brand logo and name, no team switcher) and sticky header with breadcrumbs, global search (⌘K), fullscreen toggle, notifications popover, and right-aligned user menu.
outline: [2, 3]
---

<ComponentHeader
  title="Layout 01"
  description="Collapsible sidebar dashboard shell inspired by sidebar-07 with logo-only brand header, global search (⌘K), fullscreen toggle, notifications popover, and right-aligned user menu."
  registry-item="layout-01"
  type="block"
/>

<BlockViewer block="layout-01" />

## Installation

<InstallTabs
  item="layout-01"
  :dependencies="['@hugeicons/vue', '@hugeicons/core-free-icons']"
  :registry-dependencies="['sidebar', 'breadcrumb', 'collapsible', 'command', 'dropdown-menu', 'popover', 'avatar', 'button', 'separator', 'badge']"
/>

## Usage

```vue
<script setup lang="ts">
import { AppLayout } from '@/components/blocks/layout-01'
</script>

<template>
  <AppLayout>
    <div class="rounded-xl border border-border bg-card p-6">
      Your page content goes here.
    </div>
  </AppLayout>
</template>
```

## Key Features

- **Collapsible Sidebar (`collapsible="icon"`)**: Logo + brand name header (no team switcher), expandable Platform menu, and Projects group with contextual dropdown actions.
- **Global Search (`⌘K` / `Ctrl+K`)**: Compact search pill on desktop and icon trigger on mobile opening an accessible `CommandDialog`.
- **Fullscreen Toggle**: Native Fullscreen API toggle with `fullscreenchange` state tracking and safe fallback when restricted.
- **Notifications Popover**: Interactive notification feed with unread indicator dot, count badge, click-to-toggle read state, and **Mark all read**.
- **Header UserNav (far right)**: Compact avatar dropdown moved out of the sidebar footer to the top-right corner of the header.

## API Reference

### `AppLayout` Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brand` | `LayoutBrand` | `Acme Inc / Workspace` | Logo link, brand name, and optional subtitle. |
| `navMain` | `LayoutNavItem[]` | demo platform items | Collapsible primary sidebar navigation items. |
| `projects` | `LayoutProjectItem[]` | demo project items | Project list with View / Share / Delete actions. |
| `notifications` | `LayoutNotification[]` | demo notifications | Feed shown inside the notifications popover. |
| `user` | `LayoutUser` | `shadcn` | Profile shown in the top-right `UserNav` menu. |
| `breadcrumbs` | `LayoutBreadcrumbItem[]` | demo breadcrumbs | Initial breadcrumb trail (updates on navigation). |
| `defaultOpen` | `boolean` | `true` | Initial expanded state of the sidebar. |

### Events

| Event | Payload | Description |
| --- | --- | --- |
| `navigate` | `{ title, url, parent? }` | Fired when clicking a sidebar link or choosing a search result. |
| `project-action` | `{ action: 'view' \| 'share' \| 'delete', project }` | Fired from a project row's dropdown menu. |
| `user-action` | `'upgrade' \| 'account' \| 'billing' \| 'logout'` | Fired from the top-right `UserNav` menu. |
