import React, { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import BackButton from '../components/Layout/BackButton'

const History: React.FC = () => {
  const [historyContent, setHistoryContent] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadHistoryContent()
  }, [])

  const loadHistoryContent = async () => {
    try {
      const { data } = await supabase
        .from('site_settings')
        .select('value')
        .eq('key', 'history_content')
        .single()

      if (data) {
        setHistoryContent(data.value || '')
      }
    } catch (error) {
      console.error('Error loading history content:', error)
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6">
          <BackButton to="/" />
        </div>
        
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-[#003e74] to-[#005aa3] px-6 sm:px-8 py-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-white text-center">
              Nossa História
            </h1>
          </div>
          
          <div className="px-6 sm:px-8 py-8">
            {historyContent ? (
              <div 
                className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: historyContent }}
              />
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  O conteúdo da história ainda não foi configurado.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default History