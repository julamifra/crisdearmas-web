import { useEffect, useRef } from 'react'

export default function BlogDialog({ title, children, onClose, className = '' }) {
  const dialog = useRef(null)

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => {
      if (element.open) element.close()
    }
  }, [])

  return (
    <dialog
      className={`admin-blog-dialog ${className}`.trim()}
      ref={dialog}
      aria-label={title}
      onCancel={event => {
        event.preventDefault()
        onClose()
      }}
    >
      {children}
    </dialog>
  )
}

export function BlogConfirmation({ title, description, cancelLabel, confirmLabel, onCancel, onConfirm, pending = false, confirmClassName = 'primary' }) {
  return (
    <BlogDialog title={title} onClose={onCancel}>
      <h2>{title}</h2>
      <p>{description}</p>
      <div className="admin-blog-actions">
        <button type="button" className="admin-blog-button" onClick={onCancel} disabled={pending} autoFocus>{cancelLabel}</button>
        <button type="button" className={'admin-blog-button ' + confirmClassName} onClick={onConfirm} disabled={pending}>{confirmLabel}</button>
      </div>
    </BlogDialog>
  )
}

