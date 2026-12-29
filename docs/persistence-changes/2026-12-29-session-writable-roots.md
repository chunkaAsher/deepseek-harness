---
description: "Records a persistence type transition and its compatibility acknowledgement."
kind: persistence-change
---

# 2026-12-29-session-writable-roots

English | [中文](2026-12-29-session-writable-roots.zh.md)

## Summary

Adds the log-only sandbox/writable-root event describing explicit per-Session writable-directory grants.

## Table of Contents

- [Declaration](#declaration)
- [Compatibility](#compatibility)
- [Verification](#verification)
- [Dev Note](#dev-note)

<a id="declaration"></a>
## Declaration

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
## Compatibility

This adds one ordinary log-only event type to the current Session format. Existing logs and readers are unaffected because the event is optional and absent from older data. A reader that does not know the new type refuses that Session before executing or mutating it, which is the current policy for required unknown events and never weakens the grant. Current readers fold add and remove events into the sandboxWritableRoots projection; enforcement only engages those directories in workspace-write mode and ignores a grant whose directory no longer exists.

<a id="verification"></a>
## Verification

pnpm exec vitest run packages/sandbox/sandbox-policy/tests/policy.spec.ts packages/interaction/permission-presets/tests/writable-roots.host.spec.ts packages/subagent/subagent/tests/child-agent.spec.ts: 54 tests passed.

<a id="dev-note"></a>
## Dev Note

None.
