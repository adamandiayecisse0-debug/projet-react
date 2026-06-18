import { useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()

  return (
    <nav
      className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-10"
      style={{ background: '#1a3a2a', height: 68 }}
    >
      <div className="font-serif text-white text-xl font-bold tracking-wide flex items-center gap-2">
        📚 Biblio<span style={{ color: '#d4a853' }}>Tech</span>
      </div>

      <ul className="hidden md:flex gap-6 list-none">
        {['Accueil', 'Catalogue', 'Services', 'Contact'].map((item) => (
          <li key={item}>
            <a
              href="#"
              className="text-sm transition-colors duration-200 no-underline"
              style={{ color: 'rgba(255,255,255,0.8)' }}
              onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = 'white')}
              onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.8)')}
            >
              {item}
            </a>
          </li>
        ))}
      </ul>

      <div className="flex gap-3">
        <button
          onClick={() => navigate('/auth')}
          className="text-sm font-medium px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer"
          style={{
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.25)',
            color: 'rgba(255,255,255,0.9)',
            fontFamily: 'DM Sans, sans-serif',
          }}
        >
          Connexion
        </button>
        <button
          onClick={() => navigate('/auth')}
          className="btn-accent text-sm px-5 py-2"
        >
          S'inscrire
        </button>
      </div>
    </nav>
  )
}

export default Navbar
