const COLORS = ['#e76f51', '#2a9d8f', '#e9c46a', '#264653', '#8e6bbf', '#f4845f']

// Başlıktan sabit bir kapak rengi üretir.
function coverColor(title) {
  let sum = 0
  for (const ch of title) sum += ch.charCodeAt(0)
  return COLORS[sum % COLORS.length]
}

export default function BookCard({ book, columns, onMove, onDelete }) {
  const idx = columns.findIndex((c) => c.id === book.status)
  const prev = columns[idx - 1]
  const next = columns[idx + 1]

  return (
    <article className="card">
      <div className="cover" style={{ background: coverColor(book.title) }} aria-hidden="true">
        {book.title.charAt(0).toUpperCase()}
      </div>
      <div className="card-body">
        <h3>{book.title}</h3>
        <p className="author">{book.author}</p>
        <div className="card-actions">
          {prev && (
            <button className="ghost" onClick={() => onMove(book.id, prev.id)} title={`${prev.title} sütununa taşı`}>
              ← {prev.title}
            </button>
          )}
          {next && (
            <button className="primary" onClick={() => onMove(book.id, next.id)} title={`${next.title} sütununa taşı`}>
              {next.title} →
            </button>
          )}
          <button className="danger" onClick={() => onDelete(book.id)} aria-label={`${book.title} kitabını sil`}>
            Sil
          </button>
        </div>
      </div>
    </article>
  )
}
