import { useEffect, useRef, useState, useCallback } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import { Table } from "@tiptap/extension-table";
import { TableRow } from "@tiptap/extension-table";
import { TableCell } from "@tiptap/extension-table";
import { TableHeader } from "@tiptap/extension-table";
import TaskList from '@tiptap/extension-task-list'
import TaskItem from '@tiptap/extension-task-item'
import Highlight from '@tiptap/extension-highlight'
import Underline from '@tiptap/extension-underline'
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight'
import { common, createLowlight } from 'lowlight'
import Toolbar from './Toolbar'
import EmojiPicker from './EmojiPicker'

const lowlight = createLowlight(common)

const EMOJIS = ['📄','📝','📋','📌','📍','🗒️','🗓️','📅','📆','📇','🗂️','📁','📂','🗃️','💡','🔑','⭐','🎯','🚀','💻','🖥️','📱','🔧','⚙️','🛠️','🔬','📊','📈','📉','📐','✏️','🖊️','🖋️','✒️','🖌️','🎨','🔴','🟠','🟡','🟢','🔵','🟣','⚫','⚪','🌟','💫','✨','🔥','💎','🏆','🎓','📚','🌍','🌱','🎵','🎮','🏠','🌺']

export default function EditorPage({ page, sidebarOpen, onToggleSidebar, onChange }) {
  const [title, setTitle] = useState(page.title)
  const [emoji, setEmoji] = useState(page.emoji)
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const emojiRef = useRef(null)
  const titleRef = useRef(null)

  const editor = useEditor({
    extensions: [
      StarterKit.configure({ codeBlock: false }),
      CodeBlockLowlight.configure({ lowlight }),
      Placeholder.configure({ placeholder: "Yozishni boshlang yoki '/' tering..." }),
      Table.configure({ resizable: false }),
      TableRow,
      TableCell,
      TableHeader,
      TaskList,
      TaskItem.configure({ nested: true }),
      Highlight,
      Underline,
    ],
    content: page.content,
    onUpdate({ editor }) {
      onChange({ content: editor.getHTML() })
    },
  })

  const handleTitleChange = useCallback((e) => {
    setTitle(e.target.value)
    onChange({ title: e.target.value })
    e.target.style.height = 'auto'
    e.target.style.height = e.target.scrollHeight + 'px'
  }, [onChange])

  const handleTitleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      editor?.chain().focus().run()
    }
  }

  const selectEmoji = (em) => {
    setEmoji(em)
    onChange({ emoji: em })
    setShowEmojiPicker(false)
  }

  useEffect(() => {
    const handleClick = (e) => {
      if (emojiRef.current && !emojiRef.current.contains(e.target)) {
        setShowEmojiPicker(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  useEffect(() => {
    if (titleRef.current) {
      titleRef.current.style.height = 'auto'
      titleRef.current.style.height = titleRef.current.scrollHeight + 'px'
    }
  }, [title])

  return (
    <>
      <div className="editor-header">
        <button className="toggle-sidebar-btn" onClick={onToggleSidebar} title={sidebarOpen ? 'Panelni yopish' : 'Panelni ochish'}>
          {sidebarOpen ? '◀' : '▶'}
        </button>
        <div className="breadcrumb">
          <span>{emoji}</span>
          <span style={{ color: 'var(--text-muted)' }}>/</span>
          <span>{title || 'Sarlavhasiz'}</span>
        </div>
      </div>

      <Toolbar editor={editor} />

      <div className="editor-scroll">
        <div className="editor-content">
          <div ref={emojiRef} style={{ position: 'relative', display: 'inline-block' }}>
            <div
              className="page-emoji"
              onClick={() => setShowEmojiPicker(o => !o)}
              title="Emoji o'zgartirish"
            >
              {emoji}
            </div>
            {showEmojiPicker && (
              <EmojiPicker emojis={EMOJIS} onSelect={selectEmoji} />
            )}
          </div>
          <textarea
            ref={titleRef}
            className="page-title-input"
            value={title}
            onChange={handleTitleChange}
            onKeyDown={handleTitleKeyDown}
            placeholder="Sarlavhasiz"
            rows={1}
          />
          <EditorContent editor={editor} className="tiptap-editor" />
        </div>
      </div>
    </>
  )
}
