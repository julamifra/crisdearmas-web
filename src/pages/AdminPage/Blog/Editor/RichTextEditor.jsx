import { EditorContent, useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { linkAddress } from '../../../../data/blog/blogModel.js'
import RichTextToolbar from './RichTextToolbar.jsx'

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
  const editor = useEditor({
    extensions,
    content: value,
    editorProps: { attributes: { class: 'blog-rich-text admin-blog-writing', role: 'textbox', lang: locale, 'aria-multiline': 'true', 'aria-labelledby': id } },
    onUpdate: ({ editor: current }) => onChange(current.getJSON()),
  })

  return (
    <div className="admin-blog-rich">
      {editor && <RichTextToolbar editor={editor} copy={copy} />}
      <EditorContent editor={editor} />
    </div>
  )
}
