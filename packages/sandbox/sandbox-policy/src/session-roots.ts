/**
 * The Session's explicit writable-root grants: log-only events the user (or a
 * delegation seed) writes, and the pure projection fold that reconstructs the
 * current grant list. Enforcement merges these grants on every policy
 * resolution; the grant list is retained across resume and fork because the
 * Session log is its only store.
 *
 * @module dsh-sandbox-policy/session-roots
 */

import type { Session } from '@deepseek-ai/dsh-session'
import type { SessionEvent } from '@deepseek-ai/dsh-session'

declare module '@deepseek-ai/dsh-session/types' {
  interface SessionEventMap {
    /**
     * One explicit change to the Session's writable-directory grants — log-only
     * (like `sandbox/mode`; NOT a surface event). `path` is the host's physical
     * directory spelling when the grant was created. `source: 'delegation'`
     * marks a grant seeded into a child at delegation.
     */
    'sandbox/writable-root': {
      action: 'add' | 'remove'
      path: string
      /** Marks a grant seeded into a child at delegation. */
      source?: 'delegation'
    }
  }
}

/**
 * Fold one committed event into the Session's explicit writable-root list.
 * Unrelated events return the same array reference; duplicate adds and removes
 * of absent paths also keep the current reference.
 * @param state - roots granted before `event`.
 * @param event - one committed Session event.
 * @returns the next roots in grant order.
 */
export function applyWritableRootGrant(state: string[], event: SessionEvent): string[] {
  if (event.type !== 'sandbox/writable-root') return state
  if (event.data.action === 'add') {
    return state.includes(event.data.path) ? state : [...state, event.data.path]
  }
  const index = state.indexOf(event.data.path)
  if (index < 0) return state
  return [...state.slice(0, index), ...state.slice(index + 1)]
}

/**
 * Append one explicit grant to the Session log.
 * @param session - exact Session receiving the grant.
 * @param path - physical absolute directory path.
 * @param source - present when a delegation seeds the child's own log.
 */
export function appendWritableRootGrant(
  session: Session,
  path: string,
  source?: 'delegation',
): void {
  session.append('sandbox/writable-root', {
    action: 'add',
    path,
    ...source === undefined ? {} : { source },
  })
}
