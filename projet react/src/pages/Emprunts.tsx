import { useState } from 'react'
import Badge from '../components/Badge.tsx'
import Modal from '../components/Modal.tsx'
import { EMPRUNTS, BOOKS, MEMBRES } from '../data/mockData.ts'
import type { Emprunt, EmpruntFormData } from '../types'

const EMPTY_FORM: EmpruntFormData = { livreId: 0, membreId: 0, dateRetour: '' }

function Emprunts() {
  const [emprunts, setEmprunts] = useState<Emprunt[]>(EMPRUNTS)
  const [showAdd, setShowAdd]   = useState<boolean>(false)
  const [formData, setFormData] = useState<EmpruntFormData>(EMPTY_FORM)
  const [formErr, setFormErr]   = useState<string>('')

  const actifs  = emprunts.filter((e) => e.statut !== 'Rendu')

  // ── Marquer comme rendu ──
  const markReturned = (id: number): void => {
    setEmprunts((prev) =>
      prev.map((e) => e.id === id ? { ...e, statut: 'Rendu' } : e)
    )
  }

  // ── Ajouter un emprunt ──
  const handleAdd = (): void => {
    setFormErr('')
    if (!formData.livreId || !formData.membreId || !formData.dateRetour) {
      setFormErr('Veuillez remplir tous les champs.')
      return
    }
    const livre  = BOOKS.find((b) => b.id === formData.livreId)
    const membre = MEMBRES.find((m) => m.id === formData.membreId)
    if (!livre || !membre) return

    const newEmprunt: Emprunt = {
      id:          Date.now(),
      livreId:     formData.livreId,
      livre:       livre.title,
      emprunteur:  `${membre.prenom} ${membre.nom}`,
      membreId:    formData.membreId,
      dateEmprunt: new Date().toISOString().split('T')[0],
      dateRetour:  formData.dateRetour,
      statut:      'En cours',
    }
    setEmprunts((prev) => [...prev, newEmprunt])
    setShowAdd(false)
    setFormData(EMPTY_FORM)
  }

  return (
    <div>
      {/* Résumé */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
        {[
          { label: 'En cours',     count: actifs.filter((e) => e.statut === 'En cours').length,  color: '#e3f2fd', tc: '#1565c0' },
          { label: 'En retard',    count: actifs.filter((e) => e.statut === 'En retard').length, color: '#fce4ec', tc: '#c62828' },
          { label: 'Total actifs', count: actifs.length,                                          color: '#f3e5f5', tc: '#6a1b9a' },
        ].map(({ label, count, color, tc }) => (
          <div key={label} className="stat-card flex items-center gap-4">
            <div className="rounded-xl w-12 h-12 flex items-center justify-center font-serif font-bold text-xl"
              style={{ background: color, color: tc }}>
              {count}
            </div>
            <div style={{ color: '#5a5a5a', fontSize: 14 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Tableau */}
      <div className="card">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-serif" style={{ fontSize: 16, color: '#1a3a2a' }}>Emprunts actifs</h3>
          <button className="btn-primary" style={{ padding: '9px 18px', fontSize: 14 }}
            onClick={() => { setShowAdd(true); setFormErr('') }}>
            + Nouvel emprunt
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr><th>Livre</th><th>Emprunteur</th><th>Emprunté le</th><th>Retour prévu</th><th>Statut</th><th>Action</th></tr>
            </thead>
            <tbody>
              {actifs.map((e) => (
                <tr key={e.id}>
                  <td className="font-medium whitespace-nowrap">{e.livre}</td>
                  <td>{e.emprunteur}</td>
                  <td className="text-xs whitespace-nowrap" style={{ color: '#5a5a5a' }}>{e.dateEmprunt}</td>
                  <td className="text-xs whitespace-nowrap font-medium"
                    style={{ color: e.statut === 'En retard' ? '#c62828' : '#5a5a5a' }}>
                    {e.dateRetour}
                  </td>
                  <td><Badge statut={e.statut} /></td>
                  <td>
                    <button onClick={() => markReturned(e.id)}
                      className="text-xs px-3 py-1.5 rounded cursor-pointer whitespace-nowrap"
                      style={{ background: '#e8f5e9', color: '#2e7d32', border: 'none' }}>
                      ✓ Marquer rendu
                    </button>
                  </td>
                </tr>
              ))}
              {actifs.length === 0 && (
                <tr><td colSpan={6} className="text-center py-10" style={{ color: '#5a5a5a' }}>Aucun emprunt actif.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Ajout */}
      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Nouvel emprunt">
        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-medium mb-1" style={{ color: '#5a5a5a' }}>Livre</label>
            <select className="form-input"
              value={formData.livreId}
              onChange={(e) => setFormData((f) => ({ ...f, livreId: Number(e.target.value) }))}>
              <option value={0}>-- Sélectionner un livre --</option>
              {BOOKS.filter((b) => b.status === 'Disponible').map((b) => (
                <option key={b.id} value={b.id}>{b.title}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1" style={{ color: '#5a5a5a' }}>Membre</label>
            <select className="form-input"
              value={formData.membreId}
              onChange={(e) => setFormData((f) => ({ ...f, membreId: Number(e.target.value) }))}>
              <option value={0}>-- Sélectionner un membre --</option>
              {MEMBRES.map((m) => (
                <option key={m.id} value={m.id}>{m.prenom} {m.nom}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1" style={{ color: '#5a5a5a' }}>Date de retour prévue</label>
            <input type="date" className="form-input"
              value={formData.dateRetour}
              onChange={(e) => setFormData((f) => ({ ...f, dateRetour: e.target.value }))} />
          </div>

          {formErr && (
            <div className="rounded-lg px-4 py-3 text-sm" style={{ background: '#fce4ec', color: '#c62828' }}>
              ⚠️ {formErr}
            </div>
          )}

          <div className="flex gap-3 mt-2">
            <button className="btn-primary flex-1 py-3" onClick={handleAdd}>Enregistrer</button>
            <button onClick={() => setShowAdd(false)}
              className="flex-1 py-3 rounded-lg cursor-pointer font-medium"
              style={{ background: '#f0ede4', color: '#1a3a2a', border: 'none', fontFamily: 'DM Sans, sans-serif' }}>
              Annuler
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default Emprunts
