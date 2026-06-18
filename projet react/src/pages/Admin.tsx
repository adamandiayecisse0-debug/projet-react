import { useState, ChangeEvent } from 'react'
import { BOOKS, MEMBRES, EMPRUNTS } from '../data/mockData'
import type { Book, Membre, Emprunt } from '../types'

type AdminTab = 'livres' | 'membres' | 'emprunts'

function Admin() {
  const [tab, setTab] = useState<AdminTab>('livres')
  const [livres, setLivres] = useState<Book[]>(BOOKS)
  const [membres, setMembres] = useState<Membre[]>(MEMBRES)
  const [emprunts, setEmprunts] = useState<Emprunt[]>(EMPRUNTS)

  // ─── LIVRES ───────────────────────────────────────
  const [newBook, setNewBook] = useState({ title: '', author: '', genre: '', status: 'Disponible', isbn: '' })

  const addBook = () => {
    if (newBook.title && newBook.author) {
      const book: Book = {
        id: Math.max(...livres.map(b => b.id), 0) + 1,
        title: newBook.title,
        author: newBook.author,
        genre: newBook.genre,
        status: newBook.status as 'Disponible' | 'Emprunté' | 'Réservé',
        cover: '📖',
        isbn: newBook.isbn,
      }
      setLivres([...livres, book])
      setNewBook({ title: '', author: '', genre: '', status: 'Disponible', isbn: '' })
    }
  }

  const deleteBook = (id: number) => {
    setLivres(livres.filter(b => b.id !== id))
  }

  // ─── MEMBRES ──────────────────────────────────────
  const [newMembre, setNewMembre] = useState({ prenom: '', nom: '', email: '' })

  const addMembre = () => {
    if (newMembre.prenom && newMembre.nom && newMembre.email) {
      const membre: Membre = {
        id: Math.max(...membres.map(m => m.id), 0) + 1,
        prenom: newMembre.prenom,
        nom: newMembre.nom,
        email: newMembre.email,
        empruntsActifs: 0,
        totalEmprunts: 0,
      }
      setMembres([...membres, membre])
      setNewMembre({ prenom: '', nom: '', email: '' })
    }
  }

  const deleteMembre = (id: number) => {
    setMembres(membres.filter(m => m.id !== id))
  }

  // ─── EMPRUNTS ─────────────────────────────────────
  const [newEmprunt, setNewEmprunt] = useState({ livreId: 1, membreId: 1, dateRetour: '', statut: 'En cours' })

  const addEmprunt = () => {
    if (newEmprunt.livreId && newEmprunt.membreId && newEmprunt.dateRetour) {
      const livre = livres.find(b => b.id === newEmprunt.livreId)
      const membre = membres.find(m => m.id === newEmprunt.membreId)
      
      if (livre && membre) {
        const emprunt: Emprunt = {
          id: Math.max(...emprunts.map(e => e.id), 0) + 1,
          livreId: newEmprunt.livreId,
          livre: livre.title,
          membreId: newEmprunt.membreId,
          emprunteur: `${membre.prenom} ${membre.nom}`,
          dateEmprunt: new Date().toISOString().split('T')[0],
          dateRetour: newEmprunt.dateRetour,
          statut: newEmprunt.statut as 'En cours' | 'Rendu' | 'En retard',
        }
        setEmprunts([...emprunts, emprunt])
        setNewEmprunt({ livreId: 1, membreId: 1, dateRetour: '', statut: 'En cours' })
      }
    }
  }

  const deleteEmprunt = (id: number) => {
    setEmprunts(emprunts.filter(e => e.id !== id))
  }

  return (
    <div className="p-6" style={{ background: '#faf8f3', minHeight: '100vh' }}>
      <h1 className="font-serif text-3xl mb-6" style={{ color: '#1a3a2a' }}>🔧 Tableau de Bord Admin</h1>

      {/* ── Onglets ── */}
      <div className="flex gap-4 mb-6" style={{ borderBottom: '2px solid #e0d9c8' }}>
        {(['livres', 'membres', 'emprunts'] as AdminTab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="px-6 py-3 font-medium transition-all"
            style={{
              borderBottom: tab === t ? '3px solid #2d6a4f' : 'none',
              color: tab === t ? '#1a3a2a' : '#5a5a5a',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              marginBottom: -2,
            }}
          >
            {t === 'livres' ? '📚 Livres' : t === 'membres' ? '👥 Membres' : '📋 Emprunts'}
          </button>
        ))}
      </div>

      {/* ── LIVRES ── */}
      {tab === 'livres' && (
        <div className="bg-white rounded-lg p-6 shadow">
          <h2 className="text-xl font-bold mb-4" style={{ color: '#1a3a2a' }}>Ajouter un Livre</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
            <input
              type="text"
              placeholder="Titre"
              value={newBook.title}
              onChange={(e) => setNewBook({...newBook, title: e.target.value})}
              className="px-3 py-2 border rounded"
            />
            <input
              type="text"
              placeholder="Auteur"
              value={newBook.author}
              onChange={(e) => setNewBook({...newBook, author: e.target.value})}
              className="px-3 py-2 border rounded"
            />
            <input
              type="text"
              placeholder="Genre"
              value={newBook.genre}
              onChange={(e) => setNewBook({...newBook, genre: e.target.value})}
              className="px-3 py-2 border rounded"
            />
            <select
              value={newBook.status}
              onChange={(e) => setNewBook({...newBook, status: e.target.value})}
              className="px-3 py-2 border rounded"
            >
              <option>Disponible</option>
              <option>Emprunté</option>
              <option>Réservé</option>
            </select>
            <button
              onClick={addBook}
              className="btn-primary px-4 py-2 rounded"
            >
              ➕ Ajouter
            </button>
          </div>

          <h3 className="text-lg font-bold mb-3" style={{ color: '#1a3a2a' }}>Liste des Livres ({livres.length})</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead style={{ background: '#e8f5e9' }}>
                <tr>
                  <th className="px-3 py-2 text-left">ID</th>
                  <th className="px-3 py-2 text-left">Titre</th>
                  <th className="px-3 py-2 text-left">Auteur</th>
                  <th className="px-3 py-2 text-left">Genre</th>
                  <th className="px-3 py-2 text-left">Status</th>
                  <th className="px-3 py-2 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {livres.map((book) => (
                  <tr key={book.id} style={{ borderBottom: '1px solid #e0d9c8' }}>
                    <td className="px-3 py-2">{book.id}</td>
                    <td className="px-3 py-2">{book.title}</td>
                    <td className="px-3 py-2">{book.author}</td>
                    <td className="px-3 py-2">{book.genre}</td>
                    <td className="px-3 py-2">
                      <span className="px-2 py-1 rounded text-xs"
                        style={{
                          background: book.status === 'Disponible' ? '#c8e6c9' : book.status === 'Emprunté' ? '#ffccbc' : '#fff9c4',
                          color: '#1a3a2a'
                        }}>
                        {book.status}
                      </span>
                    </td>
                    <td className="px-3 py-2">
                      <button
                        onClick={() => deleteBook(book.id)}
                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                      >
                        🗑️ Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── MEMBRES ── */}
      {tab === 'membres' && (
        <div className="bg-white rounded-lg p-6 shadow">
          <h2 className="text-xl font-bold mb-4" style={{ color: '#1a3a2a' }}>Ajouter un Membre</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            <input
              type="text"
              placeholder="Prénom"
              value={newMembre.prenom}
              onChange={(e) => setNewMembre({...newMembre, prenom: e.target.value})}
              className="px-3 py-2 border rounded"
            />
            <input
              type="text"
              placeholder="Nom"
              value={newMembre.nom}
              onChange={(e) => setNewMembre({...newMembre, nom: e.target.value})}
              className="px-3 py-2 border rounded"
            />
            <input
              type="email"
              placeholder="Email"
              value={newMembre.email}
              onChange={(e) => setNewMembre({...newMembre, email: e.target.value})}
              className="px-3 py-2 border rounded"
            />
            <button
              onClick={addMembre}
              className="btn-primary px-4 py-2 rounded"
            >
              ➕ Ajouter
            </button>
          </div>

          <h3 className="text-lg font-bold mb-3" style={{ color: '#1a3a2a' }}>Liste des Membres ({membres.length})</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead style={{ background: '#e8f5e9' }}>
                <tr>
                  <th className="px-3 py-2 text-left">ID</th>
                  <th className="px-3 py-2 text-left">Prénom</th>
                  <th className="px-3 py-2 text-left">Nom</th>
                  <th className="px-3 py-2 text-left">Email</th>
                  <th className="px-3 py-2 text-left">Emprunts Actifs</th>
                  <th className="px-3 py-2 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {membres.map((membre) => (
                  <tr key={membre.id} style={{ borderBottom: '1px solid #e0d9c8' }}>
                    <td className="px-3 py-2">{membre.id}</td>
                    <td className="px-3 py-2">{membre.prenom}</td>
                    <td className="px-3 py-2">{membre.nom}</td>
                    <td className="px-3 py-2 text-xs">{membre.email}</td>
                    <td className="px-3 py-2">{membre.empruntsActifs}</td>
                    <td className="px-3 py-2">
                      <button
                        onClick={() => deleteMembre(membre.id)}
                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                      >
                        🗑️ Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── EMPRUNTS ── */}
      {tab === 'emprunts' && (
        <div className="bg-white rounded-lg p-6 shadow">
          <h2 className="text-xl font-bold mb-4" style={{ color: '#1a3a2a' }}>Ajouter un Emprunt</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
            <select
              value={newEmprunt.livreId}
              onChange={(e) => setNewEmprunt({...newEmprunt, livreId: parseInt(e.target.value)})}
              className="px-3 py-2 border rounded"
            >
              {livres.map(b => <option key={b.id} value={b.id}>{b.title}</option>)}
            </select>
            <select
              value={newEmprunt.membreId}
              onChange={(e) => setNewEmprunt({...newEmprunt, membreId: parseInt(e.target.value)})}
              className="px-3 py-2 border rounded"
            >
              {membres.map(m => <option key={m.id} value={m.id}>{m.prenom} {m.nom}</option>)}
            </select>
            <input
              type="date"
              value={newEmprunt.dateRetour}
              onChange={(e) => setNewEmprunt({...newEmprunt, dateRetour: e.target.value})}
              className="px-3 py-2 border rounded"
            />
            <select
              value={newEmprunt.statut}
              onChange={(e) => setNewEmprunt({...newEmprunt, statut: e.target.value})}
              className="px-3 py-2 border rounded"
            >
              <option>En cours</option>
              <option>Rendu</option>
              <option>En retard</option>
            </select>
            <button
              onClick={addEmprunt}
              className="btn-primary px-4 py-2 rounded"
            >
              ➕ Ajouter
            </button>
          </div>

          <h3 className="text-lg font-bold mb-3" style={{ color: '#1a3a2a' }}>Liste des Emprunts ({emprunts.length})</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead style={{ background: '#e8f5e9' }}>
                <tr>
                  <th className="px-3 py-2 text-left">ID</th>
                  <th className="px-3 py-2 text-left">Livre</th>
                  <th className="px-3 py-2 text-left">Membre</th>
                  <th className="px-3 py-2 text-left">Date Emprunt</th>
                  <th className="px-3 py-2 text-left">Date Retour</th>
                  <th className="px-3 py-2 text-left">Statut</th>
                  <th className="px-3 py-2 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {emprunts.map((emprunt) => (
                  <tr key={emprunt.id} style={{ borderBottom: '1px solid #e0d9c8' }}>
                    <td className="px-3 py-2">{emprunt.id}</td>
                    <td className="px-3 py-2">{emprunt.livre}</td>
                    <td className="px-3 py-2">{emprunt.emprunteur}</td>
                    <td className="px-3 py-2 text-xs">{emprunt.dateEmprunt}</td>
                    <td className="px-3 py-2 text-xs">{emprunt.dateRetour}</td>
                    <td className="px-3 py-2">
                      <span className="px-2 py-1 rounded text-xs"
                        style={{
                          background: emprunt.statut === 'En cours' ? '#c8e6c9' : emprunt.statut === 'Rendu' ? '#a5d6a7' : '#ffccbc',
                          color: '#1a3a2a'
                        }}>
                        {emprunt.statut}
                      </span>
                    </td>
                    <td className="px-3 py-2">
                      <button
                        onClick={() => deleteEmprunt(emprunt.id)}
                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                      >
                        🗑️ Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default Admin
