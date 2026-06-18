import { useState } from 'react'
import Modal from '../components/Modal.tsx'
import { MEMBRES } from '../data/mockData.ts'
import type { Membre, MembreFormData } from '../types'

const EMPTY_FORM: MembreFormData = { prenom: '', nom: '', email: '' }

// ─── Formulaire membre ─────────────────────────────────────────
interface MembreFormProps {
  data:        MembreFormData
  onChange:    (data: MembreFormData) => void
  onSubmit:    () => void
  onCancel:    () => void
  submitLabel: string
  error:       string
}

function MembreForm({ data, onChange, onSubmit, onCancel, submitLabel, error }: MembreFormProps) {
  const set = (key: keyof MembreFormData, val: string) =>
    onChange({ ...data, [key]: val })

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium mb-1" style={{ color: '#5a5a5a' }}>Prénom *</label>
          <input className="form-input" placeholder="Amadou"
            value={data.prenom} onChange={(e) => set('prenom', e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1" style={{ color: '#5a5a5a' }}>Nom *</label>
          <input className="form-input" placeholder="Diallo"
            value={data.nom} onChange={(e) => set('nom', e.target.value)} />
        </div>
      </div>
      <div>
        <label className="block text-xs font-medium mb-1" style={{ color: '#5a5a5a' }}>Email *</label>
        <input className="form-input" type="email" placeholder="email@mail.sn"
          value={data.email} onChange={(e) => set('email', e.target.value)} />
      </div>
      {error && (
        <div className="rounded-lg px-4 py-3 text-sm" style={{ background: '#fce4ec', color: '#c62828' }}>
          ⚠️ {error}
        </div>
      )}
      <div className="flex gap-3 mt-2">
        <button className="btn-primary flex-1 py-3" onClick={onSubmit}>{submitLabel}</button>
        <button onClick={onCancel}
          className="flex-1 py-3 rounded-lg cursor-pointer font-medium"
          style={{ background: '#f0ede4', color: '#1a3a2a', border: 'none', fontFamily: 'DM Sans, sans-serif' }}>
          Annuler
        </button>
      </div>
    </div>
  )
}

// ─── Page Membres ─────────────────────────────────────────────
function Membres() {
  const [membres, setMembres]   = useState<Membre[]>(MEMBRES)
  const [search, setSearch]     = useState<string>('')
  const [showAdd, setShowAdd]   = useState<boolean>(false)
  const [editMembre, setEditMembre] = useState<Membre | null>(null)
  const [formData, setFormData] = useState<MembreFormData>(EMPTY_FORM)
  const [formErr, setFormErr]   = useState<string>('')
  const [deleteId, setDeleteId] = useState<number | null>(null)

  const filtered = membres.filter((m) =>
    `${m.prenom} ${m.nom}`.toLowerCase().includes(search.toLowerCase()) ||
    m.email.toLowerCase().includes(search.toLowerCase())
  )

  const validate = (data: MembreFormData): boolean => {
    if (!data.prenom.trim() || !data.nom.trim() || !data.email.trim()) {
      setFormErr('Veuillez remplir tous les champs.')
      return false
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setFormErr("Format d'email invalide.")
      return false
    }
    setFormErr('')
    return true
  }

  const handleAdd = (): void => {
    if (!validate(formData)) return
    const newMembre: Membre = { ...formData, id: Date.now(), empruntsActifs: 0, totalEmprunts: 0 }
    setMembres((prev) => [...prev, newMembre])
    setShowAdd(false)
    setFormData(EMPTY_FORM)
  }

  const openEdit = (m: Membre): void => {
    setEditMembre(m)
    setFormData({ prenom: m.prenom, nom: m.nom, email: m.email })
    setFormErr('')
  }

  const handleEdit = (): void => {
    if (!editMembre || !validate(formData)) return
    setMembres((prev) =>
      prev.map((m) => m.id === editMembre.id ? { ...m, ...formData } : m)
    )
    setEditMembre(null)
  }

  const handleDelete = (): void => {
    if (deleteId === null) return
    setMembres((prev) => prev.filter((m) => m.id !== deleteId))
    setDeleteId(null)
  }

  return (
    <div className="card">
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <input className="form-input" style={{ maxWidth: 280 }}
          placeholder="🔍  Rechercher un membre..."
          value={search} onChange={(e) => setSearch(e.target.value)} />
        <div className="flex-1" />
        <button className="btn-primary" style={{ padding: '9px 18px', fontSize: 14 }}
          onClick={() => { setShowAdd(true); setFormData(EMPTY_FORM); setFormErr('') }}>
          + Nouveau membre
        </button>
      </div>

      {/* Tableau */}
      <div className="overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr><th>Membre</th><th>Email</th><th>Actifs</th><th>Total</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map((m) => {
              const initials = `${m.prenom[0]}${m.nom[0]}`
              return (
                <tr key={m.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold text-white flex-shrink-0"
                        style={{ background: '#1a3a2a' }}>
                        {initials}
                      </div>
                      <span className="font-medium whitespace-nowrap">{m.prenom} {m.nom}</span>
                    </div>
                  </td>
                  <td className="text-sm" style={{ color: '#5a5a5a' }}>{m.email}</td>
                  <td className="text-center">
                    <span className="inline-flex w-7 h-7 rounded-full items-center justify-center text-xs font-semibold"
                      style={{
                        background: m.empruntsActifs > 0 ? '#e3f2fd' : '#f0ede4',
                        color:      m.empruntsActifs > 0 ? '#1565c0' : '#5a5a5a',
                      }}>
                      {m.empruntsActifs}
                    </span>
                  </td>
                  <td className="text-center">{m.totalEmprunts}</td>
                  <td>
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(m)}
                        className="text-xs px-3 py-1 rounded cursor-pointer"
                        style={{ background: '#e3f2fd', color: '#1565c0', border: 'none' }}>
                        Éditer
                      </button>
                      <button onClick={() => setDeleteId(m.id)}
                        className="text-xs px-3 py-1 rounded cursor-pointer"
                        style={{ background: '#fce4ec', color: '#c62828', border: 'none' }}>
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
            {filtered.length === 0 && (
              <tr><td colSpan={5} className="text-center py-10" style={{ color: '#5a5a5a' }}>Aucun membre trouvé.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 text-sm" style={{ color: '#5a5a5a' }}>
        {filtered.length} membre{filtered.length > 1 ? 's' : ''}
      </div>

      {/* Modal Ajout */}
      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Nouveau membre">
        <MembreForm data={formData} onChange={setFormData}
          onSubmit={handleAdd} onCancel={() => setShowAdd(false)} submitLabel="Ajouter" error={formErr} />
      </Modal>

      {/* Modal Édition */}
      <Modal isOpen={editMembre !== null} onClose={() => setEditMembre(null)} title="Modifier le membre">
        <MembreForm data={formData} onChange={setFormData}
          onSubmit={handleEdit} onCancel={() => setEditMembre(null)} submitLabel="Enregistrer" error={formErr} />
      </Modal>

      {/* Modal Suppression */}
      <Modal isOpen={deleteId !== null} onClose={() => setDeleteId(null)} title="Confirmer la suppression">
        <p className="mb-6 text-sm" style={{ color: '#5a5a5a' }}>
          Êtes-vous sûr de vouloir supprimer ce membre ? Cette action est irréversible.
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

export default Membres
