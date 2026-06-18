import { useState } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import LandingPage  from './pages/LandingPage.tsx'
import AuthPage     from './pages/AuthPage.tsx'
import Dashboard    from './pages/Dashboard.tsx'
import DashboardHome from './pages/DashboardHome.tsx'
import Catalogue    from './pages/Catalogue.tsx'
import Emprunts     from './pages/Emprunts.tsx'
import Historique   from './pages/Historique.tsx'
import Membres      from './pages/Membres.tsx'
import Admin        from './pages/Admin.tsx'

const ADMIN_EMAILS = ['admin@bibliotech.com', 'admin@mail.com']

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false)
  const [isAdmin, setIsAdmin] = useState<boolean>(false)
  const location = useLocation()

  const handleAuthSuccess = (email: string) => {
    const adminStatus = ADMIN_EMAILS.includes(email.toLowerCase())
    setIsAdmin(adminStatus)
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setIsAdmin(false)
  }

  // Si admin et on est sur /dashboard, rediriger vers /dashboard/admin
  if (isAuthenticated && isAdmin && location.pathname === '/dashboard') {
    return (
      <Routes>
        <Route path="*" element={<Navigate to="/dashboard/admin" replace />} />
      </Routes>
    )
  }

  return (
    <Routes>
      {/* ── Public ── */}
      <Route path="/" element={<LandingPage />} />
      <Route
        path="/auth"
        element={
          isAuthenticated
            ? <Navigate to={isAdmin ? '/dashboard/admin' : '/dashboard'} replace />
            : <AuthPage onSuccess={handleAuthSuccess} />
        }
      />

      {/* ── Protégé ── */}
      <Route
        path="/dashboard"
        element={
          isAuthenticated
            ? <Dashboard onLogout={handleLogout} isAdmin={isAdmin} />
            : <Navigate to="/auth" replace />
        }
      >
        {/* Nested routes — rendus via <Outlet /> dans Dashboard */}
        <Route index          element={<DashboardHome />} />
        <Route path="catalogue"  element={<Catalogue />} />
        <Route path="emprunts"   element={<Emprunts />} />
        <Route path="historique" element={<Historique />} />
        <Route path="membres"    element={<Membres />} />
        {isAdmin && <Route path="admin"      element={<Admin />} />}
      </Route>

      {/* ── Fallback ── */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
