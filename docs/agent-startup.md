# Agent 零环境启动手册

本文供接手本仓库的 AI Agent 使用。默认产品同学的电脑上没有 Node.js、pnpm、Homebrew、Git 或其他开发环境，但仓库已经在当前工作区中。目标是在不依赖全局既有工具的前提下，把项目启动到浏览器可以访问。

## 完成标准

必须同时满足以下条件，才能向用户报告“项目已启动”：

1. `node --version` 的主版本不低于 20。
2. `pnpm --version` 为仓库 `package.json#packageManager` 声明的版本。
3. 依赖通过锁文件安装成功。
4. Vite 开发服务仍在运行。
5. 对终端输出的实际访问地址发起 HTTP 请求并得到 2xx 响应。

不要只把安装命令发给用户。只要当前 Agent 能操作终端，就应亲自执行、读取错误并继续处理，直到满足上述标准；只有涉及系统权限、网络策略或需要用户完成的图形界面操作时才请求用户介入。

## 1. 定位仓库并探测环境

先进入包含本文件的仓库根目录，并确认 `package.json` 和 `pnpm-lock.yaml` 存在。不要因为 Git 未安装而中断，启动已在工作区中的项目不需要 Git。

macOS 或 Linux：

```bash
pwd
test -f package.json && test -f pnpm-lock.yaml
uname -s
uname -m
command -v node || true
command -v pnpm || true
node --version 2>/dev/null || true
pnpm --version 2>/dev/null || true
```

Windows PowerShell：

```powershell
Get-Location
Test-Path package.json
Test-Path pnpm-lock.yaml
Get-Command node -ErrorAction SilentlyContinue
Get-Command pnpm -ErrorAction SilentlyContinue
node --version
pnpm --version
```

如果 Node.js 主版本已经不低于 20，跳到“安装并固定 pnpm”。如果 Node.js 不存在、无法执行或版本低于 20，继续下一节。不要覆盖一个满足要求的现有 Node.js 环境。

## 2. 在没有 Node.js 时安装 Node.js 22

项目最低支持 Node.js 20；零环境统一安装 Node.js 22，以减少不同电脑上的版本漂移。优先使用 Node.js 官方下载页推荐的 `fnm`，它安装到当前用户目录，不要求预装 Homebrew，也不应使用 `sudo`。

### macOS 或 Linux

先确认 `curl` 可用，然后安装 `fnm`：

```bash
command -v curl
curl -fsSL https://fnm.vercel.app/install | bash
```

安装器会提示实际 shell 配置文件。重新加载该文件；macOS 默认通常为：

```bash
source "$HOME/.zshrc"
```

若当前 Agent 的非交互终端仍找不到 `fnm`，在当前会话显式加载它：

```bash
export PATH="$HOME/.local/share/fnm:$PATH"
eval "$(fnm env --shell zsh)"
```

使用 Bash 时把最后一行的 `zsh` 改成 `bash`。随后安装并启用 Node.js：

```bash
fnm install 22
fnm default 22
fnm use 22
node --version
npm --version
```

如果系统没有 `curl`，但有 `wget`，可用下面的等价下载方式：

```bash
wget -qO- https://fnm.vercel.app/install | bash
```

### Windows PowerShell

Windows 10/11 优先使用系统自带的 WinGet 安装 `fnm`：

```powershell
winget install Schniz.fnm --accept-package-agreements --accept-source-agreements
```

安装后新开一个 PowerShell，或刷新当前会话，再执行：

```powershell
fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression
fnm install 22
fnm default 22
fnm use 22
node --version
npm --version
```

若 WinGet 不存在或被企业策略禁用，不要擅自关闭安全策略。打开 [Node.js 官方下载页](https://nodejs.org/en/download)，请用户安装当前 LTS 版本后，再从本节的版本检查继续。

## 3. 安装并固定 pnpm

仓库在 `package.json` 中固定了 pnpm 版本。不要改用 npm、yarn，也不要忽略这个版本声明。

先安装最新版 Corepack，避免 Node.js 自带旧版 Corepack 的签名过期问题；再让 Corepack 根据仓库声明提供 pnpm：

```bash
npm install --global corepack@latest
corepack enable pnpm
pnpm --version
```

在 Windows PowerShell 中命令相同。如果提示权限错误，先确认 Node.js 是否由上一步的 `fnm` 安装。`fnm` 的全局 npm 目录属于当前用户，不应通过管理员权限或 `sudo` 绕过错误。

读取 `package.json` 的 `packageManager` 字段，确认输出版本与其中的 `pnpm@...` 完全一致。当前仓库声明为 `pnpm@10.26.1`。

## 4. 按锁文件安装依赖

在仓库根目录执行：

```bash
pnpm install --frozen-lockfile
```

不得删除 `pnpm-lock.yaml`，也不要用 `--force` 掩盖错误。若下载失败，先原样重试一次；仍失败则记录完整报错，并检查 DNS、代理、证书或公司网络策略。未经用户同意不要切换到不受信任的镜像源。

安装完成后先运行最低成本的环境校验：

```bash
pnpm typecheck
```

如果目的是开发或交付代码，最终仍须按 `AGENTS.md` 运行完整校验命令。

## 5. 启动服务并实际验收

在一个可持续运行的终端会话中执行：

```bash
pnpm dev
```

保持该进程运行，并读取 Vite 输出的 `Local` 地址。默认通常是 `http://127.0.0.1:5173/`；如果端口被占用，Vite 可能自动选择其他端口，所以不要凭空假设端口。

在另一个终端对实际地址进行验证。macOS 或 Linux：

```bash
curl --fail --silent --show-error --output /dev/null --write-out '%{http_code}\n' http://127.0.0.1:5173/
```

Windows PowerShell：

```powershell
(Invoke-WebRequest -UseBasicParsing http://127.0.0.1:5173/).StatusCode
```

把示例地址替换成 Vite 实际输出的地址。得到 2xx 后，再请用户在浏览器打开该地址。组件与设计元素展厅位于同一地址下的 `/components`。

## 6. 失败时继续诊断

按以下顺序处理，不要在第一次失败后停下：

1. `node` 或 `pnpm` 找不到：重新加载 shell 配置，并重新执行 `fnm env`；不要重复安装多个 Node.js 管理器。
2. Node.js 版本仍过旧：执行 `fnm use 22`，再确认 `command -v node` 或 `Get-Command node` 指向 `fnm` 管理的路径。
3. pnpm 版本不一致：确认当前目录是仓库根目录，重新执行 `corepack enable pnpm`，再运行 `pnpm --version`。
4. 依赖安装失败：保留锁文件和完整日志，区分网络错误、磁盘空间不足、权限错误或依赖脚本错误后分别处理。
5. 开发服务退出：读取 Vite 的第一条实际错误，修复后重新启动；不要把已退出的进程报告为成功。
6. HTTP 无法访问：确认服务进程仍在、使用的是 Vite 实际端口，并检查是否把 `0.0.0.0` 误当成浏览器地址；本机访问应使用 `127.0.0.1`。

若必须由用户介入，报告已经完成的步骤、失败的原始命令、关键报错和用户只需执行的最小动作。用户完成后应从失败步骤继续，直到 HTTP 验收通过。

## 7. 向用户报告

完成后只需清楚说明：

- 已使用的 Node.js 和 pnpm 版本；
- 依赖安装与校验结果；
- 正在运行的实际访问地址；
- 若 Agent 会话结束会同时终止开发服务，应明确提醒用户重新执行 `pnpm dev`。

参考：[Node.js 下载与包管理器说明](https://nodejs.org/en/download)、[pnpm 安装文档](https://pnpm.io/installation)。
