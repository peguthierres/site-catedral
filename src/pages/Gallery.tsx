import React, { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { supabase } from '../lib/supabase'
import BackButton from '../components/Layout/BackButton'

interface PhotoAlbum {
  id: string
  title: string
  description?: string
  cover_image?: string
  created_at: string
}

interface Photo {
  id: string
  title?: string
  description?: string
  image_url: string
  order_index: number
}

const Gallery: React.FC = () => {
  const [albums, setAlbums] = useState<PhotoAlbum[]>([])
  const [selectedAlbum, setSelectedAlbum] = useState<PhotoAlbum | null>(null)
  const [photos, setPhotos] = useState<Photo[]>([])
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [photosLoading, setPhotosLoading] = useState(false)

  useEffect(() => {
    loadAlbums()
  }, [])

  const loadAlbums = async () => {
    try {
      const { data } = await supabase
        .from('photo_albums')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false })

      if (data) {
        setAlbums(data)
      }
    } catch (error) {
      console.error('Error loading albums:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadPhotos = async (albumId: string) => {
    setPhotosLoading(true)
    try {
      const { data } = await supabase
        .from('photos')
        .select('*')
        .eq('album_id', albumId)
        .order('order_index')

      if (data) {
        setPhotos(data)
      }
    } catch (error) {
      console.error('Error loading photos:', error)
    } finally {
      setPhotosLoading(false)
    }
  }

  const openAlbum = (album: PhotoAlbum) => {
    setSelectedAlbum(album)
    loadPhotos(album.id)
  }

  const closeAlbum = () => {
    setSelectedAlbum(null)
    setPhotos([])
    setSelectedPhoto(null)
  }

  const openLightbox = (index: number) => {
    setSelectedPhoto(index)
  }

  const closeLightbox = () => {
    setSelectedPhoto(null)
  }

  const nextPhoto = () => {
    if (selectedPhoto !== null && selectedPhoto < photos.length - 1) {
      setSelectedPhoto(selectedPhoto + 1)
    }
  }

  const prevPhoto = () => {
    if (selectedPhoto !== null && selectedPhoto > 0) {
      setSelectedPhoto(selectedPhoto - 1)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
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
          <p className="text-gray-600">Carregando galeria...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!selectedAlbum && (
          <div className="mb-6">
            <BackButton to="/" />
          </div>
        )}
        
        {!selectedAlbum ? (
          <>
            <div className="text-center mb-12">
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Galeria de Fotos
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore os momentos especiais da nossa comunidade
              </p>
            </div>

            {albums.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {albums.map((album) => (
                  <div
                    key={album.id}
                    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
                    onClick={() => openAlbum(album)}
                  >
                    <div className="aspect-w-16 aspect-h-12 bg-gray-200">
                      {album.cover_image ? (
                        <img
                          src={album.cover_image}
                          alt={album.title}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                          <span className="text-gray-500 text-sm">Sem imagem</span>
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{album.title}</h3>
                      {album.description && (
                        <p className="text-gray-600 mb-3 line-clamp-2">{album.description}</p>
                      )}
                      <p className="text-sm text-gray-500">
                        {formatDate(album.created_at)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  Nenhum álbum de fotos foi publicado ainda.
                </p>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="mb-8">
              <button
                onClick={closeAlbum}
                className="text-blue-600 hover:text-blue-800 font-medium mb-4 flex items-center"
              >
                <ChevronLeft className="h-5 w-5 mr-1" />
                Voltar aos álbuns
              </button>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{selectedAlbum.title}</h1>
              {selectedAlbum.description && (
                <p className="text-gray-600 text-lg">{selectedAlbum.description}</p>
              )}
            </div>

            {photosLoading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Carregando fotos...</p>
              </div>
            ) : photos.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {photos.map((photo, index) => (
                  <div
                    key={photo.id}
                    className="aspect-square bg-gray-200 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={() => openLightbox(index)}
                  >
                    <img
                      src={photo.image_url}
                      alt={photo.title || `Foto ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  Este álbum não possui fotos ainda.
                </p>
              </div>
            )}
          </>
        )}

        {/* Lightbox */}
        {selectedPhoto !== null && (
          <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
            >
              <X className="h-8 w-8" />
            </button>

            <button
              onClick={prevPhoto}
              disabled={selectedPhoto === 0}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-8 w-8" />
            </button>

            <button
              onClick={nextPhoto}
              disabled={selectedPhoto === photos.length - 1}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-8 w-8" />
            </button>

            <div className="max-w-4xl max-h-full">
              <img
                src={photos[selectedPhoto].image_url}
                alt={photos[selectedPhoto].title || `Foto ${selectedPhoto + 1}`}
                className="max-w-full max-h-full object-contain"
              />
              {photos[selectedPhoto].title && (
                <div className="text-center mt-4">
                  <h3 className="text-white text-lg font-medium">
                    {photos[selectedPhoto].title}
                  </h3>
                  {photos[selectedPhoto].description && (
                    <p className="text-gray-300 mt-2">
                      {photos[selectedPhoto].description}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Gallery