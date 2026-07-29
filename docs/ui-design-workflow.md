# UI 设计工作流

这套流程把 UI Skills 的“先路由、再加载最小上下文”接入本项目，同时保留现有 FSD、语义设计令牌和多端验收规则。不要预先加载整个技能库；每个任务只为当前问题选择最相关的设计指导。

## 1. 定义任务

开始前明确页面目标、核心用户路径、已有参考、数据四态，以及 PC、Pad、移动端的关键差异。若这些信息不足以决定产品形态，只补问一个最关键的问题。

推荐任务描述：

> 为活动列表增加筛选与结果区。筛选写入 URL，覆盖加载、空、错误和正常状态，复用现有 AppShell 与 shared/ui，并在 PC、Pad、390px 手机上可用。

## 2. 路由到最小 Skill

先读取根路由规则，再查看最可能相关的分类并加载具体 Skill：

```bash
pnpm ui:skills start
pnpm ui:skills categories
pnpm ui:skills list --category visual
pnpm ui:skills get <slug>
```

选择数量遵循以下边界：

- 单一页面或单一问题优先 1 个 Skill。
- 同时存在两个独立角度，例如视觉层级与动效，可选 2 个。
- 只有跨页面审查、重设计或多表面任务才可选 3 个，禁止超过 3 个。

常见目标与首选分类：

| 任务目标 | 优先分类 |
| --- | --- |
| 视觉层级、排版、精修 | `visual`、`craft`、`typography` |
| 表单、键盘、焦点与对比度 | `accessibility` |
| 过渡、反馈和动效性能 | `motion`、`interaction`、`performance` |
| React、Tailwind、shadcn/ui 实现 | `frontend`、`systems` |
| UI 回归与浏览器验收 | `testing`、`tooling` |

## 3. 读取项目设计证据

加载具体 Skill 后，按以下顺序收集证据：

1. 阅读根目录 `DESIGN.md` 与 `AGENTS.md`。
2. 在 `/components` 展厅确认已有组件和状态。
3. 检查 `src/shared/ui` 与 `src/shared/config/design-tokens.ts`。
4. 检查目标页面及相邻页面的真实使用方式。

`DESIGN.md` 记录供人和 AI 使用的设计契约，`design-tokens.ts` 是运行时代码的令牌来源。新颜色、字号、圆角、阴影、间距、断点或动效必须同时更新二者，页面只消费语义类；不要把某个页面的偶然写法升级为全局规则。

## 4. 按 FSD 实现

页面只做组合，交互能力进入 features，稳定领域对象进入 entities，可复用大区块进入 widgets，无业务语义的能力才进入 shared。不同切片只从 `index.ts` 公共 API 连接。

实现过程中同时满足：

- 优先复用 `src/shared/ui`，缺失控件再通过 shadcn/ui 安装。
- 复杂状态和动作进入 Hook，组件保持单一职责。
- 数据视图显式覆盖加载、空、错误和正常四态。
- 需要刷新或分享保留的筛选进入 URL search params。
- 动画尊重 reduced motion，并优先只改变 transform 与 opacity。

## 5. 验证并沉淀

设计系统变化先验证 `DESIGN.md`，再运行完整工程门禁：

```bash
pnpm design:check
pnpm typecheck && pnpm lint && pnpm test && pnpm build
```

布局改动还要实际检查以下视口，并覆盖正常内容、长文本、空状态和错误状态：

- PC：1440×900
- Pad：834×1194
- 移动 H5：390×844

只有跨页面复用且有明确产品依据的决策才回写 `DESIGN.md` 和设计令牌。一次性页面处理留在对应切片，不扩散为新的设计系统。

## Skill 维护

`.agents/skills` 是项目 Skill 的事实源，`skills-lock.json` 记录外部 Skill 来源。更新根路由后同步 Claude Code 副本：

```bash
npx skills update ui-skills-root --project --yes
pnpm skills:sync
pnpm skills:check
```
