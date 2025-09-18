import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Layout/Header'
import Footer from './components/Layout/Footer'
import Home from './pages/Home'
import History from './pages/History'
import About from './pages/About'
import Clergy from './pages/Clergy'
import Gallery from './pages/Gallery'
import Announcements from './pages/Announcements'
import Events from './pages/Events'
import Dashboard from './pages/admin/Dashboard'
import Settings from './pages/admin/Settings'
import CloudinarySettings from './pages/admin/CloudinarySettings'
import ClergyManagement from './pages/admin/ClergyManagement'
import AnnouncementManagement from './pages/admin/AnnouncementManagement'

function App() {
  const isAdminRoute = window.location.pathname.startsWith('/admin')

  if (isAdminRoute) {
    return (
      <Router>
        <div className="min-h-screen bg-gray-100">
          <div className="bg-gradient-to-r from-[#003e74] to-[#005aa3] shadow">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <h1 className="text-2xl font-bold text-white">Painel Administrativo - Catedral São Miguel Arcanjo</h1>
            </div>
          </div>
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Routes>
              <Route path="/admin" element={<Dashboard />} />
              <Route path="/admin/settings" element={<Settings />} />
              <Route path="/admin/cloudinary" element={<CloudinarySettings />} />
              <Route path="/admin/clergy" element={<ClergyManagement />} />
              <Route path="/admin/announcements" element={<AnnouncementManagement />} />
            </Routes>
          </main>
        </div>
      </Router>
    )
  }

  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/historia" element={<History />} />
            <Route path="/conheca-mais" element={<About />} />
            <Route path="/paroco" element={<Clergy />} />
            <Route path="/galeria" element={<Gallery />} />
            <Route path="/avisos" element={<Announcements />} />
            <Route path="/eventos" element={<Events />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App