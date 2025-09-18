import React, { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Calendar, MapPin, Phone, Mail, Clock } from 'lucide-react'
import { supabase } from '../lib/supabase'

interface SliderImage {
  id: string
  title?: string
  image_url: string
  link_url?: string
}

interface SiteContent {
  about_cathedral: string
  our_history: string
  contact_info: string
}

interface Clergy {
  id: string
  name: string
  role: string
  bio?: string
  image_url?: string
}

interface Announcement {
  id: string
  title: string
  content: string
  image_url?: string
  created_at: string
}

interface Event {
  id: string
  title: string
  description: string
  event_date: string
  image_url?: string
}

interface PhotoAlbum {
  id: string
  title: string
  cover_image?: string
}

const Home: React.FC = () => {
  const [sliderImages, setSliderImages] = useState<SliderImage[]>([])
  const [currentSlide, setCurrentSlide] = useState(0)
  const [siteContent, setSiteContent] = useState<SiteContent>({
    about_cathedral: '',
    our_history: '',
    contact_info: ''
  })
  const [clergy, setClergy] = useState<Clergy[]>([])
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [events, setEvents] = useState<Event[]>([])
  const [photoAlbums, setPhotoAlbums] = useState<PhotoAlbum[]>([])

  useEffect(() => {
    loadSliderImages()
    loadSiteContent()
    loadClergy()
    loadAnnouncements()
    loadEvents()
    loadPhotoAlbums()
  }, [])

  useEffect(() => {
    if (sliderImages.length > 1) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % sliderImages.length)
      }, 5000)
      return () => clearInterval(timer)
    }
  }, [sliderImages.length])

  const loadSliderImages = async () => {
    try {
      const { data } = await supabase
        .from('slider_images')
        .select('*')
        .eq('active', true)
        .order('order_index')
      
      if (data) setSliderImages(data)
    } catch (error) {
      console.error('Error loading slider images:', error)
    }
  }

  const loadSiteContent = async () => {
    try {
      const { data } = await supabase
        .from('site_settings')
        .select('*')
        .in('key', ['about_cathedral', 'our_history', 'contact_info'])

      if (data) {
        const content: any = {}
        data.forEach(setting => {
          content[setting.key] = setting.value || ''
        })
        setSiteContent(content)
      }
    } catch (error) {
      console.error('Error loading site content:', error)
    }
  }

  const loadClergy = async () => {
    try {
      const { data } = await supabase
        .from('clergy')
        .select('*')
        .order('order_index')
        .limit(3)
      
      if (data) setClergy(data)
    } catch (error) {
      console.error('Error loading clergy:', error)
    }
  }

  const loadAnnouncements = async () => {
    try {
      const { data } = await supabase
        .from('announcements')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false })
        .limit(3)
      
      if (data) setAnnouncements(data)
    } catch (error) {
      console.error('Error loading announcements:', error)
    }
  }

  const loadEvents = async () => {
    try {
      const { data } = await supabase
        .from('events')
        .select('*')
        .eq('published', true)
        .gte('event_date', new Date().toISOString())
        .order('event_date')
        .limit(3)
      
      if (data) setEvents(data)
    } catch (error) {
      console.error('Error loading events:', error)
    }
  }

  const loadPhotoAlbums = async () => {
    try {
      const { data } = await supabase
        .from('photo_albums')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false })
        .limit(6)
      
      if (data) setPhotoAlbums(data)
    } catch (error) {
      console.error('Error loading photo albums:', error)
    }
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
  }

  const formatEventDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="min-h-screen">
      {/* Hero Slider */}
      {sliderImages.length > 0 && (
        <section className="relative h-64 sm:h-96 lg:h-[500px] overflow-hidden">
          <div className="relative w-full h-full">
            {sliderImages.map((image, index) => (
              <div
                key={image.id}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  index === currentSlide ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={image.image_url}
                  alt={image.title || 'Slide'}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                {image.title && (
                  <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8">
                    <h2 className="text-white text-xl sm:text-3xl lg:text-4xl font-bold drop-shadow-lg">
                      {image.title}
                    </h2>
                  </div>
                )}
              </div>
            ))}
          </div>

          {sliderImages.length > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors backdrop-blur-sm"
              >
                <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors backdrop-blur-sm"
              >
                <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>

              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {sliderImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-colors ${
                      index === currentSlide ? 'bg-white' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {/* About Cathedral */}
      {siteContent.about_cathedral && (
        <section className="py-12 sm:py-16 bg-gradient-to-br from-blue-50 to-indigo-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Sobre Nossa Catedral
              </h2>
              <div 
                className="text-base sm:text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed"
                dangerouslySetInnerHTML={{ __html: siteContent.about_cathedral }}
              />
            </div>
          </div>
        </section>
      )}

      {/* Our History */}
      {siteContent.our_history && (
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Nossa História
              </h2>
              <div 
                className="text-base sm:text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed"
                dangerouslySetInnerHTML={{ __html: siteContent.our_history }}
              />
            </div>
          </div>
        </section>
      )}

      {/* Clergy */}
      {clergy.length > 0 && (
        <section className="py-12 sm:py-16 bg-gradient-to-br from-indigo-50 to-blue-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Nosso Pároco
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {clergy.map((member) => (
                <div key={member.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  {member.image_url && (
                    <img
                      src={member.image_url}
                      alt={member.name}
                      className="w-full h-48 sm:h-64 object-cover"
                    />
                  )}
                  <div className="p-4 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                    <p className="text-sm sm:text-base text-blue-600 font-medium mb-3">{member.role}</p>
                    {member.bio && (
                      <div 
                        className="text-sm sm:text-base text-gray-600 leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: member.bio }}
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Photo Gallery */}
      {photoAlbums.length > 0 && (
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Galeria de Fotos
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
              {photoAlbums.map((album) => (
                <div key={album.id} className="group cursor-pointer">
                  <div className="aspect-square overflow-hidden rounded-lg bg-gray-200">
                    {album.cover_image ? (
                      <img
                        src={album.cover_image}
                        alt={album.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <span className="text-xs sm:text-sm text-center p-2">{album.title}</span>
                      </div>
                    )}
                  </div>
                  <p className="mt-2 text-xs sm:text-sm font-medium text-gray-900 text-center truncate">
                    {album.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Announcements */}
      {announcements.length > 0 && (
        <section className="py-12 sm:py-16 bg-gradient-to-br from-blue-50 to-indigo-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Avisos Paroquiais
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {announcements.map((announcement) => (
                <div key={announcement.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  {announcement.image_url && (
                    <img
                      src={announcement.image_url}
                      alt={announcement.title}
                      className="w-full h-40 sm:h-48 object-cover"
                    />
                  )}
                  <div className="p-4 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{announcement.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-500 mb-3">
                      {formatDate(announcement.created_at)}
                    </p>
                    <div 
                      className="text-sm sm:text-base text-gray-600 leading-relaxed line-clamp-3"
                      dangerouslySetInnerHTML={{ __html: announcement.content }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Events */}
      {events.length > 0 && (
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Próximos Eventos
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {events.map((event) => (
                <div key={event.id} className="bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  {event.image_url && (
                    <img
                      src={event.image_url}
                      alt={event.title}
                      className="w-full h-40 sm:h-48 object-cover"
                    />
                  )}
                  <div className="p-4 sm:p-6">
                    <div className="flex items-center text-blue-600 mb-2">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span className="text-xs sm:text-sm font-medium">
                        {formatEventDate(event.event_date)}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                    <div 
                      className="text-sm sm:text-base text-gray-600 leading-relaxed line-clamp-3"
                      dangerouslySetInnerHTML={{ __html: event.description }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact */}
      <section className="py-12 sm:py-16 bg-gradient-to-br from-indigo-900 via-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
              Entre em Contato
            </h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Informações de Contato</h3>
              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-blue-300 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm sm:text-base">Endereço</p>
                    <p className="text-blue-100 text-sm sm:text-base">Rua da Cathedral, 123<br />Centro - Cidade, Estado</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <Phone className="h-5 w-5 sm:h-6 sm:w-6 text-blue-300 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm sm:text-base">Telefone</p>
                    <p className="text-blue-100 text-sm sm:text-base">(11) 1234-5678</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <Mail className="h-5 w-5 sm:h-6 sm:w-6 text-blue-300 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm sm:text-base">E-mail</p>
                    <p className="text-blue-100 text-sm sm:text-base">contato@catedralsaomiguel.com.br</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-blue-300 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm sm:text-base">Horários de Missa</p>
                    <div className="text-blue-100 text-sm sm:text-base">
                      <p>Segunda a Sexta: 7h e 18h</p>
                      <p>Sábado: 19h</p>
                      <p>Domingo: 7h, 9h, 11h e 19h</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {siteContent.contact_info && (
              <div>
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Informações Adicionais</h3>
                <div 
                  className="text-blue-100 text-sm sm:text-base leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: siteContent.contact_info }}
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home