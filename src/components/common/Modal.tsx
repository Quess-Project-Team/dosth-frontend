import type { ReactNode } from 'react'

type ModalProps = { open: boolean; children: ReactNode }

export default function Modal({ open, children }: ModalProps) {
  if (!open) return null
  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
    >
      <div className="rounded-lg bg-white p-6">{children}</div>
    </div>
  )
}
