import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Header from './components/Layout/Header'
import Footer from './components/Layout/Footer'
import AdminHeader from './components/Layout/AdminHeader'
import Home from './pages/Home'
import History from './pages/History'
import About from './pages/About'
import Clergy from './pages/Clergy'
import Gallery from './pages/Gallery'
import Announcements from './pages/Announcements'
import Events from './pages/Events'
import Login from './pages/admin/Login'
import Dashboard from './pages/admin/Dashboard'
import Settings from './pages/admin/Settings'
import CloudinarySettings from './pages/admin/CloudinarySettings'
import ClergyManagement from './pages/admin/ClergyManagement'
import AnnouncementManagement from './pages/admin/AnnouncementManagement'

function App() {
  const isAdminRoute = window.location.pathname.startsWith('/admin')
  const isLoginRoute = window.location.pathname === '/admin/login'

  if (isAdminRoute) {
    return (
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-gray-100">
            {!isLoginRoute && <AdminHeader />}
            <main className={isLoginRoute ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'}>
              <Routes>
                <Route path="/admin/login" element={<Login />} />
                <Route path="/admin" element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                } />
                <Route path="/admin/settings" element={
                  <ProtectedRoute>
                    <Settings />
                  </ProtectedRoute>
                } />
                <Route path="/admin/cloudinary" element={
                  <ProtectedRoute>
                    <CloudinarySettings />
                  </ProtectedRoute>
                } />
                <Route path="/admin/clergy" element={
                  <ProtectedRoute>
                    <ClergyManagement />
                  </ProtectedRoute>
                } />
                <Route path="/admin/announcements" element={
                  <ProtectedRoute>
                    <AnnouncementManagement />
                  </ProtectedRoute>
                } />
              </Routes>
            </main>
          </div>
        </Router>
      </AuthProvider>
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