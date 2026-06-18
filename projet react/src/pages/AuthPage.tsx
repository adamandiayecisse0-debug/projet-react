import { useState, ChangeEvent } from 'react'
import { useNavigate } from 'react-router-dom'

// ─── Types ────────────────────────────────────────────────────
type AuthMode = 'login' | 'register' | 'reset'

interface FormState {
  email:   string
  password: string
  confirm: string
  prenom:  string
  nom:     string
}

interface FormErrors {
  email?:   string
  password?: string
  confirm?:  string
  prenom?:   string
  nom?:      string
}

interface PasswordStrength {
  score: number
  label: string
  color: string
}

interface AuthPageProps {
  onSuccess: (email: string) => void
}

// ─── Helpers de validation ────────────────────────────────────
const validateEmail = (email: string): string | undefined => {
  if (!email) return 'L\'email est requis'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Format d\'email invalide'
  return undefined
}

const validatePassword = (password: string): string | undefined => {
  if (!password) return 'Le mot de passe est requis'
  if (password.length < 8) return 'Minimum 8 caractères'
  return undefined
}

const getPasswordStrength = (password: string): PasswordStrength => {
  if (!password) return { score: 0, label: '', color: '' }
  let score = 0
  if (password.length >= 8)          score++
  if (/[A-Z]/.test(password))        score++
  if (/[0-9]/.test(password))        score++
  if (/[^A-Za-z0-9]/.test(password)) score++

  if (score <= 1) return { score: 1, label: 'Faible',  color: '#c62828' }
  if (score <= 2) return { score: 2, label: 'Moyen',   color: '#f57f17' }
  if (score <= 3) return { score: 3, label: 'Bon',     color: '#2196f3' }
  return              { score: 4, label: 'Fort',    color: '#2e7d32' }
}

// ─── Composant Alert ─────────────────────────────────────────
function Alert({ type, msg }: { type: 'error' | 'success'; msg: string }) {
  const styles = {
    error:   { background: '#fce4ec', color: '#c62828' },
    success: { background: '#e8f5e9', color: '#2e7d32' },
  }
  return (
    <div className="rounded-lg px-4 py-3 text-sm mt-3" style={styles[type]}>
      {type === 'error' ? '⚠️ ' : '✅ '}{msg}
    </div>
  )
}

// ─── Composant champ de formulaire ───────────────────────────
function FormField({
  label, type = 'text', placeholder, value, onChange, error,
}: {
  label:       string
  type?:       string
  placeholder: string
  value:       string
  onChange:    (e: ChangeEvent<HTMLInputElement>) => void
  error?:      string
}) {
  return (
    <div>
      <label className="block text-xs font-medium mb-1.5" style={{ color: '#5a5a5a' }}>{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`form-input ${error ? 'error' : ''}`}
      />
      {error && <p className="text-xs mt-1" style={{ color: '#c62828' }}>{error}</p>}
    </div>
  )
}

// ─── Page principale ─────────────────────────────────────────
const TABS: { id: AuthMode; label: string }[] = [
  { id: 'login',    label: 'Connexion' },
  { id: 'register', label: 'Inscription' },
  { id: 'reset',    label: 'Mot de passe' },
]

function AuthPage({ onSuccess }: AuthPageProps) {
  const navigate = useNavigate()
  const [mode, setMode] = useState<AuthMode>('login')
  const [form, setForm] = useState<FormState>({ email: '', password: '', confirm: '', prenom: '', nom: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [globalMsg, setGlobalMsg] = useState<{ type: 'error' | 'success'; text: string } | null>(null)

  const set = (key: keyof FormState, val: string): void =>
    setForm((f) => ({ ...f, [key]: val }))

  const clearAll = (): void => { setErrors({}); setGlobalMsg(null) }

  const handleModeChange = (m: AuthMode): void => { setMode(m); clearAll() }

  const handleSubmit = (): void => {
    clearAll()
    const newErrors: FormErrors = {}

    if (mode === 'login') {
      const emailErr = validateEmail(form.email)
      const passErr  = validatePassword(form.password)
      if (emailErr) newErrors.email   = emailErr
      if (passErr)  newErrors.password = passErr
      if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }
      onSuccess(form.email)
    }

    if (mode === 'register') {
      if (!form.prenom.trim()) newErrors.prenom = 'Le prénom est requis'
      if (!form.nom.trim())    newErrors.nom    = 'Le nom est requis'
      const emailErr = validateEmail(form.email)
      const passErr  = validatePassword(form.password)
      if (emailErr) newErrors.email = emailErr
      if (passErr)  newErrors.password = passErr
      if (!form.confirm)                       newErrors.confirm = 'Veuillez confirmer le mot de passe'
      else if (form.confirm !== form.password) newErrors.confirm = 'Les mots de passe ne correspondent pas'
      if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }
      onSuccess(form.email)
    }

    if (mode === 'reset') {
      const emailErr = validateEmail(form.email)
      if (emailErr) { setErrors({ email: emailErr }); return }
      setGlobalMsg({ type: 'success', text: `Lien envoyé à ${form.email}` })
    }
  }

  const strength = getPasswordStrength(form.password)

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-5"
      style={{ background: 'linear-gradient(135deg, #1a3a2a 0%, #2d5a3f 100%)' }}
    >
      {/* Bouton Accueil */}
      <button
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 text-sm font-medium px-5 py-2 rounded-lg transition-all duration-200 cursor-pointer"
        style={{
          background: 'rgba(255,255,255,0.1)',
          border: '1px solid rgba(255,255,255,0.25)',
          color: 'rgba(255,255,255,0.9)',
          fontFamily: 'DM Sans, sans-serif',
        }}
      >
        ← Accueil
      </button>
      <div
        className="w-full flex rounded-2xl overflow-hidden"
        style={{ maxWidth: 960, boxShadow: '0 24px 64px rgba(0,0,0,0.3)' }}
      >
        {/* ── Panneau gauche ── */}
        <div
          className="hidden md:flex flex-col justify-center flex-1 px-12 py-14"
          style={{ background: 'linear-gradient(160deg, #1a3a2a 0%, #2d6a4f 100%)' }}
        >
          <div className="text-5xl mb-4">📚</div>
          <h2 className="font-serif font-bold text-white mb-3" style={{ fontSize: 32 }}>
            Biblio<span style={{ color: '#d4a853' }}>Tech</span>
          </h2>
          <p className="mb-9" style={{ color: 'rgba(255,255,255,0.7)', fontSize: 15, lineHeight: 1.7 }}>
            Votre bibliothèque numérique. Gérez vos emprunts, explorez le catalogue
            et suivez vos lectures en toute simplicité.
          </p>
          {[
            'Catalogue de 2 500+ livres',
            'Suivi des emprunts en temps réel',
            'Historique personnel de lecture',
            'Notifications de retour automatiques',
          ].map((f) => (
            <div key={f} className="flex items-center gap-3 mb-4 text-sm" style={{ color: 'rgba(255,255,255,0.85)' }}>
              <span style={{ color: '#d4a853', fontSize: 16 }}>✓</span>
              {f}
            </div>
          ))}
        </div>

        {/* ── Panneau droit ── */}
        <div className="bg-white flex-1 flex flex-col justify-center px-8 md:px-11 py-10">
          {/* Onglets */}
          <div className="flex mb-6" style={{ borderBottom: '2px solid #e0d9c8' }}>
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => handleModeChange(t.id)}
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  padding: '10px 18px',
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: 'pointer',
                  background: 'none',
                  border: 'none',
                  borderBottom: `2px solid ${mode === t.id ? '#1a3a2a' : 'transparent'}`,
                  color: mode === t.id ? '#1a3a2a' : '#5a5a5a',
                  marginBottom: -2,
                  transition: 'all .2s',
                }}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* ── LOGIN ── */}
          {mode === 'login' && (
            <div className="flex flex-col gap-4">
              <div>
                <h3 className="font-serif mb-1" style={{ fontSize: 22, color: '#1a3a2a' }}>Bon retour !</h3>
                <p className="text-sm" style={{ color: '#5a5a5a' }}>Connectez-vous à votre espace BiblioTech</p>
              </div>
              <FormField label="Email" type="email" placeholder="votre@email.com"
                value={form.email} onChange={(e) => set('email', e.target.value)} error={errors.email} />
              <FormField label="Mot de passe" type="password" placeholder="••••••••"
                value={form.password} onChange={(e) => set('password', e.target.value)} error={errors.password} />
              <div className="text-right -mt-2">
                <span className="text-sm cursor-pointer" style={{ color: '#2d6a4f' }}
                  onClick={() => handleModeChange('reset')}>
                  Mot de passe oublié ?
                </span>
              </div>
              {globalMsg && <Alert type={globalMsg.type} msg={globalMsg.text} />}
              <button className="btn-primary w-full py-3.5" onClick={handleSubmit}>Se connecter</button>
              <p className="text-center text-sm" style={{ color: '#5a5a5a' }}>
                Pas encore de compte ?{' '}
                <span className="font-medium cursor-pointer" style={{ color: '#1a3a2a' }}
                  onClick={() => handleModeChange('register')}>
                  S'inscrire
                </span>
              </p>
            </div>
          )}

          {/* ── REGISTER ── */}
          {mode === 'register' && (
            <div className="flex flex-col gap-4">
              <div>
                <h3 className="font-serif mb-1" style={{ fontSize: 22, color: '#1a3a2a' }}>Créer un compte</h3>
                <p className="text-sm" style={{ color: '#5a5a5a' }}>Rejoignez la communauté BiblioTech</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <FormField label="Prénom" placeholder="Votre prénom"
                  value={form.prenom} onChange={(e) => set('prenom', e.target.value)} error={errors.prenom} />
                <FormField label="Nom" placeholder="Votre nom"
                  value={form.nom} onChange={(e) => set('nom', e.target.value)} error={errors.nom} />
              </div>
              <FormField label="Email" type="email" placeholder="votre@email.com"
                value={form.email} onChange={(e) => set('email', e.target.value)} error={errors.email} />
              <div>
                <FormField label="Mot de passe" type="password" placeholder="Minimum 8 caractères"
                  value={form.password} onChange={(e) => set('password', e.target.value)} error={errors.password} />
                {/* Indicateur de force */}
                {form.password && (
                  <div className="mt-2">
                    <div className="flex gap-1 mb-1">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-1.5 flex-1 rounded-full transition-all"
                          style={{ background: i <= strength.score ? strength.color : '#e0d9c8' }} />
                      ))}
                    </div>
                    <p className="text-xs" style={{ color: strength.color }}>{strength.label}</p>
                  </div>
                )}
              </div>
              <FormField label="Confirmer le mot de passe" type="password" placeholder="••••••••"
                value={form.confirm} onChange={(e) => set('confirm', e.target.value)} error={errors.confirm} />
              {globalMsg && <Alert type={globalMsg.type} msg={globalMsg.text} />}
              <button className="btn-primary w-full py-3.5" onClick={handleSubmit}>Créer mon compte</button>
            </div>
          )}

          {/* ── RESET ── */}
          {mode === 'reset' && (
            <div className="flex flex-col gap-4">
              <div>
                <h3 className="font-serif mb-1" style={{ fontSize: 22, color: '#1a3a2a' }}>Réinitialiser</h3>
                <p className="text-sm" style={{ color: '#5a5a5a' }}>
                  Entrez votre email pour recevoir un lien de réinitialisation
                </p>
              </div>
              <FormField label="Email" type="email" placeholder="votre@email.com"
                value={form.email} onChange={(e) => set('email', e.target.value)} error={errors.email} />
              {globalMsg && <Alert type={globalMsg.type} msg={globalMsg.text} />}
              <button className="btn-primary w-full py-3.5" onClick={handleSubmit}>Envoyer le lien</button>
              <p className="text-center text-sm">
                <span className="font-medium cursor-pointer" style={{ color: '#1a3a2a' }}
                  onClick={() => handleModeChange('login')}>
                  ← Retour à la connexion
                </span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AuthPage
