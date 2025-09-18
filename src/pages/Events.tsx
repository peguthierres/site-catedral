import React, { useState, useEffect } from 'react'
import { Calendar, Clock, MapPin } from 'lucide-react'
import { supabase } from '../lib/supabase'
import BackButton from '../components/Layout/BackButton'

interface Event {
  id: string
  title: string
  description: string
  event_date: string
  image_url?: string
}

const Events: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadEvents()
  }, [])

  const loadEvents = async () => {
    try {
      const { data } = await supabase
        .from('events')
        .select('*')
        .eq('published', true)
        .gte('event_date', new Date().toISOString())
        .order('event_date')

      if (data) {
        setEvents(data)
      }
    } catch (error) {
      console.error('Error loading events:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatEventDate = (dateString: string) => {
    const date = new Date(dateString)
    return {
      date: date.toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      }),
      time: date.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
      })
    }
  }

  const isEventSoon = (dateString: string) => {
    const eventDate = new Date(dateString)
    const now = new Date()
    const diffInDays = Math.ceil((eventDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    return diffInDays <= 7
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando eventos...</p>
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
            Eventos
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Participe dos eventos e celebrações da nossa comunidade
          </p>
        </div>

        {events.length > 0 ? (
          <div className="space-y-8">
            {events.map((event) => {
              const eventDateTime = formatEventDate(event.event_date)
              const isSoon = isEventSoon(event.event_date)
              
              return (
                <article key={event.id} className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow ${isSoon ? 'ring-2 ring-yellow-400' : ''}`}>
                  {isSoon && (
                    <div className="bg-yellow-400 text-yellow-900 px-4 py-2 text-center font-medium text-sm">
                      🔔 Evento em breve!
                    </div>
                  )}
                  
                  <div className="flex flex-col lg:flex-row">
                    {event.image_url && (
                      <div className="lg:w-1/3">
                        <img
                          src={event.image_url}
                          alt={event.title}
                          className="w-full h-64 lg:h-full object-cover"
                        />
                      </div>
                    )}
                    
                    <div className={`p-6 sm:p-8 ${event.image_url ? 'lg:w-2/3' : 'w-full'}`}>
                      <div className="flex flex-wrap gap-4 mb-4">
                        <div className="flex items-center text-blue-600">
                          <Calendar className="h-5 w-5 mr-2" />
                          <span className="text-sm font-medium">
                            {eventDateTime.date}
                          </span>
                        </div>
                        <div className="flex items-center text-green-600">
                          <Clock className="h-5 w-5 mr-2" />
                          <span className="text-sm font-medium">
                            {eventDateTime.time}
                          </span>
                        </div>
                      </div>
                      
                      <h2 className="text-2xl font-bold text-gray-900 mb-4">
                        {event.title}
                      </h2>
                      
                      <div 
                        className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: event.description }}
                      />
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              Nenhum evento está programado no momento.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Events