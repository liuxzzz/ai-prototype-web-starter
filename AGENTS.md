# AGENTS.md

这是一个供产品同学使用 AI 快速搭建 Web 原型的纯前端脚手架。

## 首次启动（Agent 必读）

- 不要假设产品同学的电脑已经安装 Node.js、pnpm 或其他开发工具。
- 在首次改动或验收项目前，必须按 [Agent 零环境启动手册](docs/agent-startup.md) 完成环境探测、工具安装、依赖安装、服务启动和 HTTP 验收。
- 只有实际访问开发服务返回成功后，才算项目已启动；不能仅以命令未报错作为完成标准。

## 技术栈

- Vite + React 19 + TypeScript
- Tailwind CSS v4
- shadcn/ui new-york 风格（Radix）
- React Router、TanStack Query、Zustand、React Hook Form、Zod、motion/react

## FSD 边界

源码使用 `app → pages → widgets → features → entities → shared` 六层，依赖只能从左向右。不同切片之间只通过各自的 `index.ts` 公共 API 连接，禁止穿透内部目录。

- `app`：路由、Provider、全局错误边界和组合根。
- `pages`：路由页面，只做页面级组合。
- `widgets`：可独立复用的大块 UI。
- `features`：用户可感知的交互能力。
- `entities`：稳定领域对象及其 UI、状态和请求。
- `shared`：无业务语义的 UI、工具、样式、资源和配置。

## UI 与设计

- 控件优先使用 `src/shared/ui`，缺少时用 `pnpm dlx shadcn@latest add <name>` 安装。
- 色值、字号、圆角、阴影、间距、断点和动效只在 `src/shared/config/design-tokens.ts` 定义，页面消费语义 Tailwind 类。
- 逻辑复杂的组件应把状态和动作提取到 Hook；一个组件只承担一个清晰职责。
- 动画必须尊重 reduced motion，优先只改变 transform 和 opacity。

## 状态与数据

- 服务端数据：TanStack Query。
- 跨页面客户端状态：Zustand。
- 表单：React Hook Form + Zod。
- 需要刷新或分享保留的筛选：URL search params。
- 数据视图显式覆盖加载、空、错误和正常四态。

## 响应式与验收

- 同一 SPA 必须覆盖 PC、Pad 和移动 H5。
- 优先使用流式布局与 `pad`、`pad-lg`、`pc`、`pc-lg` 语义断点。
- 完成改动后运行 `pnpm typecheck && pnpm lint && pnpm test && pnpm build`。
- 布局改动需实际检查 1440×900、834×1194、390×844 三档视口。
