---
title: Screen Loading
description: Five accessible full-screen loading blocks — brand pulse splash, linear progress, minimal blur overlay, multi-step initialization, and app shell skeleton.
outline: [2, 3]
---

<ComponentHeader
  title="Screen Loading"
  description="Five production-ready full-screen loading blocks built with default shadcn-vue semantic tokens, HugeIcons, tabular numerals, and prefers-reduced-motion support."
  registry-item="loading-01"
  type="block"
/>

## 01 — Brand Pulse (`loading-01`)

Centered logo splash screen with dual concentric pulsing rings, subtle grid backdrop, and spinning status line.

<BlockViewer block="loading-01" />

<InstallTabs
  item="loading-01"
  :dependencies="['@hugeicons/vue', '@hugeicons/core-free-icons']"
/>

## 02 — Linear Progress (`loading-02`)

Clean editorial boot screen supporting determinate percentage (`0–100` with `tabular-nums`) or indeterminate sliding bar when `progress` is omitted.

<BlockViewer block="loading-02" />

<InstallTabs item="loading-02" />

## 03 — Minimal Backdrop Overlay (`loading-03`)

Translucent backdrop-blur overlay with staggered bouncing dots or a spinner variant (`variant="dots" | "spinner"`).

<BlockViewer block="loading-03" />

<InstallTabs
  item="loading-03"
  :dependencies="['@hugeicons/vue', '@hugeicons/core-free-icons']"
/>

## 04 — Multi-Step Initialization (`loading-04`)

Structured initialization checklist card displaying `pending`, `active`, `done`, and `error` states with live progress counter and retry button on failure.

<BlockViewer block="loading-04" />

<InstallTabs
  item="loading-04"
  :dependencies="['@hugeicons/vue', '@hugeicons/core-free-icons']"
  :registry-dependencies="['button']"
/>

## 05 — App Shell Skeleton (`loading-05`)

Full-bleed dashboard skeleton matching `layout-01` (collapsible sidebar area, sticky header, 3 KPI cards, and table card) for zero-CLS page transitions.

<BlockViewer block="loading-05" />

<InstallTabs
  item="loading-05"
  :registry-dependencies="['skeleton']"
/>

## API Reference

All five components accept `fullscreen?: boolean` (defaults to `true` using `fixed inset-0 z-50`; set `:fullscreen="false"` for embedded containers) and `class?: HTMLAttributes['class']`.

| Block | Component | Key Props | Slots / Events |
| --- | --- | --- | --- |
| `loading-01` | `LoadingBrand` | `brandName`, `message`, `fullscreen` | `#logo`, `#default` |
| `loading-02` | `LoadingProgress` | `title`, `message`, `progress?`, `fullscreen` | `#logo` |
| `loading-03` | `LoadingMinimal` | `label`, `description?`, `variant` (`'dots' \| 'spinner'`), `blur`, `fullscreen` | — |
| `loading-04` | `LoadingSteps` | `title`, `description`, `steps: LoadingStep[]`, `fullscreen` | `@retry` |
| `loading-05` | `LoadingSkeleton` | `showSidebar`, `fullscreen` | — |
