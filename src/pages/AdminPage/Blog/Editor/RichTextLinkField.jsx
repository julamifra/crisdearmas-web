import { useState } from 'react'
import { linkAddress } from '../../../../data/blog/blogModel.js'

export default function RichTextLinkField({ editor, linkIsActive, copy, onClose }) {
  const [linkInput, setLinkInput] = useState(() => editor.getAttributes('link').href ?? '')
  const [linkError, setLinkError] = useState(false)

  function cancelLink() {
    onClose()
    editor.commands.focus()
  }

  function removeLink() {
    editor.chain().focus().extendMarkRange('link').unsetLink().run()
    onClose()
  }

  function applyLink() {
    const input = linkInput.trim()
    const address = linkAddress(input) || (input && !input.includes(':') && linkAddress('https://' + input))
    if (!address) {
      setLinkError(true)
      return
    }

    const command = editor.chain().focus().extendMarkRange('link')
    if (editor.state.selection.empty && !editor.isActive('link')) {
      command.insertContent({ type: 'text', text: input, marks: [{ type: 'link', attrs: { href: address } }] }).run()
    } else {
      command.setLink({ href: address }).run()
    }
    onClose()
  }

  return (
    <div className="admin-blog-link-field">
      <label>
        <span>{copy.linkAddress}</span>
        <input
          autoFocus
          value={linkInput}
          onChange={event => { setLinkInput(event.target.value); setLinkError(false) }}
          onKeyDown={event => {
            if (event.key === 'Enter') { event.preventDefault(); applyLink() }
            if (event.key === 'Escape') { cancelLink() }
          }}
        />
      </label>
      {linkError && <p role="alert">{copy.linkError}</p>}
      <div className="admin-blog-actions">
        <button type="button" className="admin-blog-button" onClick={cancelLink}>{copy.cancel}</button>
        {linkIsActive && <button type="button" className="admin-blog-button" onClick={removeLink}>{copy.linkRemove}</button>}
        <button type="button" className="admin-blog-button primary" onClick={applyLink}>{copy.linkApply}</button>
      </div>
    </div>
  )
}
