import React, { useState, useEffect } from 'react'
import { Calendar } from 'lucide-react'
import { supabase } from '../lib/supabase'
import BackButton from '../components/Layout/BackButton'

interface Announcement {
  id: string
  title: string
  content: string
  image_url?: string
  created_at: string
}

const Announcements: React.FC = () => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAnnouncements()
  }, [])

  const loadAnnouncements = async () => {
    try {
      const { data } = await supabase
        .from('announcements')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false })

      if (data) {
        setAnnouncements(data)
      }
    } catch (error) {
      console.error('Error loading announcements:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando avisos...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6">
          <BackButton to="/" />
        </div>
        
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Avisos Paroquiais
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Fique por dentro das novidades e comunicados da nossa comunidade
          </p>
        </div>

        {announcements.length > 0 ? (
          <div className="space-y-8">
            {announcements.map((announcement) => (
              <article key={announcement.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                {announcement.image_url && (
                  <div className="aspect-w-16 aspect-h-9">
                    <img
                      src={announcement.image_url}
                      alt={announcement.title}
                      className="w-full h-64 object-cover"
                    />
                  </div>
                )}
                <div className="p-6 sm:p-8">
                  <div className="flex items-center text-blue-600 mb-4">
                    <Calendar className="h-5 w-5 mr-2" />
                    <time className="text-sm font-medium">
                      {formatDate(announcement.created_at)}
                    </time>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {announcement.title}
                  </h2>
                  <div 
                    className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: announcement.content }}
                  />
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              Nenhum aviso foi publicado ainda.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Announcements