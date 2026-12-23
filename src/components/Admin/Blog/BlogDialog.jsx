import { useEffect, useRef } from 'react'

export default function BlogDialog({ title, children, onClose, wide = false }) {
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
      className={wide ? 'admin-blog-dialog admin-blog-dialog-wide' : 'admin-blog-dialog'}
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

export function BlogConfirmation({ title, description, cancelLabel, confirmLabel, onCancel, onConfirm, confirmClassName = 'primary' }) {
  return (
    <BlogDialog title={title} onClose={onCancel}>
      <h2>{title}</h2>
      <p>{description}</p>
      <div className="admin-blog-actions">
        <button type="button" className="admin-blog-button" onClick={onCancel} autoFocus>{cancelLabel}</button>
        <button type="button" className={'admin-blog-button ' + confirmClassName} onClick={onConfirm}>{confirmLabel}</button>
      </div>
    </BlogDialog>
  )
}

