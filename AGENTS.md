# AGENTS.md

这是一个供产品同学使用 AI 快速搭建 Web 原型的纯前端脚手架。

## 首次启动（Agent 必读）

- 不要假设产品同学的电脑已经安装 Node.js、pnpm 或其他开发工具。
- 在首次改动或验收项目前，必须按 [Agent 零环境启动手册](docs/agent-startup.md) 完成环境探测、工具安装、依赖安装、服务启动和 HTTP 验收。
- 只有实际访问开发服务返回成功后，才算项目已启动；不能仅以命令未报错作为完成标准。

## 版本分支与代码推送

- 版本分支统一命名为 `feature-V<主版本>.<次版本>`，例如 PRD `V2.1` 对应 `feature-V2.1`。
- 当产品同学明确要求“提交代码”“push”或“推送代码”时，视为已经授权 Agent 完成 `git add`、`git commit` 和 `git push` 的完整流程，不需要再次询问是否推送。
- 执行提交前，Agent 必须先检查当前 Git 分支，并确认当前 PRD 版本。当前对话中没有明确版本时，询问产品同学：“当前的 PRD 版本是什么？”不能只根据分支名称推断版本。
- 将用户确认的版本与当前分支进行对应检查。例如用户确认当前版本是 `V2.1`，当前分支必须是 `feature-V2.1`。
- 如果版本与分支一致，检查待提交变更，添加本次变更，生成清晰的提交信息并创建提交，然后推送到当前版本分支。
- 如果用户确认这是一个尚无对应分支的新版本，先说明准备创建的分支名称并征得用户确认；确认后再创建并切换到新的 `feature-Vx.y` 分支，随后完成提交和推送。
- 如果版本与分支不一致，不得执行 `git add`、`git commit` 或 `git push`。必须向用户说明当前版本、当前分支和预期分支，等待用户确认是切换已有分支还是创建新分支。
- 未经用户确认，不得自行创建、切换、合并或删除版本分支，也不得使用 force push。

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

- 任何 UI 任务开始前先运行 `pnpm ui:skills start`，再按目标执行 `pnpm ui:skills list --category <category>`，最后用 `pnpm ui:skills get <slug>` 只加载最相关的 Skill。通常选 1 个，确有两个独立设计角度时选 2 个，最多 3 个。
- 实现前读取根目录 `DESIGN.md`，并检查 `/components` 展厅、`src/shared/ui` 和 `src/shared/config/design-tokens.ts` 中已有的设计证据；任务目标不清楚时只追问一个关键问题。
- 控件优先使用 `src/shared/ui`，缺少时用 `pnpm dlx shadcn@latest add <name>` 安装。
- 运行时代码中的色值、字号、圆角、阴影、间距、断点和动效只在 `src/shared/config/design-tokens.ts` 定义，页面消费语义 Tailwind 类；设计契约同步记录在 `DESIGN.md`。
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
- 修改设计系统或 `DESIGN.md` 后额外运行 `pnpm design:check`。
- 布局改动需实际检查 1440×900、834×1194、390×844 三档视口。
