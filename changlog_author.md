本分支的所有改动都必须在本文档记录其改造目标和改造内容。

## 2026-12-29：为 Web 会话增加“额外可写目录”授权

### 改造目标

联动开发时常需要同时修改工作区外的另一个目录。此前只能在每次操作被沙箱拦截时走一次性 escalation 或每次弹窗审批，无法把“某个目录在这个对话内可写”作为一次明确的用户决定持久下来。本次要提供用户指定的、按对话生效的可写目录授权：只影响当前会话及其子代理，不改变权限预设语义，不自动放宽沙箱模式，读取权限保持现状（本来就不受沙箱限制）。

### 改造内容

- 沙箱策略新增会话级持久化授权：新增 log-only 事件 `sandbox/writable-root`（`action: add/remove`，可选 `source: 'delegation'`）和 `sandboxWritableRoots` Session projection；`SandboxPolicyService.resolve()` 把配置目录、运行时登记目录、会话授权目录合并后交给所有执行端（文件工具、bash、terminal、PTC 等）。
- 授权目录在记录时校验为绝对路径、存在且为目录，并按主机物理路径（realpath）保存；父路径为符号链接时保存真实路径。恢复会话时目录已不存在则在执行与模型上下文中忽略，但不破坏其他写操作；仍可按原路径撤销。
- 新增 `grantSessionWritableRoot` / `revokeSessionWritableRoot` / `sessionWritableRoots` 服务方法；持久化授权随恢复和 fork 保留。
- `permissionPresets` 新增 `addWritableRoot` / `removeWritableRoot` Remote（带 Session 资源访问校验），把授权变更写入当前会话日志。
- Web 权限选择器菜单新增“可写目录”入口，打开目录管理对话框：列出当前授权、移除、手动输入目录或复用现有主机目录选择器添加；添加前必须在 UI 内确认；文件系统根目录、家目录及其祖先目录要求额外勾选风险确认。提示文案只在 UI 展示，不发送到对话。
- 子代理委托时继承父会话的显式目录授权（以 `source: 'delegation'` 写入子会话日志）；已启动的子代理不受父会话后续增删影响。
- 目录选择器的客户端入口导出统一 `directory.browser` Factory 的类型，使权限界面可直接复用主机目录选择器。
- 补充沙箱策略、权限服务、子代理与 Web 权限界面的测试，并记录新增会话持久化事件的兼容性变更。
- 同步更新配置目录、Cordis API 目录、持久化目录与相关中英文文档；新增本记录文件及其首行约定。

## 2026-12-30：将 upstream/master 合并进当前分支

### 改造目标

把官方 `master` 的最新改动（`c66d095128`，合并时领先 1679 个提交）带入 `feature/chunka/run_all`，同时保留此前实现的会话级可写目录授权。本分支只用于 fork 上的开发，不计划向 upstream 提交 PR。

### 改造内容

- 执行 `git merge upstream/master`，处理 19 个冲突：4 个核心源码、2 个测试、13 个生成文档/README。
- 沙箱策略冲突：把原有的显式会话授权、`sandboxWritableRoots` 投影和 `grantSessionWritableRoot` / `revokeSessionWritableRoot` / `sessionWritableRoots` 方法，与上游新增的执行令牌 escalation（`parent`、`registerExecutionMode`）及执行主机策略解析合并。
- 子代理冲突：保留父会话显式可写目录的捕获与委托写入，同时吸收上游的执行主机策略继承；测试同步到新的 `appendDelegatedPolicyOverrides(childCtx, ...)` 签名。
- 权限 UI 冲突：以上游的新权限模式 registry 和共享确认宿主为基础，重新挂接可写目录菜单入口与管理对话框；保留上游新增的确认流程、模式注册和本地化结构，并重新合入目录管理文案。
- 生成文件冲突：`config-catalog`、持久化目录/schema、权限子系统文档与 README 配对等生成文件以上游版本为基线，在合并源码后重新运行生成器；接受上游已删除的事件图文档。
- 权限目录 Remote 的两个端点补充到 liveshare 的 endpoint classification（定义为 `owner-only`）。
- 运行 `pnpm install` 更新合并后的依赖；删除上游已删除的工具包在本地遗留的忽略目录（仅含 `lib` / `node_modules`），避免工具目录生成器误判。
- 验证通过：`pnpm run typecheck`、`pnpm run lint`、`pnpm run doc-sync`，以及沙箱策略、权限服务、子代理和权限界面的相关测试。
