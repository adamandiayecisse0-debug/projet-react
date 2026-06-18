import { useState } from 'react'
import Badge  from '../components/Badge.tsx'
import Modal  from '../components/Modal.tsx'
import { BOOKS } from '../data/mockData.ts'
import type { Book, BookFormData, BookStatus } from '../types'

// ─── Formulaire livre ─────────────────────────────────────────
const GENRES  = ['Littérature', 'Roman', 'Classique', 'Naturalisme', 'Philosophie', 'Policier', 'Science-Fiction', 'Histoire']
const COVERS  = ['📖', '📚', '📕', '📗', '📘', '📙']
const STATUTS: BookStatus[] = ['Disponible', 'Emprunté', 'Réservé']

const EMPTY_FORM: BookFormData = { title: '', author: '', genre: 'Roman', status: 'Disponible', cover: '📖', isbn: '' }

interface BookFormProps {
  data:      BookFormData
  onChange:  (data: BookFormData) => void
  onSubmit:  () => void
  onCancel:  () => void
  submitLabel: string
}

function BookForm({ data, onChange, onSubmit, onCancel, submitLabel }: BookFormProps) {
  const set = (key: keyof BookFormData, val: string) =>
    onChange({ ...data, [key]: val })

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium mb-1" style={{ color: '#5a5a5a' }}>Titre *</label>
          <input className="form-input" placeholder="Titre du livre"
            value={data.title} onChange={(e) => set('title', e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1" style={{ color: '#5a5a5a' }}>Auteur *</label>
          <input className="form-input" placeholder="Nom de l'auteur"
            value={data.author} onChange={(e) => set('author', e.target.value)} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium mb-1" style={{ color: '#5a5a5a' }}>Genre</label>
          <select className="form-input" value={data.genre} onChange={(e) => set('genre', e.target.value)}>
            {GENRES.map((g) => <option key={g}>{g}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1" style={{ color: '#5a5a5a' }}>Statut</label>
          <select className="form-input" value={data.status}
            onChange={(e) => set('status', e.target.value as BookStatus)}>
            {STATUTS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium mb-1" style={{ color: '#5a5a5a' }}>ISBN</label>
        <input className="form-input" placeholder="978-X-XX-XXXXXX-X"
          value={data.isbn} onChange={(e) => set('isbn', e.target.value)} />
      </div>

      <div>
        <label className="block text-xs font-medium mb-2" style={{ color: '#5a5a5a' }}>Icône</label>
        <div className="flex gap-2">
          {COVERS.map((c) => (
            <button
              key={c}
              onClick={() => set('cover', c)}
              className="w-10 h-10 rounded-lg text-xl cursor-pointer transition-all"
              style={{
                background: data.cover === c ? '#1a3a2a' : '#f0ede4',
                border: 'none',
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3 mt-2">
        <button className="btn-primary flex-1 py-3" onClick={onSubmit}>{submitLabel}</button>
        <button
          onClick={onCancel}
          className="flex-1 py-3 rounded-lg cursor-pointer"
          style={{ background: '#f0ede4', color: '#1a3a2a', border: 'none', fontFamily: 'DM Sans, sans-serif', fontWeight: 500 }}
        >
          Annuler
        </button>
      </div>
    </div>
  )
}

// ─── Page Catalogue ───────────────────────────────────────────
function Catalogue() {
  const [books, setBooks]           = useState<Book[]>(BOOKS)
  const [search, setSearch]         = useState<string>('')
  const [filterGenre, setFilterGenre] = useState<string>('Tous')
  const [showAdd, setShowAdd]       = useState<boolean>(false)
  const [editBook, setEditBook]     = useState<Book | null>(null)
  const [formData, setFormData]     = useState<BookFormData>(EMPTY_FORM)
  const [deleteId, setDeleteId]     = useState<number | null>(null)

  const genres = ['Tous', ...new Set(books.map((b) => b.genre))]

  const filtered = books.filter((b) => {
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase()) ||
                        b.author.toLowerCase().includes(search.toLowerCase())
    const matchGenre  = filterGenre === 'Tous' || b.genre === filterGenre
    return matchSearch && matchGenre
  })

  // ── CRUD ──
  const openAdd = (): void => { setFormData(EMPTY_FORM); setShowAdd(true) }

  const handleAdd = (): void => {
    if (!formData.title.trim() || !formData.author.trim()) return
    const newBook: Book = { ...formData, id: Date.now() }
    setBooks((prev) => [...prev, newBook])
    setShowAdd(false)
  }

  const openEdit = (book: Book): void => {
    setEditBook(book)
    setFormData({ title: book.title, author: book.author, genre: book.genre,
                  status: book.status, cover: book.cover, isbn: book.isbn })
  }

  const handleEdit = (): void => {
    if (!editBook || !formData.title.trim() || !formData.author.trim()) return
    setBooks((prev) => prev.map((b) => b.id === editBook.id ? { ...b, ...formData } : b))
    setEditBook(null)
  }

  const handleDelete = (): void => {
    if (deleteId === null) return
    setBooks((prev) => prev.filter((b) => b.id !== deleteId))
    setDeleteId(null)
  }

  return (
    <div className="card">
      {/* Barre d'outils */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <input className="form-input" style={{ maxWidth: 300 }}
          placeholder="🔍  Rechercher un livre ou auteur..."
          value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="form-input" style={{ maxWidth: 180 }}
          value={filterGenre} onChange={(e) => setFilterGenre(e.target.value)}>
          {genres.map((g) => <option key={g}>{g}</option>)}
        </select>
        <div className="flex-1" />
        <button className="btn-primary" style={{ padding: '10px 20px', fontSize: 14 }} onClick={openAdd}>
          + Ajouter un livre
        </button>
      </div>

      {/* Tableau */}
      <div className="overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr><th>Livre</th><th>Auteur</th><th>Genre</th><th>ISBN</th><th>Statut</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map((b) => (
              <tr key={b.id}>
                <td>
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">{b.cover}</span>
                    <span className="font-medium whitespace-nowrap">{b.title}</span>
                  </div>
                </td>
                <td style={{ color: '#5a5a5a' }}>{b.author}</td>
                <td><span className="badge badge-blue">{b.genre}</span></td>
                <td className="text-xs font-mono" style={{ color: '#5a5a5a' }}>{b.isbn}</td>
                <td><Badge statut={b.status} /></td>
                <td>
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(b)}
                      className="text-xs px-3 py-1 rounded cursor-pointer"
                      style={{ background: '#e3f2fd', color: '#1565c0', border: 'none' }}>
                      Éditer
                    </button>
                    <button onClick={() => setDeleteId(b.id)}
                      className="text-xs px-3 py-1 rounded cursor-pointer"
                      style={{ background: '#fce4ec', color: '#c62828', border: 'none' }}>
                      Supprimer
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="text-center py-10" style={{ color: '#5a5a5a' }}>Aucun livre trouvé.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 text-sm" style={{ color: '#5a5a5a' }}>
        {filtered.length} livre{filtered.length > 1 ? 's' : ''} affiché{filtered.length > 1 ? 's' : ''}
      </div>

      {/* Modal Ajout */}
      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Ajouter un livre">
        <BookForm data={formData} onChange={setFormData}
          onSubmit={handleAdd} onCancel={() => setShowAdd(false)} submitLabel="Ajouter" />
      </Modal>

      {/* Modal Édition */}
      <Modal isOpen={editBook !== null} onClose={() => setEditBook(null)} title="Modifier le livre">
        <BookForm data={formData} onChange={setFormData}
          onSubmit={handleEdit} onCancel={() => setEditBook(null)} submitLabel="Enregistrer" />
      </Modal>

      {/* Modal Confirmation suppression */}
      <Modal isOpen={deleteId !== null} onClose={() => setDeleteId(null)} title="Confirmer la suppression">
        <p className="mb-6 text-sm" style={{ color: '#5a5a5a' }}>
          Êtes-vous sûr de vouloir supprimer ce livre ? Cette action est irréversible.
        </p>
        <div className="flex gap-3">
          <button onClick={handleDelete}
            className="flex-1 py-3 rounded-lg cursor-pointer font-medium"
            style={{ background: '#c62828', color: 'white', border: 'none', fontFamily: 'DM Sans, sans-serif' }}>
            Supprimer
          </button>
          <button onClick={() => setDeleteId(null)}
            className="flex-1 py-3 rounded-lg cursor-pointer font-medium"
            style={{ background: '#f0ede4', color: '#1a3a2a', border: 'none', fontFamily: 'DM Sans, sans-serif' }}>
            Annuler
          </button>
        </div>
      </Modal>
    </div>
  )
}

export default Catalogue
