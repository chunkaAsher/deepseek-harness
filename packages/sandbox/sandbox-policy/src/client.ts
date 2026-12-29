/**
 * Client-namespace projection of the sandbox-policy types: a pure re-export of
 * the package's types outlet. Browser code imports this namespace so the
 * Session projection key and its view type resolve there without importing the
 * host policy module.
 *
 * @module @deepseek-ai/dsh-sandbox-policy/client
 */

export type * from './types.ts'
