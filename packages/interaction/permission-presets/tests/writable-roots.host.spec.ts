import { mkdtempSync, realpathSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it, onTestFinished } from 'vitest'
import { Context } from '@deepseek-ai/cordis'
import { brandString } from '@deepseek-ai/dsh-brand'
import {
  createLiveSession, mountAgentLoopTestDependencies, mountAgentLoopTestHarness,
} from '@deepseek-ai/dsh-agent-loop-testkit'
import PermissionPresetService from '@deepseek-ai/dsh-permission-presets'
import SandboxPolicyService from '@deepseek-ai/dsh-sandbox-policy'
import type { SessionId } from '@deepseek-ai/dsh-session'

async function mounted(): Promise<Context> {
  const ctx = new Context()
  onTestFinished(() => ctx.fiber.dispose())
  await mountAgentLoopTestDependencies(ctx)
  await mountAgentLoopTestHarness(ctx)
  ctx.provide('shell', {
    sandboxMode: 'workspace-write',
    resolve() { throw new Error('permission tests do not execute bash') },
    run() { throw new Error('permission tests do not execute bash') },
    start() { throw new Error('permission tests do not execute bash') },
  })
  ctx.provide('approval', { config: { policy: 'ask' } })
  await ctx.plugin(SandboxPolicyService, { mode: 'workspace-write', workspaceRoot: '/fallback' })
  await ctx.plugin(PermissionPresetService, {})
  return ctx
}

describe('permissionPresets writable roots', () => {
  it('grants and revokes a Session directory through the permission service', async () => {
    const ctx = await mounted()
    const root = mkdtempSync(join(tmpdir(), 'dsh-permission-root-'))
    onTestFinished(() => { rmSync(root, { recursive: true, force: true }) })
    const session = await createLiveSession(ctx, { id: brandString<SessionId>('sess-writable-roots') })

    const added = ctx.permissionPresets.addWritableRoot({ sessionId: session.id, path: root })
    expect(added).toEqual({ path: realpathSync(root), removed: false, roots: [realpathSync(root)] })
    expect(session.snapshotEvents().filter(event => event.type === 'sandbox/writable-root')).toHaveLength(1)

    const removed = ctx.permissionPresets.removeWritableRoot({ sessionId: session.id, path: added.path })
    expect(removed).toEqual({ path: added.path, removed: true, roots: [] })
    expect(ctx.permissionPresets.removeWritableRoot({ sessionId: session.id, path: added.path }).removed).toBe(false)
  })

  it('refuses an invalid directory without writing a grant', async () => {
    const ctx = await mounted()
    const session = await createLiveSession(ctx, { id: brandString<SessionId>('sess-writable-invalid') })
    expect(() => ctx.permissionPresets.addWritableRoot({
      sessionId: session.id,
      path: '/does/not/exist/dsh-permission-grant',
    })).toThrow(/cannot read the directory/)
    expect(session.snapshotEvents().filter(event => event.type === 'sandbox/writable-root')).toHaveLength(0)
  })
})
