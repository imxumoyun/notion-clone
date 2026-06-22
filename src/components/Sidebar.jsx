import { useState } from 'react'

export default function Sidebar({ pages, activeId, isOpen, onSelect, onCreate, onDelete, onRename }) {
  const [editingId, setEditingId] = useState(null)
  const [editValue, setEditValue] = useState('')

  const startRename = (e, page) => {
    e.stopPropagation()
    setEditingId(page.id)
    setEditValue(page.title)
  }

  const commitRename = (id) => {
    if (editValue.trim()) onRename(id, editValue.trim())
    setEditingId(null)
  }

  return (
    <div className={`sidebar${isOpen ? '' : ' collapsed'}`}>
      <div className="sidebar-header">
        <span style={{ fontSize: 20 }}>📒</span>
        <span className="workspace-name">Mening Daftarim</span>
      </div>
      <div className="sidebar-nav">
        <div className="sidebar-section-title">Sahifalar</div>
        {pages.map(page => (
          <div
            key={page.id}
            className={`page-item${activeId === page.id ? ' active' : ''}`}
            onClick={() => onSelect(page.id)}
          >
            <span className="page-icon">{page.emoji}</span>
            {editingId === page.id ? (
              <input
                autoFocus
                value={editValue}
                onChange={e => setEditValue(e.target.value)}
                onBlur={() => commitRename(page.id)}
                onKeyDown={e => { if (e.key === 'Enter') commitRename(page.id); if (e.key === 'Escape') setEditingId(null) }}
                onClick={e => e.stopPropagation()}
                style={{ flex: 1, border: '1px solid var(--accent)', borderRadius: 3, padding: '1px 4px', fontSize: 13, fontFamily: 'inherit', outline: 'none' }}
              />
            ) : (
              <span className="page-title">{page.title}</span>
            )}
            <div className="page-actions">
              <button className="icon-btn" title="Nomi o'zgartirish" onClick={e => startRename(e, page)}>✏️</button>
              <button className="icon-btn" title="O'chirish" onClick={e => { e.stopPropagation(); onDelete(page.id) }}>🗑️</button>
            </div>
          </div>
        ))}
        <button className="new-page-btn" onClick={onCreate}>
          <span style={{ fontSize: 16 }}>+</span>
          Yangi sahifa
        </button>
      </div>
    </div>
  )
}
