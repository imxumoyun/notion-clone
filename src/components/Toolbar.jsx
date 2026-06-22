export default function Toolbar({ editor }) {
  if (!editor) return null

  const headingLevel = [1, 2, 3].find(l => editor.isActive('heading', { level: l }))

  const setHeading = (e) => {
    const val = e.target.value
    if (val === 'p') editor.chain().focus().setParagraph().run()
    else editor.chain().focus().toggleHeading({ level: parseInt(val) }).run()
  }

  const insertTable = () => {
    editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()
  }

  const btn = (label, action, activeCheck, title) => (
    <button
      className={`toolbar-btn${activeCheck ? ' active' : ''}`}
      onMouseDown={e => { e.preventDefault(); action() }}
      title={title || label}
    >
      {label}
    </button>
  )

  const div = () => <div className="toolbar-divider" />

  return (
    <div className="fixed-toolbar-wrap">
      <div className="toolbar">
        <select className="toolbar-select" value={headingLevel ? String(headingLevel) : 'p'} onChange={setHeading}>
          <option value="p">Matn</option>
          <option value="1">Sarlavha 1</option>
          <option value="2">Sarlavha 2</option>
          <option value="3">Sarlavha 3</option>
        </select>
        {div()}
        {btn('B', () => editor.chain().focus().toggleBold().run(), editor.isActive('bold'), 'Qalin (Ctrl+B)')}
        {btn('I', () => editor.chain().focus().toggleItalic().run(), editor.isActive('italic'), 'Kursiv (Ctrl+I)')}
        {btn('U', () => editor.chain().focus().toggleUnderline().run(), editor.isActive('underline'), "Ta'kidlash (Ctrl+U)")}
        {btn('S', () => editor.chain().focus().toggleStrike().run(), editor.isActive('strike'), "O'rtasi chizilgan")}
        {btn('`', () => editor.chain().focus().toggleCode().run(), editor.isActive('code'), 'Inline kod')}
        {btn('==', () => editor.chain().focus().toggleHighlight().run(), editor.isActive('highlight'), 'Ajratish')}
        {div()}
        {btn('❝', () => editor.chain().focus().toggleBlockquote().run(), editor.isActive('blockquote'), 'Iqtibos')}
        {btn('• —', () => editor.chain().focus().toggleBulletList().run(), editor.isActive('bulletList'), "Tartibbiz ro'yxat")}
        {btn('1 —', () => editor.chain().focus().toggleOrderedList().run(), editor.isActive('orderedList'), "Tartibli ro'yxat")}
        {btn('☑', () => editor.chain().focus().toggleTaskList().run(), editor.isActive('taskList'), "Vazifalar ro'yxati")}
        {div()}
        {btn('<>', () => editor.chain().focus().toggleCodeBlock().run(), editor.isActive('codeBlock'), 'Kod bloki')}
        {btn('▦', insertTable, false, 'Jadval qo\'shish')}
        {editor.isActive('table') && (<>
          {btn('+↓', () => editor.chain().focus().addRowAfter().run(), false, "Qator qo'shish")}
          {btn('+→', () => editor.chain().focus().addColumnAfter().run(), false, "Ustun qo'shish")}
          {btn('−↓', () => editor.chain().focus().deleteRow().run(), false, 'Qatorni o\'chirish')}
          {btn('−→', () => editor.chain().focus().deleteColumn().run(), false, 'Ustunni o\'chirish')}
          {btn('✕▦', () => editor.chain().focus().deleteTable().run(), false, 'Jadvalni o\'chirish')}
        </>)}
        {div()}
        {btn('—', () => editor.chain().focus().setHorizontalRule().run(), false, 'Gorizontal chiziq')}
        {div()}
        {btn('↩', () => editor.chain().focus().undo().run(), false, 'Bekor qilish (Ctrl+Z)')}
        {btn('↪', () => editor.chain().focus().redo().run(), false, 'Qayta bajarish (Ctrl+Y)')}
      </div>
    </div>
  )
}
