import { useState, useCallback } from 'react'
import Sidebar from './components/Sidebar'
import EditorPage from './components/EditorPage'

const DEFAULT_PAGES = [
  {
    id: '1',
    title: "Boshlang'ich sahifa",
    emoji: '👋',
    content: "<h1>Xush kelibsiz!</h1><p>Bu sizning shaxsiy Notion-kabi matn muharriringiz.</p><ul><li><strong>Sarlavhalar</strong> — H1, H2, H3</li><li><strong>Ro'yxatlar</strong> — tartibli va tartibbiz</li><li><em>Matn formatlash</em> — qalin, kursiv, chizilgan</li><li>Kod bloklari sintaksis ajratish bilan</li><li>Jadvallar va vazifalar ro'yxati</li></ul><p>Yangi blok qo'shish uchun <code>/</code> belgisini tering.</p>"
  },
  {
    id: '2',
    title: 'Kod namunalari',
    emoji: '💻',
    content: '<h1>Kod namunalari</h1><p>JavaScript:</p><pre><code class="language-javascript">function greet(name) {\n  const msg = `Salom, ${name}!`;\n  console.log(msg);\n  return msg;\n}\n\ngreet("Dunyo");</code></pre><p>Python:</p><pre><code class="language-python">def fibonacci(n):\n    if n <= 1:\n        return n\n    return fibonacci(n-1) + fibonacci(n-2)\n\nprint(fibonacci(10))</code></pre>'
  },
  {
    id: '3',
    title: 'Jadval misoli',
    emoji: '📊',
    content: "<h1>Jadval misoli</h1><table><tbody><tr><th>Mahsulot</th><th>Narx</th><th>Miqdor</th><th>Holat</th></tr><tr><td>Noutbuk</td><td>5,500,000 so'm</td><td>10</td><td>Mavjud</td></tr><tr><td>Sichqoncha</td><td>150,000 so'm</td><td>25</td><td>Mavjud</td></tr><tr><td>Klaviatura</td><td>350,000 so'm</td><td>0</td><td>Tugagan</td></tr></tbody></table>"
  },
]

export default function App() {
  const [pages, setPages] = useState(DEFAULT_PAGES)
  const [activeId, setActiveId] = useState('1')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const activePage = pages.find(p => p.id === activeId)

  const createPage = useCallback(() => {
    const id = Date.now().toString()
    const page = { id, title: 'Yangi sahifa', emoji: '📄', content: '' }
    setPages(prev => [...prev, page])
    setActiveId(id)
  }, [])

  const updatePage = useCallback((id, changes) => {
    setPages(prev => prev.map(p => p.id === id ? { ...p, ...changes } : p))
  }, [])

  const deletePage = useCallback((id) => {
    setPages(prev => {
      const next = prev.filter(p => p.id !== id)
      if (activeId === id && next.length > 0) setActiveId(next[0].id)
      return next
    })
  }, [activeId])

  return (
    <div className="app">
      <Sidebar
        pages={pages}
        activeId={activeId}
        isOpen={sidebarOpen}
        onSelect={setActiveId}
        onCreate={createPage}
        onDelete={deletePage}
        onRename={(id, title) => updatePage(id, { title })}
      />
      <div className="editor-area">
        {activePage ? (
          <EditorPage
            key={activePage.id}
            page={activePage}
            sidebarOpen={sidebarOpen}
            onToggleSidebar={() => setSidebarOpen(o => !o)}
            onChange={(changes) => updatePage(activePage.id, changes)}
          />
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3>Sahifa tanlanmagan</h3>
            <p>Chap paneldan sahifa tanlang yoki yangi sahifa yarating</p>
            <button className="btn-primary" onClick={createPage}>Yangi sahifa</button>
          </div>
        )}
      </div>
    </div>
  )
}
