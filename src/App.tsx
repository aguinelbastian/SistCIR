import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from '@/hooks/use-auth'
import Layout from '@/components/Layout'
import NotFound from '@/pages/NotFound'
import Login from '@/pages/Login'
import { SurgicalRequestsTable } from '@/components/SurgicalRequests/SurgicalRequestsTable'
import SurgicalRequestDashboard from '@/pages/SurgicalRequests'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/login" element={<Login />} />

            <Route
              path="/"
              element={
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight">Solicitações Cirúrgicas</h2>
                    <p className="text-muted-foreground">
                      Acompanhe e atualize os status dos pedidos de cirurgia.
                    </p>
                  </div>
                  <SurgicalRequestsTable />
                </div>
              }
            />
            <Route
              path="/requests"
              element={
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight">Solicitações Cirúrgicas</h2>
                    <p className="text-muted-foreground">
                      Acompanhe e atualize os status dos pedidos de cirurgia.
                    </p>
                  </div>
                  <SurgicalRequestsTable />
                </div>
              }
            />

            <Route path="/schedule" element={<SurgicalRequestDashboard />} />

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
