import { useState } from 'react'
import { EditorContent, useEditor, useEditorState } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { linkAddress } from '../../../data/blog/blogModel.js'

const extensions = [
  StarterKit.configure({
    heading: { levels: [2, 3] },
    link: { openOnClick: false, defaultProtocol: 'https', isAllowedUri: href => Boolean(linkAddress(href)) },
    code: false,
    codeBlock: false,
    horizontalRule: false,
    strike: false,
    underline: false,
  }),
]

export default function RichTextEditor({ value, onChange, copy, id, locale }) {
  const [linkInput, setLinkInput] = useState(null)
  const [linkError, setLinkError] = useState(false)
  const editor = useEditor({
    extensions,
    content: value,
    editorProps: { attributes: { class: 'blog-rich-text admin-blog-writing', role: 'textbox', lang: locale, 'aria-multiline': 'true', 'aria-labelledby': id } },
    onUpdate: ({ editor: current }) => onChange(current.getJSON()),
  })
  const toolbar = useEditorState({
    editor,
    selector: ({ editor: current }) => current && ({
      h2: current.isActive('heading', { level: 2 }),
      h3: current.isActive('heading', { level: 3 }),
      bold: current.isActive('bold'),
      italic: current.isActive('italic'),
      bullets: current.isActive('bulletList'),
      numbers: current.isActive('orderedList'),
      quote: current.isActive('blockquote'),
      link: current.isActive('link'),
      undo: current.can().undo(),
      redo: current.can().redo(),
    }),
  })

  if (!editor || !toolbar) return null

  const controls = [
    ['bold', 'B', () => editor.chain().focus().toggleBold().run()],
    ['italic', 'I', () => editor.chain().focus().toggleItalic().run()],
    ['bullets', copy.bullets, () => editor.chain().focus().toggleBulletList().run()],
    ['numbers', copy.numbers, () => editor.chain().focus().toggleOrderedList().run()],
    ['quote', copy.quote, () => editor.chain().focus().toggleBlockquote().run()],
    ['link', copy.link, () => {
      setLinkInput(editor.getAttributes('link').href ?? '')
      setLinkError(false)
    }],
  ]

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
    setLinkInput(null)
  }

  return (
    <div className="admin-blog-rich">
      <div className="admin-blog-toolbar" role="group" aria-label={copy.formats}>
        <select
          aria-label={copy.format}
          value={toolbar.h2 ? '2' : toolbar.h3 ? '3' : 'paragraph'}
          onChange={event => {
            const value = event.target.value
            const chain = editor.chain().focus()
            if (value === 'paragraph') chain.setParagraph().run()
            else chain.setHeading({ level: Number(value) }).run()
          }}
        >
          <option value="paragraph">{copy.paragraph}</option>
          <option value="2">H2</option>
          <option value="3">H3</option>
        </select>
        {controls.map(([key, label, action]) => (
          <button key={key} type="button" aria-label={copy[key]} aria-pressed={toolbar[key]} onMouseDown={event => event.preventDefault()} onClick={action}>
            {key === 'bold' ? <strong>{label}</strong> : key === 'italic' ? <em>{label}</em> : label}
          </button>
        ))}
        <button type="button" disabled={!toolbar.undo} onMouseDown={event => event.preventDefault()} onClick={() => editor.chain().focus().undo().run()}>{copy.undo}</button>
        <button type="button" disabled={!toolbar.redo} onMouseDown={event => event.preventDefault()} onClick={() => editor.chain().focus().redo().run()}>{copy.redo}</button>
      </div>
      {linkInput !== null && (
        <div className="admin-blog-link-field">
          <label>
            <span>{copy.linkAddress}</span>
            <input
              autoFocus
              value={linkInput}
              onChange={event => { setLinkInput(event.target.value); setLinkError(false) }}
              onKeyDown={event => {
                if (event.key === 'Enter') { event.preventDefault(); applyLink() }
                if (event.key === 'Escape') { setLinkInput(null); editor.commands.focus() }
              }}
            />
          </label>
          {linkError && <p role="alert">{copy.linkError}</p>}
          <div className="admin-blog-actions">
            <button type="button" className="admin-blog-button" onClick={() => { setLinkInput(null); editor.commands.focus() }}>{copy.cancel}</button>
            {toolbar.link && <button type="button" className="admin-blog-button" onClick={() => { editor.chain().focus().extendMarkRange('link').unsetLink().run(); setLinkInput(null) }}>{copy.linkRemove}</button>}
            <button type="button" className="admin-blog-button primary" onClick={applyLink}>{copy.linkApply}</button>
          </div>
        </div>
      )}
      <EditorContent editor={editor} />
    </div>
  )
}

