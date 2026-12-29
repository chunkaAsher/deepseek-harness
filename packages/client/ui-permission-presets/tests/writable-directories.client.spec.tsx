// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { makeTranslate } from '@deepseek-ai/dsh-client-test-runtime'
import type { RenderFactorySlot } from '@deepseek-ai/dsh-client-ui-slots/client'
import {
  isBroadDirectory, WritableDirectoriesDialog,
  type WritableDirectoriesDialogProps,
} from '../src/client/WritableDirectoriesDialog.tsx'
import { accessEn } from '../src/client/locales.ts'

afterEach(cleanup)

const t: WritableDirectoriesDialogProps['t'] = makeTranslate(accessEn)

function setup(options: {
  roots?: readonly string[]
  addWritableRoot?: (path: string) => Promise<void>
  removeWritableRoot?: (path: string) => Promise<void>
  hostHome?: string
  renderFactorySlot?: RenderFactorySlot
} = {}) {
  const addWritableRoot = vi.fn(options.addWritableRoot ?? (() => Promise.resolve()))
  const removeWritableRoot = vi.fn(options.removeWritableRoot ?? (() => Promise.resolve()))
  const onClose = vi.fn()
  const props: WritableDirectoriesDialogProps = {
    open: true,
    roots: options.roots ?? [],
    locked: false,
    addWritableRoot,
    removeWritableRoot,
    hostHome: () => options.hostHome ?? '/host-home',
    onClose,
    t,
    ...options.renderFactorySlot === undefined ? {} : { renderFactorySlot: options.renderFactorySlot },
  }
  const view = render(<WritableDirectoriesDialog {...props} />)
  return { addWritableRoot, onClose, removeWritableRoot, view }
}

describe('isBroadDirectory', () => {
  it('recognizes filesystem roots, the home directory, and ancestors of home', () => {
    expect(isBroadDirectory('/', '/Users/ada')).toBe(true)
    expect(isBroadDirectory('/Users/ada', '/Users/ada')).toBe(true)
    expect(isBroadDirectory('/Users', '/Users/ada')).toBe(true)
    expect(isBroadDirectory('/Users/ada/project', '/Users/ada')).toBe(false)
    expect(isBroadDirectory('C:\\', undefined)).toBe(true)
  })
})

describe('WritableDirectoriesDialog', () => {
  it('lists grants, removes one, and explains the scope in the UI', async () => {
    const { removeWritableRoot } = setup({ roots: ['/repo/shared'] })
    const dialog = screen.getByRole('dialog', { name: 'Additional writable directories' })
    expect(dialog.textContent).toContain('Applies only to this conversation')
    expect(dialog.textContent).toContain('/repo/shared')
    fireEvent.click(screen.getByRole('button', { name: 'Remove directory: /repo/shared' }))
    await act(async () => {})
    expect(removeWritableRoot).toHaveBeenCalledExactlyOnceWith('/repo/shared')
  })

  it('confirms a typed absolute path before granting it', async () => {
    const { addWritableRoot } = setup()
    fireEvent.change(screen.getByLabelText('Absolute directory path'), {
      target: { value: '/repo/other' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Add' }))
    const confirm = screen.getByRole('dialog', { name: 'Allow writes in this directory?' })
    expect(confirm.textContent).toContain('/repo/other')
    fireEvent.click(screen.getByRole('button', { name: 'Allow writes' }))
    await act(async () => {})
    expect(addWritableRoot).toHaveBeenCalledExactlyOnceWith('/repo/other')
  })

  it('requires acknowledgement before granting a broad directory', async () => {
    const { addWritableRoot } = setup()
    fireEvent.change(screen.getByLabelText('Absolute directory path'), {
      target: { value: '/host-home' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Add' }))
    const allow = screen.getByRole<HTMLButtonElement>('button', { name: 'Allow writes' })
    expect(allow.disabled).toBe(true)
    expect(screen.getByRole('alert').textContent).toContain('very broad')
    fireEvent.click(screen.getByRole('checkbox', { name: 'I understand the risk and want to allow it' }))
    expect(allow.disabled).toBe(false)
    fireEvent.click(allow)
    await act(async () => {})
    expect(addWritableRoot).toHaveBeenCalledExactlyOnceWith('/host-home')
  })

  it('reports a failed grant without closing the confirmation', async () => {
    const { addWritableRoot } = setup({
      addWritableRoot: () => Promise.reject(new Error('not a directory')),
    })
    fireEvent.change(screen.getByLabelText('Absolute directory path'), {
      target: { value: '/repo/missing' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Add' }))
    fireEvent.click(screen.getByRole('button', { name: 'Allow writes' }))
    await act(async () => {})
    expect(addWritableRoot).toHaveBeenCalledOnce()
    expect(screen.getByRole('alert').textContent).toContain('not a directory')
  })

  it('routes the picker result through the same confirmation', async () => {
    const renderFactorySlot = vi.fn(((_name: string, picker: { onPicked: (path: string) => void }) => (
      <button type="button" onClick={() => { picker.onPicked('/repo/picked') }}>pick</button>
    )) as unknown as RenderFactorySlot)
    const { addWritableRoot } = setup({ renderFactorySlot })
    fireEvent.click(screen.getByRole('button', { name: 'Choose directory…' }))
    expect(renderFactorySlot).toHaveBeenCalledWith(
      'directory.browser',
      expect.objectContaining({ open: true }),
      expect.any(Object),
    )
    fireEvent.click(screen.getByRole('button', { name: 'pick' }))
    expect(screen.getByRole('dialog', { name: 'Allow writes in this directory?' }).textContent)
      .toContain('/repo/picked')
    fireEvent.click(screen.getByRole('button', { name: 'Allow writes' }))
    await act(async () => {})
    expect(addWritableRoot).toHaveBeenCalledExactlyOnceWith('/repo/picked')
  })
})
