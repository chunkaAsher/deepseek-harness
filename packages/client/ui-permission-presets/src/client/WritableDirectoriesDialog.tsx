/**
 * The current-Session writable-directory manager: list the Session's explicit
 * directory grants, remove one, or add one through the shared host directory
 * picker / an absolute path field. A picked directory is confirmed before the
 * grant is written; broad directories additionally require an explicit risk
 * acknowledgement. Everything here is UI-level copy; no warning is sent to the
 * model transcript.
 */
import { useCallback, useEffect, useState } from 'react'
import type { ChangeEvent } from 'react'
import {
  Button, Checkbox, IconCloseOutlineRegular, IconFolderOpenOutlineRegular, Input, Modal,
} from '@deepseek-ai/dsh-client-ui-primitives/client'
import type { RenderFactorySlot, TranslateNS } from '@deepseek-ai/dsh-client-ui-slots/client'
// Type-only: pulls the `directory.browser` Factory declaration into the
// program so `renderFactorySlot` accepts its name.
import type {} from '@deepseek-ai/dsh-host-directory-picker-auto/client'
import { PERMISSION_ACCESS_NS } from './locales.ts'
import css from './WritableDirectoriesDialog.module.css'

/** Props of the current-Session writable-directory manager. */
export interface WritableDirectoriesDialogProps {
  /** Whether the manager dialog is showing. */
  open: boolean
  /** The Session's explicit directory grants, in grant order. */
  roots: readonly string[]
  /** Whether the surrounding permission control is locked (for example during a picker switch). */
  locked: boolean
  /** Grant one directory; rejects with an operator-readable error. */
  addWritableRoot: (path: string) => Promise<void>
  /** Revoke one directory; rejects with an operator-readable error. */
  removeWritableRoot: (path: string) => Promise<void>
  /** The Host account's home directory, used to identify broad grants. */
  hostHome: () => string | undefined
  /** Renderer-provided Factory dispatcher for the shared host directory picker. */
  renderFactorySlot?: RenderFactorySlot | undefined
  /** Close the manager. */
  onClose: () => void
  /** Current permission-access namespace translator. */
  t: TranslateNS<typeof PERMISSION_ACCESS_NS>
}

/** The value the host picker returns for a picked directory; prefix-free. */
function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

/** Normalize a trailing separator away, keeping a bare root empty. */
function withoutTrailingSeparators(path: string): string {
  return path.replace(/[\\/]+$/u, '')
}

/**
 * Whether a directory is broad enough to warrant a stronger warning: a
 * filesystem root, the Host account's home, or an ancestor of that home.
 * @param path - the directory as the operator named it.
 * @param home - the Host account's home directory, when known.
 * @returns whether the grant spans more than an ordinary project directory.
 */
export function isBroadDirectory(path: string, home: string | undefined): boolean {
  const candidate = withoutTrailingSeparators(path.trim())
  if (candidate === '' || /^[A-Za-z]:$/u.test(candidate)) return true
  if (home === undefined || home === '') return false
  const homePath = withoutTrailingSeparators(home)
  const fold = (value: string): string => (value.includes('\\') ? value.toLowerCase() : value)
  const foldedCandidate = fold(candidate)
  const foldedHome = fold(homePath)
  if (foldedCandidate === foldedHome) return true
  const separator = homePath.includes('\\') ? '\\' : '/'
  return foldedHome.startsWith(`${foldedCandidate}${fold(separator)}`)
}

/** One removable grant row; its own callback keeps the per-row handler stable. */
function DirectoryRow({
  root,
  busy,
  locked,
  removeLabel,
  onRemove,
}: {
  root: string
  busy: boolean
  locked: boolean
  removeLabel: string
  onRemove: (root: string) => Promise<void>
}) {
  const remove = useCallback((): void => { void onRemove(root) }, [onRemove, root])
  return (
    <li className={css.row}>
      <span className={css.path} title={root}>{root}</span>
      <Button
        variant="ghost"
        size="sm"
        className={css.remove}
        aria-label={`${removeLabel}: ${root}`}
        disabled={locked || busy}
        icon={<IconCloseOutlineRegular />}
        onClick={remove}
      />
    </li>
  )
}

/**
 * Render the current-Session writable-directory manager.
 * @param props - Session grants, grant callbacks, picker dispatcher, and copy.
 * @returns the manager dialog and its picker/confirmation overlays.
 */
export function WritableDirectoriesDialog({
  open,
  roots,
  locked,
  addWritableRoot,
  removeWritableRoot,
  hostHome,
  renderFactorySlot,
  onClose,
  t,
}: WritableDirectoriesDialogProps) {
  const [browsing, setBrowsing] = useState(false)
  const [pending, setPending] = useState<string | null>(null)
  const [draft, setDraft] = useState('')
  const [acknowledged, setAcknowledged] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (open) return
    setBrowsing(false)
    setPending(null)
    setDraft('')
    setAcknowledged(false)
    setBusy(false)
    setError(null)
  }, [open])

  const beginAdd = useCallback((path: string): void => {
    const value = path.trim()
    if (value === '') return
    setPending(value)
    setAcknowledged(false)
    setError(null)
    setBrowsing(false)
  }, [])

  const confirmAdd = useCallback(async (): Promise<void> => {
    if (pending === null || busy) return
    setBusy(true)
    setError(null)
    try {
      await addWritableRoot(pending)
      setPending(null)
      setDraft('')
      setAcknowledged(false)
    } catch (failure: unknown) {
      setError(messageOf(failure))
    } finally {
      setBusy(false)
    }
  }, [addWritableRoot, busy, pending])

  const removeRoot = useCallback(async (root: string): Promise<void> => {
    if (busy) return
    setBusy(true)
    setError(null)
    try {
      await removeWritableRoot(root)
    } catch (failure: unknown) {
      setError(messageOf(failure))
    } finally {
      setBusy(false)
    }
  }, [busy, removeWritableRoot])

  const closeBrowsing = useCallback((): void => { setBrowsing(false) }, [])
  const browseFailed = useCallback((message: string): void => {
    setError(message)
    setBrowsing(false)
  }, [])
  const changeDraft = useCallback((event: ChangeEvent<HTMLInputElement>): void => {
    setDraft(event.target.value)
  }, [])
  const cancelPending = useCallback((): void => {
    setPending(null)
    setAcknowledged(false)
    setError(null)
  }, [])
  const submitPending = useCallback((): void => { void confirmAdd() }, [confirmAdd])

  const openPicker = useCallback((): void => {
    if (renderFactorySlot === undefined) {
      setError(t('directories.pickUnavailable'))
      return
    }
    setError(null)
    setBrowsing(true)
  }, [renderFactorySlot, t])

  const risky = pending !== null && isBroadDirectory(pending, hostHome())
  const pickerFallback = (
    <Modal
      open
      title={t('directories.title')}
      closeLabel={t('close')}
      onClose={closeBrowsing}
      footer={(
        <Button variant="outline" onClick={closeBrowsing}>
          {t('close')}
        </Button>
      )}
    >
      <p className={css.description}>{t('directories.pickUnavailable')}</p>
    </Modal>
  )

  return (
    <>
      <Modal
        open={open}
        title={t('directories.title')}
        description={t('directories.scope')}
        closeLabel={t('close')}
        onClose={onClose}
        className={css.manager ?? ''}
        contentClassName={css.content ?? ''}
        footer={(
          <Button variant="outline" onClick={onClose}>
            {t('close')}
          </Button>
        )}
      >
        <div className={css.body}>
          {roots.length === 0
            ? <p className={css.empty}>{t('directories.empty')}</p>
            : (
              <ul className={css.list}>
                {roots.map(root => (
                  <DirectoryRow
                    key={root}
                    root={root}
                    busy={busy}
                    locked={locked}
                    removeLabel={t('directories.remove')}
                    onRemove={removeRoot}
                  />
                ))}
              </ul>
            )}
          <form
            className={css.addForm}
            onSubmit={(event) => {
              event.preventDefault()
              beginAdd(draft)
            }}
          >
            <Input
              className={css.input ?? ''}
              value={draft}
              aria-label={t('directories.input')}
              placeholder={t('directories.input')}
              disabled={locked || busy}
              data-modal-autofocus
              onChange={changeDraft}
            />
            <Button
              type="submit"
              variant="primary"
              size="sm"
              disabled={locked || busy || draft.trim() === ''}
            >
              {t('directories.add')}
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={locked || busy}
              icon={<IconFolderOpenOutlineRegular />}
              onClick={openPicker}
            >
              {t('directories.browse')}
            </Button>
          </form>
          {error !== null && pending === null && <p className={css.error} role="alert">{error}</p>}
        </div>
      </Modal>

      {open && browsing && (renderFactorySlot === undefined
        ? pickerFallback
        : renderFactorySlot('directory.browser', {
          open: true,
          busy: false,
          onPicked: beginAdd,
          onCancel: closeBrowsing,
          onError: browseFailed,
        }, { fallback: pickerFallback }))}

      <Modal
        open={open && pending !== null}
        title={t('directories.confirm.title')}
        {...risky ? { tone: 'warning' as const } : {}}
        closeLabel={t('close')}
        onClose={cancelPending}
        className={css.confirm ?? ''}
        footer={(
          <>
            <Button
              variant="outline"
              onClick={cancelPending}
            >
              {t('confirm.cancel')}
            </Button>
            <Button
              variant="primary"
              disabled={busy || (risky && !acknowledged)}
              onClick={submitPending}
            >
              {t('directories.confirm.add')}
            </Button>
          </>
        )}
      >
        <div className={css.confirmBody}>
          <p className={css.path}>{pending}</p>
          <p className={css.description}>{t('directories.confirm.scope')}</p>
          {risky && <p className={css.risk} role="alert">{t('directories.confirm.risky')}</p>}
          {risky && (
            <Checkbox
              className={css.acknowledgement}
              checked={acknowledged}
              disabled={busy}
              label={t('directories.confirm.acknowledge')}
              onChange={setAcknowledged}
            />
          )}
          {error !== null && <p className={css.error} role="alert">{error}</p>}
        </div>
      </Modal>
    </>
  )
}
