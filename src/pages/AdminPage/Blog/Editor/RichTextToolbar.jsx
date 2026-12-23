import { useState } from 'react'
import { useEditorState } from '@tiptap/react'
import RichTextLinkField from './RichTextLinkField.jsx'

export default function RichTextToolbar({ editor, copy }) {
  const [linkDialog, setLinkDialog] = useState(null)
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

  const controls = [
    ['bold', 'B', () => editor.chain().focus().toggleBold().run()],
    ['italic', 'I', () => editor.chain().focus().toggleItalic().run()],
    ['bullets', copy.bullets, () => editor.chain().focus().toggleBulletList().run()],
    ['numbers', copy.numbers, () => editor.chain().focus().toggleOrderedList().run()],
    ['quote', copy.quote, () => editor.chain().focus().toggleBlockquote().run()],
    ['link', copy.link, () => setLinkDialog(previous => ({ key: (previous?.key ?? 0) + 1 }))],
  ]

  return (
    <>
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
      {linkDialog && (
        <RichTextLinkField key={linkDialog.key} editor={editor} linkIsActive={toolbar.link} copy={copy} onClose={() => setLinkDialog(null)} />
      )}
    </>
  )
}
