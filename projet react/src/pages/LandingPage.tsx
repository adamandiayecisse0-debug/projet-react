import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.tsx'
import { BOOKS } from '../data/mockData.ts'

const FEATURES = [
  { icon: '📚', title: 'Catalogue complet',    desc: 'Explorez plus de 2 500 livres classés par genre, auteur et disponibilité.' },
  { icon: '🔄', title: 'Gestion des emprunts', desc: 'Suivez en temps réel tous vos emprunts et dates de retour.' },
  { icon: '📊', title: 'Statistiques',          desc: 'Analysez les tendances de lecture et les emprunts de votre bibliothèque.' },
  { icon: '🔔', title: 'Notifications',         desc: 'Recevez des alertes avant les dates limites de retour.' },
  { icon: '👤', title: 'Espace personnel',      desc: 'Chaque membre dispose de son propre historique de lectures.' },
  { icon: '🔍', title: 'Recherche avancée',     desc: "Trouvez rapidement n'importe quel livre avec notre moteur de recherche." },
]

function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen" style={{ background: '#faf8f3' }}>
      <Navbar />

      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden flex items-center"
        style={{
          minHeight: '88vh',
          background: 'linear-gradient(135deg, #1a3a2a 0%, #2d5a3f 60%, #2d6a4f 100%)',
        }}
      >
        <div
          className="absolute rounded-full pointer-events-none"
          style={{ width: 500, height: 500, right: -100, top: -100, background: 'rgba(212,168,83,0.08)' }}
        />
        <div
          className="absolute rounded-full pointer-events-none"
          style={{ width: 350, height: 350, left: -80, bottom: -80, background: 'rgba(255,255,255,0.04)' }}
        />

        <div className="relative max-w-6xl mx-auto px-6 md:px-14 flex flex-col md:flex-row items-center gap-12 md:gap-20 w-full py-16">
          {/* Texte */}
          <div className="flex-1 text-center md:text-left">
            <div
              className="inline-block text-xs font-medium px-4 py-1.5 rounded-full mb-6"
              style={{ background: 'rgba(212,168,83,0.15)', color: '#d4a853', border: '1px solid rgba(212,168,83,0.3)' }}
            >
              📚 Gestion Intelligente de Bibliothèque
            </div>

            <h1 className="font-serif text-white font-bold mb-5" style={{ fontSize: 'clamp(32px, 5vw, 52px)', lineHeight: 1.15 }}>
              Votre bibliothèque,<br />
              <span style={{ color: '#d4a853' }}>réinventée</span>
            </h1>

            <p className="mb-8 max-w-lg mx-auto md:mx-0" style={{ color: 'rgba(255,255,255,0.75)', fontSize: 17, lineHeight: 1.7 }}>
              Gérez vos emprunts, suivez vos lectures et explorez notre catalogue en toute simplicité.
              Une expérience moderne pour les amoureux des livres.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button
                className="btn-accent"
                style={{ fontSize: 16, padding: '14px 32px' }}
                onClick={() => navigate('/auth')}
              >
                Commencer gratuitement
              </button>
              <button
                style={{
                  background: 'rgba(255,255,255,0.1)', color: 'white',
                  border: '1.5px solid rgba(255,255,255,0.3)',
                  padding: '14px 32px', borderRadius: 8, fontSize: 16,
                  cursor: 'pointer', fontFamily: 'DM Sans, sans-serif',
                }}
              >
                Voir le catalogue
              </button>
            </div>

            <div className="flex gap-8 mt-10 justify-center md:justify-start">
              {[['2 500+', 'Livres disponibles'], ['1 200', 'Membres actifs'], ['98 %', 'Satisfaction']].map(
                ([n, l]) => (
                  <div key={l}>
                    <div className="font-serif font-bold" style={{ color: '#d4a853', fontSize: 24 }}>{n}</div>
                    <div className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.6)' }}>{l}</div>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Carte aperçu */}
          <div className="flex-1 w-full flex justify-center">
            <div
              className="rounded-2xl p-8 w-full"
              style={{
                maxWidth: 340,
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              <div className="text-xs font-medium mb-4" style={{ color: '#d4a853' }}>📖 Livres populaires</div>
              {BOOKS.slice(0, 4).map((b) => (
                <div key={b.id} className="flex items-center gap-3.5 py-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <span className="text-2xl">{b.cover}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white truncate">{b.title}</div>
                    <div className="text-xs mt-0.5 truncate" style={{ color: 'rgba(255,255,255,0.5)' }}>{b.author}</div>
                  </div>
                  <div
                    className="text-xs px-2.5 py-1 rounded-full whitespace-nowrap"
                    style={{
                      background: b.status === 'Disponible' ? 'rgba(39,174,96,0.2)' : 'rgba(212,168,83,0.2)',
                      color:      b.status === 'Disponible' ? '#6fcf97' : '#d4a853',
                    }}
                  >
                    {b.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FONCTIONNALITÉS ── */}
      <section className="bg-white py-20 px-6 md:px-14">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-serif mb-3" style={{ fontSize: 38, color: '#1a3a2a' }}>Nos fonctionnalités</h2>
            <p style={{ color: '#5a5a5a', fontSize: 16 }}>Tout ce dont vous avez besoin pour gérer votre bibliothèque</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
            {FEATURES.map(({ icon, title, desc }) => (
              <div key={title} className="card text-center">
                <div className="text-4xl mb-4">{icon}</div>
                <h3 className="font-serif mb-2.5" style={{ fontSize: 18, color: '#1a3a2a' }}>{title}</h3>
                <p style={{ color: '#5a5a5a', fontSize: 14, lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 text-center px-6" style={{ background: '#faf8f3' }}>
        <h2 className="font-serif mb-4" style={{ fontSize: 36, color: '#1a3a2a' }}>Prêt à rejoindre BiblioTech ?</h2>
        <p className="mb-7" style={{ color: '#5a5a5a', fontSize: 16 }}>
          Créez votre compte en moins de 2 minutes et commencez à explorer.
        </p>
        <button
          className="btn-primary"
          style={{ fontSize: 16, padding: '14px 40px' }}
          onClick={() => navigate('/auth')}
        >
          Créer mon compte gratuitement
        </button>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-6 text-center text-sm" style={{ background: '#1a3a2a', color: 'rgba(255,255,255,0.5)' }}>
        © 2026 BiblioTech — Gestion de bibliothèque | Projet Dev Frontend — M. SOUMARE
      </footer>
    </div>
  )
}

export default LandingPage
