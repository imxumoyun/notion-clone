import { useState } from 'react'

export default function EmojiPicker({ emojis, onSelect }) {
  const [search, setSearch] = useState('')
  const filtered = search ? emojis.filter(e => e.includes(search)) : emojis
  return (
    <div className="emoji-picker">
      <input
        autoFocus
        className="emoji-search"
        placeholder="Emoji qidirish..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <div className="emoji-grid">
        {filtered.map(em => (
          <button key={em} onClick={() => onSelect(em)}>{em}</button>
        ))}
      </div>
    </div>
  )
}
