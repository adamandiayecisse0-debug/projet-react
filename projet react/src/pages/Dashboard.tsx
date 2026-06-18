import { useState } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import Sidebar from '../components/Sidebar.tsx'
import type { DashboardPage } from '../types'

interface DashboardProps {
  onLogout: () => void
  isAdmin?: boolean
}

const PAGE_TITLES: Record<string, string> = {
  '':          'Tableau de bord',
  'catalogue':  'Catalogue des livres',
  'emprunts':   'Emprunts en cours',
  'historique': 'Historique complet',
  'membres':    'Gestion des membres',
  'admin':      'Tableau de Bord Admin',
}

function Dashboard({ onLogout, isAdmin = false }: DashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false)
  const navigate  = useNavigate()
  const location  = useLocation()

  // Déduire la page active depuis l'URL
  const segment     = location.pathname.split('/')[2] ?? ''
  const activePage  = (segment || 'dashboard') as DashboardPage
  const pageTitle   = PAGE_TITLES[segment] ?? 'Tableau de bord'

  const handleNavigate = (page: DashboardPage): void => {
    if (page === 'dashboard') navigate('/dashboard')
    else                       navigate(`/dashboard/${page}`)
    setSidebarOpen(false)
  }

  const handleLogout = (): void => {
    onLogout()
    navigate('/')
  }

  return (
    <div className="flex min-h-screen" style={{ background: '#f5f3ee' }}>
      {/* ── Sidebar ── */}
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        isAdmin={isAdmin}
      />

      {/* ── Contenu principal ── */}
      <main className="flex-1 p-5 md:p-8" style={{ marginLeft: 0 }}
        // Sur desktop la sidebar est fixe (240px), on décale via padding en md
      >
        <div className="md:ml-60">
          {/* ── En-tête ── */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              {/* Bouton burger — visible uniquement en mobile */}
              <button
                className="md:hidden p-2 rounded-lg cursor-pointer"
                style={{ background: 'white', border: '1px solid #e0d9c8', fontSize: 18 }}
                onClick={() => setSidebarOpen(true)}
              >
                ☰
              </button>
              <div>
                <h2 className="font-serif" style={{ fontSize: 'clamp(18px, 3vw, 26px)', color: '#1a3a2a' }}>
                  {pageTitle}
                </h2>
                <p className="text-sm mt-0.5 hidden sm:block" style={{ color: '#5a5a5a' }}>
                  Bibliothèque Universitaire de Dakar
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div
                className="text-sm px-3 py-2 rounded-lg cursor-pointer"
                style={{ background: 'white', border: '1px solid #e0d9c8', color: '#5a5a5a' }}
              >
                🔔
              </div>
              <div
                className="text-sm font-semibold px-3 py-2 rounded-lg text-white hidden sm:block"
                style={{ background: '#1a3a2a' }}
              >
                AD
              </div>
            </div>
          </div>

          {/* ── Contenu des sous-pages (via React Router Outlet) ── */}
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default Dashboard
