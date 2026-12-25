import { Navigate, Route, Routes } from 'react-router-dom'
import { SiteLayout } from './components/layout/SiteLayout'
import { Dashboard } from './pages/Dashboard'
import { Home } from './pages/Home'
import { Registration } from './pages/Registration'

function App() {
  return <Routes><Route element={<SiteLayout />}><Route path="/" element={<Home />} /><Route path="/daftar" element={<Registration />} /><Route path="/dashboard" element={<Dashboard />} /><Route path="*" element={<Navigate to="/" replace />} /></Route></Routes>
}

export default App
