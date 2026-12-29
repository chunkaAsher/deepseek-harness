---
description: "记录持久化类型更改及其兼容性确认。"
kind: persistence-change
---

# 2026-12-29-session-writable-roots

[English](2026-12-29-session-writable-roots.md) | 中文

## 概述

新增仅写入会话日志的 sandbox/writable-root 事件，用于记录按会话显式授予的可写目录。

## 目录

- [声明](#declaration)
- [兼容性](#compatibility)
- [验证](#verification)
- [开发备注](#dev-note)

<a id="declaration"></a>
## 声明

```yaml persistence-change
schemaVersion: 1
id: 2026-12-29-session-writable-roots
baseline: false
changes:
  - root: "event:sandbox/writable-root"
    previous: null
    after: "33210c9a0bdd0b2036a82d6d00dd72219021ac0835485dd472b43b4236a86c30"
    decision: same-version
```

<a id="compatibility"></a>
## 兼容性

本次在当前会话格式中新增一个普通日志事件类型。该事件是可选的，旧日志中不存在它，因此旧数据的读取不受影响。不认识该类型的读取器会在执行或修改会话之前拒绝该会话，这符合当前对未知必需事件的策略，也不会把授权做更宽松的解释。当前读取器会把 add/remove 事件折叠进 sandboxWritableRoots 投影；执行端只在 workspace-write 下启用这些目录，目录已不存在的授权会被忽略。

<a id="verification"></a>
## 验证

pnpm exec vitest run packages/sandbox/sandbox-policy/tests/policy.spec.ts packages/interaction/permission-presets/tests/writable-roots.host.spec.ts packages/subagent/subagent/tests/child-agent.spec.ts：54 个测试通过。

<a id="dev-note"></a>
## 开发备注

无。
