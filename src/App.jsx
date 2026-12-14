import { useMemo, useState } from 'react'
import useLocalStorage from './hooks/useLocalStorage'
import BookForm from './components/BookForm'
import BookCard from './components/BookCard'

const COLUMNS = [
  { id: 'todo', title: 'Okunacak' },
  { id: 'doing', title: 'Okunuyor' },
  { id: 'done', title: 'Bitti' },
]

const SAMPLE_BOOKS = [
  { id: 1, title: 'Sefiller', author: 'Victor Hugo', status: 'todo' },
  { id: 2, title: 'Simyacı', author: 'Paulo Coelho', status: 'doing' },
  { id: 3, title: 'Suç ve Ceza', author: 'Fyodor Dostoyevski', status: 'done' },
  { id: 4, title: 'Küçük Prens', author: 'Antoine de Saint-Exupéry', status: 'done' },
]

export default function App() {
  const [books, setBooks] = useLocalStorage('kitap-kanban-v1', SAMPLE_BOOKS)
  const [query, setQuery] = useState('')

  const addBook = (data) => setBooks((prev) => [...prev, { id: Date.now(), ...data }])
  const moveBook = (id, status) => setBooks((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)))
  const deleteBook = (id) => setBooks((prev) => prev.filter((b) => b.id !== id))

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr')
    if (!q) return books
    return books.filter((b) => `${b.title} ${b.author}`.toLocaleLowerCase('tr').includes(q))
  }, [books, query])

  const doneCount = books.filter((b) => b.status === 'done').length
  const percent = books.length ? Math.round((doneCount / books.length) * 100) : 0

  return (
    <div className="app">
      <header className="top">
        <div>
          <h1>📚 Kitap Kanban</h1>
          <p className="subtitle">Okuma listeni üç sütunda takip et.</p>
        </div>
        <div className="summary" aria-live="polite">
          <strong>{books.length}</strong> kitap · <strong>{doneCount}</strong> bitti
          <div className="progress" role="progressbar" aria-valuenow={percent} aria-valuemin="0" aria-valuemax="100">
            <span style={{ width: `${percent}%` }} />
          </div>
          <small>%{percent} tamamlandı</small>
        </div>
      </header>

      <BookForm onAdd={addBook} />

      <input
        className="search"
        type="search"
        placeholder="Kitap veya yazar ara…"
        aria-label="Ara"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <main className="board">
        {COLUMNS.map((col) => {
          const items = filtered.filter((b) => b.status === col.id)
          return (
            <section key={col.id} className={`column col-${col.id}`}>
              <h2>
                {col.title} <span className="count">{items.length}</span>
              </h2>
              {items.length === 0 && <p className="empty">Bu sütunda kitap yok.</p>}
              {items.map((b) => (
                <BookCard key={b.id} book={b} columns={COLUMNS} onMove={moveBook} onDelete={deleteBook} />
              ))}
            </section>
          )
        })}
      </main>
    </div>
  )
}
