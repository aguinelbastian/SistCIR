import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from '@/hooks/use-auth'
import Layout from '@/components/Layout'
import NotFound from '@/pages/NotFound'
import Login from '@/pages/Login'
import SurgicalRequestDashboard from '@/pages/SurgicalRequests'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/login" element={<Login />} />

            <Route path="/" element={<SurgicalRequestDashboard />} />
            <Route path="/requests" element={<SurgicalRequestDashboard />} />
            <Route path="/schedule" element={<SurgicalRequestDashboard />} />

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
