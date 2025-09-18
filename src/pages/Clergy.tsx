import React, { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import BackButton from '../components/Layout/BackButton'

interface Clergy {
  id: string
  name: string
  role: string
  bio?: string
  image_url?: string
  order_index: number
}

const Clergy: React.FC = () => {
  const [clergy, setClergy] = useState<Clergy[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadClergy()
  }, [])

  const loadClergy = async () => {
    try {
      const { data } = await supabase
        .from('clergy')
        .select('*')
        .order('order_index')

      if (data) {
        setClergy(data)
      }
    } catch (error) {
      console.error('Error loading clergy:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6">
          <BackButton to="/" />
        </div>
        
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Nosso Pároco
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Conheça os membros do clero que servem nossa comunidade com dedicação e amor
          </p>
        </div>

        {clergy.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clergy.map((member) => (
              <div key={member.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                {member.image_url && (
                  <div className="aspect-w-3 aspect-h-4">
                    <img
                      src={member.image_url}
                      alt={member.name}
                      className="w-full h-64 object-cover"
                    />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-4">{member.role}</p>
                  {member.bio && (
                    <div 
                      className="text-gray-600 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: member.bio }}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              Nenhum membro do clero foi cadastrado ainda.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Clergy