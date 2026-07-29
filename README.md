# AI Prototype Web Starter

一个给产品同学和 AI 编程工具使用的纯 Web 原型脚手架。它保留成熟项目的 React 技术栈、FSD 分层、shadcn/ui 控件和语义设计系统，但不包含任何登录、支付、内容、生成、用户或后端业务代码。

## 快速开始

```bash
pnpm install
pnpm dev
```

打开 `http://127.0.0.1:5173`。组件与设计元素可在 `/components` 查看。

## 保留内容

- Vite + React 19 + TypeScript
- Tailwind CSS v4 + shadcn/ui new-york
- FSD：`app → pages → widgets → features → entities → shared`
- React Router、TanStack Query、Zustand、React Hook Form、Zod、motion/react
- 通用按钮、输入、Tab、Dialog、Sheet、Popover、Toast、状态视图、分页、二维码和视频预览组件
- 品牌色、语义色、字号、圆角、间距、阴影、响应式断点和动效令牌
- PC、Pad、移动 H5 三端响应式壳层

## 常用命令

```bash
pnpm ui:skills start
pnpm design:check
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## AI Skills

项目内置 `ui-skills-root`、`react-design`、`react-patterns` 三个项目级 Skill：

- `ui-skills-root` 按任务主题路由到 [UI Skills](https://www.ui-skills.com/) 中最小可用的设计上下文；运行 `pnpm ui:skills start` 开始。
- Codex 从 `.agents/skills/` 自动发现项目 Skill；Claude Code 从 `.claude/skills/` 自动发现同步副本。
- `.agents/skills/` 是编辑源；新增或更新 Skill 后运行 `pnpm skills:sync`，提交前运行 `pnpm skills:check` 防止两端漂移。
- `skills-lock.json` 锁定从 UI Skills 安装的根路由 Skill；更新时运行 `npx skills update ui-skills-root --project --yes`，随后重新同步。

完整 UI 设计闭环见 [docs/ui-design-workflow.md](docs/ui-design-workflow.md)，持久化设计契约见 [DESIGN.md](DESIGN.md)。详细分层与 AI 提示词建议见 [docs/architecture.md](docs/architecture.md)，给 AI 的仓库约束见 [AGENTS.md](AGENTS.md)。

## 设计原则

业务代码写进对应 FSD 切片；无业务语义的能力才进入 `shared`。页面优先组合已有组件和语义令牌，避免把一次性样式扩散为新的设计系统。
