import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowLeft, LogOut, Church, Home } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

const AdminHeader: React.FC = () => {
  const { signOut } = useAuth()
  const location = useLocation()

  const handleSignOut = async () => {
    if (confirm('Tem certeza que deseja sair?')) {
      await signOut()
    }
  }

  const getPageTitle = () => {
    const path = location.pathname
    if (path === '/admin') return 'Dashboard'
    if (path === '/admin/settings') return 'Configurações'
    if (path === '/admin/cloudinary') return 'Cloudinary'
    if (path === '/admin/clergy') return 'Clero'
    if (path === '/admin/announcements') return 'Avisos'
    if (path === '/admin/events') return 'Eventos'
    if (path === '/admin/gallery') return 'Galeria'
    return 'Administração'
  }

  return (
    <header className="bg-gradient-to-r from-[#003e74] to-[#005aa3] shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-4">
            {location.pathname !== '/admin' && (
              <Link
                to="/admin"
                className="text-white hover:text-blue-200 flex items-center space-x-2 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
                <span className="hidden sm:inline">Voltar</span>
              </Link>
            )}
            
            <div className="flex items-center space-x-3">
              <Church className="h-8 w-8 text-yellow-300" />
              <div>
                <h1 className="text-xl font-bold text-white">{getPageTitle()}</h1>
                <p className="text-xs text-blue-100">Catedral São Miguel Arcanjo</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              to="/"
              className="text-white hover:text-blue-200 flex items-center space-x-2 transition-colors"
              title="Ver site"
            >
              <Home className="h-5 w-5" />
              <span className="hidden sm:inline">Ver Site</span>
            </Link>
            
            <button
              onClick={handleSignOut}
              className="text-white hover:text-blue-200 flex items-center space-x-2 transition-colors"
              title="Sair"
            >
              <LogOut className="h-5 w-5" />
              <span className="hidden sm:inline">Sair</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default AdminHeader