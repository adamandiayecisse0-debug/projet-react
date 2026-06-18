import type { DashboardPage } from '../types'

interface NavItem {
  id:    DashboardPage
  icon:  string
  label: string
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard',  icon: '🏠', label: 'Tableau de bord' },
  { id: 'catalogue',  icon: '📖', label: 'Catalogue' },
  { id: 'emprunts',   icon: '🔄', label: 'Emprunts' },
  { id: 'historique', icon: '📋', label: 'Historique' },
  { id: 'membres',    icon: '👤', label: 'Membres' },
  { id: 'admin',      icon: '🔧', label: 'Admin' },
]

interface SidebarProps {
  activePage: string
  onNavigate: (page: DashboardPage) => void
  onLogout:   () => void
  isOpen:     boolean
  onClose:    () => void
  isAdmin?:   boolean
}

function Sidebar({ activePage, onNavigate, onLogout, isOpen, onClose, isAdmin = false }: SidebarProps) {
  return (
    <>
      {/* ── Overlay mobile ── */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 md:hidden"
          style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={onClose}
        />
      )}

      {/* ── Sidebar ── */}
      <aside
        className={`
          fixed top-0 left-0 bottom-0 z-40 flex flex-col
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
        style={{ width: 240, background: '#1a3a2a' }}
      >
        {/* Logo */}
        <div
          className="font-serif text-xl font-bold px-6 py-5 mb-4"
          style={{ color: 'white', borderBottom: '1px solid rgba(255,255,255,0.1)' }}
        >
          📚 Biblio<span style={{ color: '#d4a853' }}>Tech</span>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col flex-1">
          {NAV_ITEMS.filter(item => item.id !== 'admin' || isAdmin).map((item) => (
            <div
              key={item.id}
              className={`sidebar-link ${activePage === item.id ? 'active' : ''}`}
              onClick={() => { onNavigate(item.id); onClose() }}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </nav>

        {/* Déconnexion */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="sidebar-link my-2" onClick={onLogout}>
            <span className="text-lg">🚪</span>
            <span>Déconnexion</span>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
