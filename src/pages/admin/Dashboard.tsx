import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Users, Calendar, Image as ImageIcon, Megaphone,
  Settings, FileText, Church, BarChart3
} from 'lucide-react'
import { supabase } from '../../lib/supabase'

interface Stats {
  announcements: number
  events: number
  albums: number
  photos: number
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<Stats>({
    announcements: 0,
    events: 0,
    albums: 0,
    photos: 0
  })

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const [announcementsRes, eventsRes, albumsRes, photosRes] = await Promise.all([
        supabase.from('announcements').select('id', { count: 'exact' }),
        supabase.from('events').select('id', { count: 'exact' }),
        supabase.from('photo_albums').select('id', { count: 'exact' }),
        supabase.from('photos').select('id', { count: 'exact' })
      ])

      setStats({
        announcements: announcementsRes.count || 0,
        events: eventsRes.count || 0,
        albums: albumsRes.count || 0,
        photos: photosRes.count || 0
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const StatCard: React.FC<{
    title: string
    value: number
    icon: React.ReactNode
    color: string
  }> = ({ title, value, icon, color }) => (
    <div className={`bg-white rounded-lg shadow p-6 border-l-4 ${color}`}>
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <div className={`p-2 rounded-md ${color.replace('border-', 'bg-').replace('-500', '-100')}`}>
            {icon}
          </div>
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  )

  const QuickAction: React.FC<{
    title: string
    description: string
    to: string
    icon: React.ReactNode
    color: string
  }> = ({ title, description, to, icon, color }) => (
    <Link
      to={to}
      className={`block bg-white rounded-lg shadow hover:shadow-md transition-shadow p-6 border-l-4 ${color} hover:scale-105 transform transition-transform`}
    >
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <div className={`p-3 rounded-md ${color.replace('border-', 'bg-').replace('-500', '-100')}`}>
            {icon}
          </div>
        </div>
        <div className="ml-4">
          <h3 className="text-lg font-medium text-gray-900">{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
      </div>
    </Link>
  )

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Painel Administrativo</h1>
        <p className="mt-2 text-gray-600">
          Gerencie o conteúdo da Catedral de São Miguel Arcanjo
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Avisos Publicados"
          value={stats.announcements}
          icon={<Megaphone className="h-6 w-6 text-blue-600" />}
          color="border-blue-500"
        />
        <StatCard
          title="Eventos Cadastrados"
          value={stats.events}
          icon={<Calendar className="h-6 w-6 text-green-600" />}
          color="border-green-500"
        />
        <StatCard
          title="Álbuns de Fotos"
          value={stats.albums}
          icon={<ImageIcon className="h-6 w-6 text-purple-600" />}
          color="border-purple-500"
        />
        <StatCard
          title="Fotos Cadastradas"
          value={stats.photos}
          icon={<BarChart3 className="h-6 w-6 text-orange-600" />}
          color="border-orange-500"
        />
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-6">Ações Rápidas</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <QuickAction
            title="Configurar Site"
            description="Editar informações gerais da catedral"
            to="/admin/settings"
            icon={<Settings className="h-6 w-6 text-gray-600" />}
            color="border-gray-500"
          />
          <QuickAction
            title="Gerenciar Clero"
            description="Adicionar e editar padres, bispos e vigários"
            to="/admin/clergy"
            icon={<Users className="h-6 w-6 text-indigo-600" />}
            color="border-indigo-500"
          />
          <QuickAction
            title="Publicar Aviso"
            description="Criar novo aviso paroquial"
            to="/admin/announcements"
            icon={<Megaphone className="h-6 w-6 text-blue-600" />}
            color="border-blue-500"
          />
          <QuickAction
            title="Criar Evento"
            description="Adicionar novo evento da catedral"
            to="/admin/events"
            icon={<Calendar className="h-6 w-6 text-green-600" />}
            color="border-green-500"
          />
          <QuickAction
            title="Gerenciar Galeria"
            description="Organizar álbuns e fotos"
            to="/admin/gallery"
            icon={<ImageIcon className="h-6 w-6 text-purple-600" />}
            color="border-purple-500"
          />
          <QuickAction
            title="Configurar Cloudinary"
            description="Configurar integração para uploads"
            to="/admin/cloudinary"
            icon={<Church className="h-6 w-6 text-yellow-600" />}
            color="border-yellow-500"
          />
        </div>
      </div>
    </div>
  )
}

export default Dashboard