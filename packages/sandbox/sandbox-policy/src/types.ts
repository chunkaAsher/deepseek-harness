/**
 * Client-facing type outlet for the Session's explicit writable-root grants.
 * The browser permission control reads these roots from the Session
 * projection; enforcement remains the host policy's responsibility.
 *
 * @module @deepseek-ai/dsh-sandbox-policy/types
 */

/** Writable directories the user explicitly granted to one Session. */
export type SessionWritableRootsView = readonly string[]

declare module '@deepseek-ai/dsh-session-projection/types' {
  interface SessionProjectionMap {
    /**
     * Writable directories explicitly granted to this Session, in grant order.
     * A root whose directory later disappears stays listed here; the policy
     * resolver ignores it for enforcement until the directory exists again.
     */
    sandboxWritableRoots: SessionWritableRootsView
  }
}
