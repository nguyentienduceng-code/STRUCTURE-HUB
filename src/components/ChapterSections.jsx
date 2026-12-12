export default function ChapterSections({ items, value, onChange }) {
  return (
    <>
      <label className="chapter-select">Mục đang đọc
        <select value={value} onChange={event => onChange(items[event.target.selectedIndex][0])}>
          {items.map(([id, title]) => <option key={id} value={id}>{title}</option>)}
        </select>
      </label>
      <div className="tab-nav" role="group" aria-label="Các mục trong chuyên đề">
        {items.map(([id, title]) => (
          <button key={id} type="button" className={`tab-btn ${id === value ? 'active' : ''}`}
            aria-pressed={id === value} onClick={() => onChange(id)}>{title}</button>
        ))}
      </div>
    </>
  );
}
