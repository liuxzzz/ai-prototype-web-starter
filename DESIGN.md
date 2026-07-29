---
version: alpha
name: AI Prototype Web Starter
description: 面向 AI 快速搭建多端 Web 原型的语义化设计系统。
colors:
  primary: "#fe2642"
  primary-hover: "#ff7385"
  primary-pressed: "#cd001b"
  foreground: "#0a0909"
  foreground-heading: "rgba(0, 0, 0, 0.85)"
  foreground-secondary: "rgba(0, 0, 0, 0.65)"
  foreground-tertiary: "rgba(0, 0, 0, 0.44)"
  foreground-inverse: "#ffffff"
  background: "#ffffff"
  surface-muted: "#f2f2f2"
  surface-faint: "#f7f7f7"
  surface-sidebar: "#f9f9f9"
  surface-canvas: "#f8f8f8"
  border: "#dedede"
  success: "#10b981"
  warning: "#d36a00"
  danger: "#cd001b"
  info: "#3b82f6"
typography:
  sans:
    fontFamily: system-ui, -apple-system, PingFang SC, Noto Sans SC, Microsoft YaHei, sans-serif
  sm:
    fontSize: 14px
    lineHeight: 20px
  base:
    fontSize: 16px
    lineHeight: 22px
  lg:
    fontSize: 18px
    lineHeight: 24px
  page-title:
    fontSize: 28px
    lineHeight: 36px
rounded:
  xs: 2px
  sm: 4px
  md: 8px
  nav: 10px
  lg: 12px
  xl: 16px
  pill: 9999px
  full: 9999px
spacing:
  "0": 0
  "1": 4px
  "2": 8px
  "3": 12px
  "4": 16px
  "6": 24px
  "8": 32px
  "12": 48px
  "16": 64px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.foreground-inverse}"
    rounded: "{rounded.full}"
    height: "{spacing.8}"
---

## Overview

这是一个供产品同学和 AI 编程工具快速搭建多端 Web 原型的设计基础。界面以高对比中性色构成内容层级，以单一品牌色突出主要操作，并通过语义令牌和共享组件保持页面一致。

## Colors

品牌色用于主要操作和关键强调；正文按 foreground、foreground-secondary、foreground-tertiary 逐级降低信息权重。页面画布、侧栏、卡片和分隔线必须使用对应的 surface 与 border 语义色，反馈状态使用 success、warning、danger、info。

## Typography

界面使用 sans 字体栈以覆盖系统字体和常见中文字体。页面标题使用 page-title，正文和控件从 sm、base、lg 中按信息层级选择，不在页面内创建临时字号。

## Layout

布局从移动端流式排列开始，在 pad、pad-lg、pc、pc-lg 语义断点调整结构。页面内容使用 AppShell 提供的侧栏、移动导航和 max-w-content 容器，并只从共享 spacing 比例中选择间距。

## Elevation & Depth

常规层级优先依靠背景与边框区分；需要悬浮层级时只使用 shadow-sm、shadow-card、shadow-modal、shadow-icon。卡片悬停使用已有阴影令牌，模态内容使用 modal 层级。

## Shapes

按钮和输入使用 pill 或 full；导航项使用 nav；卡片与主要内容容器从 lg、xl 中选择。新组件必须复用 rounded 令牌，不添加页面私有圆角。

## Components

页面优先组合 src/shared/ui 的控件及其现有变体。主要操作使用 Button 的 default 变体，次级操作使用 outline 或 secondary；加载与禁用反馈由 Button 自身管理。数据区域使用共享状态组件明确呈现加载、空、错误和正常状态。

## Do's and Don'ts

- Do 在 src/shared/config/design-tokens.ts 中定义新增的颜色、字号、圆角、阴影、间距、断点和动效，再通过语义 Tailwind 类消费。
- Do 让同一 SPA 在 PC、Pad 和移动 H5 上保持完整可用。
- Do 让动画尊重 reduced motion，并优先只改变 transform 和 opacity。
- Don't 在页面或业务组件中创建平行的设计令牌系统或散落的视觉常量。
- Don't 在 src/shared/ui 已有控件时重复实现同类基础控件。
