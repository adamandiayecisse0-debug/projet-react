import StatCard from '../components/StatCard.tsx'
import Badge    from '../components/Badge.tsx'
import { BOOKS, EMPRUNTS } from '../data/mockData.ts'

function DashboardHome() {
  const stats = [
    { icon: '📚', label: 'Total livres',      value: BOOKS.length,                                         bgColor: '#e8f5e9', textColor: '#2e7d32' },
    { icon: '🔄', label: 'Emprunts en cours', value: EMPRUNTS.filter((e) => e.statut === 'En cours').length,   bgColor: '#e3f2fd', textColor: '#1565c0' },
    { icon: '⚠️', label: 'En retard',          value: EMPRUNTS.filter((e) => e.statut === 'En retard').length,  bgColor: '#fff8e1', textColor: '#f57f17' },
    { icon: '✅', label: 'Rendus ce mois',     value: EMPRUNTS.filter((e) => e.statut === 'Rendu').length,       bgColor: '#f3e5f5', textColor: '#6a1b9a' },
  ]

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-7">
        {stats.map((s) => <StatCard key={s.label} {...s} />)}
      </div>

      {/* Grille inférieure */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Emprunts récents */}
        <div className="card lg:col-span-3">
          <h3 className="font-serif mb-4" style={{ fontSize: 16, color: '#1a3a2a' }}>Emprunts récents</h3>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Livre</th>
                  <th>Emprunteur</th>
                  <th>Retour prévu</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                {EMPRUNTS.map((e) => (
                  <tr key={e.id}>
                    <td className="font-medium whitespace-nowrap">{e.livre}</td>
                    <td style={{ color: '#5a5a5a' }}>{e.emprunteur}</td>
                    <td className="text-xs whitespace-nowrap" style={{ color: '#5a5a5a' }}>{e.dateRetour}</td>
                    <td><Badge statut={e.statut} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Livres populaires */}
        <div className="card lg:col-span-2">
          <h3 className="font-serif mb-4" style={{ fontSize: 16, color: '#1a3a2a' }}>Livres populaires</h3>
          {BOOKS.slice(0, 5).map((b) => (
            <div key={b.id} className="flex items-center gap-3.5 py-2.5" style={{ borderBottom: '1px solid #f0ede4' }}>
              <span className="text-2xl">{b.cover}</span>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{b.title}</div>
                <div className="text-xs mt-0.5 truncate" style={{ color: '#5a5a5a' }}>{b.author}</div>
              </div>
              <Badge statut={b.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DashboardHome
