import { useState } from 'react'
import Badge from '../components/Badge.tsx'
import { EMPRUNTS } from '../data/mockData.ts'
import type { EmpruntStatus } from '../types'

type FilterValue = 'Tous' | EmpruntStatus

const FILTERS: FilterValue[] = ['Tous', 'En cours', 'En retard', 'Rendu']

function Historique() {
  const [filter, setFilter] = useState<FilterValue>('Tous')
  const [search, setSearch] = useState<string>('')

  const filtered = EMPRUNTS.filter((e) => {
    const matchFilter = filter === 'Tous' || e.statut === filter
    const matchSearch = e.livre.toLowerCase().includes(search.toLowerCase()) ||
                        e.emprunteur.toLowerCase().includes(search.toLowerCase())
    return matchFilter && matchSearch
  })

  return (
    <div className="card">
      {/* Barre d'outils */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <input className="form-input" style={{ maxWidth: 260 }}
          placeholder="🔍  Livre ou emprunteur..."
          value={search} onChange={(e) => setSearch(e.target.value)} />
        <div className="flex gap-2 flex-wrap">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="text-xs px-3 py-1.5 rounded-full cursor-pointer transition-all"
              style={{
                background:  filter === f ? '#1a3a2a' : '#f0ede4',
                color:       filter === f ? 'white'   : '#5a5a5a',
                border: 'none',
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: 500,
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Tableau */}
      <div className="overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr><th>#</th><th>Livre</th><th>Emprunteur</th><th>Emprunté le</th><th>Retour prévu</th><th>Statut</th></tr>
          </thead>
          <tbody>
            {filtered.map((e) => (
              <tr key={e.id}>
                <td className="text-xs font-mono" style={{ color: '#9ca3af' }}>
                  {String(e.id).padStart(3, '0')}
                </td>
                <td className="font-medium">{e.livre}</td>
                <td>{e.emprunteur}</td>
                <td className="text-xs whitespace-nowrap" style={{ color: '#5a5a5a' }}>{e.dateEmprunt}</td>
                <td className="text-xs whitespace-nowrap" style={{ color: '#5a5a5a' }}>{e.dateRetour}</td>
                <td><Badge statut={e.statut} /></td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-10" style={{ color: '#5a5a5a' }}>
                  Aucun enregistrement trouvé.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 text-sm" style={{ color: '#5a5a5a' }}>
        {filtered.length} enregistrement{filtered.length > 1 ? 's' : ''}
      </div>
    </div>
  )
}

export default Historique
