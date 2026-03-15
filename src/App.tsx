import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '@/hooks/use-auth'
import Layout from '@/components/Layout'
import NotFound from '@/pages/NotFound'
import Login from '@/pages/Login'
import SurgicalRequestDashboard from '@/pages/SurgicalRequests'
import ProceduresPage from '@/pages/Index'
import UsersPage from '@/pages/Users'
import { ProceduresProvider } from '@/contexts/ProceduresContext'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/login" element={<Login />} />

            {/* Consolidate redundant routes to the primary dashboard */}
            <Route path="/" element={<Navigate to="/schedule" replace />} />
            <Route path="/requests" element={<Navigate to="/schedule" replace />} />

            <Route path="/schedule" element={<SurgicalRequestDashboard />} />
            <Route
              path="/procedures"
              element={
                <ProceduresProvider>
                  <ProceduresPage />
                </ProceduresProvider>
              }
            />

            {/* User Management mapped to /team per sidebar navigation */}
            <Route path="/team" element={<UsersPage />} />

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
