import { useState } from 'react'

export default function BookForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [status, setStatus] = useState('todo')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    onAdd({ title: title.trim(), author: author.trim() || 'Bilinmeyen yazar', status })
    setTitle('')
    setAuthor('')
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <input
        aria-label="Kitap adı"
        placeholder="Kitap adı"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        aria-label="Yazar"
        placeholder="Yazar"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <select aria-label="Durum" value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="todo">Okunacak</option>
        <option value="doing">Okunuyor</option>
        <option value="done">Bitti</option>
      </select>
      <button type="submit">Kitap ekle</button>
    </form>
  )
}
