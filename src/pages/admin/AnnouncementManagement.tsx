import React, { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, Save, X, Eye, EyeOff } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import RichTextEditor from '../../components/RichTextEditor'
import ImageUpload from '../../components/ImageUpload'

interface Announcement {
  id: string
  title: string
  content: string
  image_url?: string
  published: boolean
  created_at: string
}

const AnnouncementManagement: React.FC = () => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    image_url: '',
    published: true
  })

  useEffect(() => {
    loadAnnouncements()
  }, [])

  const loadAnnouncements = async () => {
    try {
      const { data } = await supabase
        .from('announcements')
        .select('*')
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

  const startCreating = () => {
    setIsCreating(true)
    setFormData({
      title: '',
      content: '',
      image_url: '',
      published: true
    })
  }

  const startEditing = (announcement: Announcement) => {
    setEditingAnnouncement(announcement)
    setFormData({
      title: announcement.title,
      content: announcement.content,
      image_url: announcement.image_url || '',
      published: announcement.published
    })
  }

  const cancelEditing = () => {
    setEditingAnnouncement(null)
    setIsCreating(false)
    setFormData({
      title: '',
      content: '',
      image_url: '',
      published: true
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      if (isCreating) {
        const { error } = await supabase
          .from('announcements')
          .insert([formData])

        if (error) throw error
      } else if (editingAnnouncement) {
        const { error } = await supabase
          .from('announcements')
          .update(formData)
          .eq('id', editingAnnouncement.id)

        if (error) throw error
      }

      await loadAnnouncements()
      cancelEditing()
    } catch (error) {
      console.error('Error saving announcement:', error)
      alert('Erro ao salvar aviso')
    } finally {
      setSaving(false)
    }
  }

  const togglePublished = async (id: string, published: boolean) => {
    try {
      const { error } = await supabase
        .from('announcements')
        .update({ published: !published })
        .eq('id', id)

      if (error) throw error

      await loadAnnouncements()
    } catch (error) {
      console.error('Error toggling published status:', error)
      alert('Erro ao alterar status de publicação')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este aviso?')) {
      return
    }

    try {
      const { error } = await supabase
        .from('announcements')
        .delete()
        .eq('id', id)

      if (error) throw error

      await loadAnnouncements()
    } catch (error) {
      console.error('Error deleting announcement:', error)
      alert('Erro ao excluir aviso')
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gerenciar Avisos</h1>
          <p className="mt-2 text-gray-600">
            Crie e gerencie os avisos paroquiais
          </p>
        </div>
        <button
          onClick={startCreating}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Novo Aviso</span>
        </button>
      </div>

      {/* Form */}
      {(isCreating || editingAnnouncement) && (
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              {isCreating ? 'Criar Novo Aviso' : 'Editar Aviso'}
            </h2>
            <button
              onClick={cancelEditing}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Título do Aviso
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Imagem (Opcional)
              </label>
              <ImageUpload
                onImageSelect={(url) => setFormData(prev => ({ ...prev, image_url: url }))}
                currentImage={formData.image_url}
                onImageRemove={() => setFormData(prev => ({ ...prev, image_url: '' }))}
                folder="announcements"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Conteúdo do Aviso
              </label>
              <RichTextEditor
                value={formData.content}
                onChange={(value) => setFormData(prev => ({ ...prev, content: value }))}
                placeholder="Escreva o conteúdo do aviso..."
                height="400px"
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="published"
                checked={formData.published}
                onChange={(e) => setFormData(prev => ({ ...prev, published: e.target.checked }))}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="published" className="ml-2 block text-sm text-gray-900">
                Publicar aviso imediatamente
              </label>
            </div>

            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={cancelEditing}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={saving}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-md font-medium flex items-center space-x-2"
              >
                <Save className="h-5 w-5" />
                <span>{saving ? 'Salvando...' : 'Salvar'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* List */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Avisos Cadastrados</h3>
        </div>

        {announcements.length > 0 ? (
          <div className="divide-y divide-gray-200">
            {announcements.map((announcement) => (
              <div key={announcement.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="text-lg font-medium text-gray-900">{announcement.title}</h4>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        announcement.published 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {announcement.published ? 'Publicado' : 'Rascunho'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mb-2">
                      Criado em {formatDate(announcement.created_at)}
                    </p>
                    <div 
                      className="text-gray-600 line-clamp-2"
                      dangerouslySetInnerHTML={{ __html: announcement.content }}
                    />
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      onClick={() => togglePublished(announcement.id, announcement.published)}
                      className={`p-2 ${
                        announcement.published 
                          ? 'text-green-600 hover:text-green-800' 
                          : 'text-gray-400 hover:text-gray-600'
                      }`}
                      title={announcement.published ? 'Despublicar' : 'Publicar'}
                    >
                      {announcement.published ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
                    </button>
                    <button
                      onClick={() => startEditing(announcement)}
                      className="text-blue-600 hover:text-blue-800 p-2"
                    >
                      <Edit className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(announcement.id)}
                      className="text-red-600 hover:text-red-800 p-2"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-6 text-center text-gray-500">
            Nenhum aviso cadastrado ainda.
          </div>
        )}
      </div>
    </div>
  )
}

export default AnnouncementManagement