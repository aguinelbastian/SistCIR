import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import Index from './pages/Index'
import SurgicalRequestsPage from './pages/SurgicalRequests'
import NotFound from './pages/NotFound'
import Layout from './components/Layout'
import { ProceduresProvider } from './contexts/ProceduresContext'
import { AuthProvider } from './hooks/use-auth'
import { AuthWrapper } from './components/AuthWrapper'

const App = () => (
  <BrowserRouter future={{ v7_startTransition: false, v7_relativeSplatPath: false }}>
    <AuthProvider>
      <AuthWrapper>
        <ProceduresProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner position="top-right" />
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<SurgicalRequestsPage />} />
                <Route path="procedures" element={<Index />} />
                <Route path="requests" element={<SurgicalRequestsPage />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </TooltipProvider>
        </ProceduresProvider>
      </AuthWrapper>
    </AuthProvider>
  </BrowserRouter>
)

export default App
