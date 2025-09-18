import React, { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, Save, X } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import RichTextEditor from '../../components/RichTextEditor'
import ImageUpload from '../../components/ImageUpload'

interface Clergy {
  id: string
  name: string
  role: string
  bio?: string
  image_url?: string
  order_index: number
}

const ClergyManagement: React.FC = () => {
  const [clergy, setClergy] = useState<Clergy[]>([])
  const [editingClergy, setEditingClergy] = useState<Clergy | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    role: 'Padre',
    bio: '',
    image_url: '',
    order_index: 0
  })

  const roles = [
    'Padre',
    'Vigário',
    'Bispo',
    'Arcebispo',
    'Cardeal',
    'Diácono',
    'Monsenhor'
  ]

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

  const startCreating = () => {
    setIsCreating(true)
    setFormData({
      name: '',
      role: 'Padre',
      bio: '',
      image_url: '',
      order_index: clergy.length
    })
  }

  const startEditing = (member: Clergy) => {
    setEditingClergy(member)
    setFormData({
      name: member.name,
      role: member.role,
      bio: member.bio || '',
      image_url: member.image_url || '',
      order_index: member.order_index
    })
  }

  const cancelEditing = () => {
    setEditingClergy(null)
    setIsCreating(false)
    setFormData({
      name: '',
      role: 'Padre',
      bio: '',
      image_url: '',
      order_index: 0
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      if (isCreating) {
        const { error } = await supabase
          .from('clergy')
          .insert([formData])

        if (error) throw error
      } else if (editingClergy) {
        const { error } = await supabase
          .from('clergy')
          .update(formData)
          .eq('id', editingClergy.id)

        if (error) throw error
      }

      await loadClergy()
      cancelEditing()
    } catch (error) {
      console.error('Error saving clergy:', error)
      alert('Erro ao salvar membro do clero')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este membro do clero?')) {
      return
    }

    try {
      const { error } = await supabase
        .from('clergy')
        .delete()
        .eq('id', id)

      if (error) throw error

      await loadClergy()
    } catch (error) {
      console.error('Error deleting clergy:', error)
      alert('Erro ao excluir membro do clero')
    }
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
          <h1 className="text-3xl font-bold text-gray-900">Gerenciar Clero</h1>
          <p className="mt-2 text-gray-600">
            Adicione e gerencie os membros do clero da catedral
          </p>
        </div>
        <button
          onClick={startCreating}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Adicionar Membro</span>
        </button>
      </div>

      {/* Form */}
      {(isCreating || editingClergy) && (
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              {isCreating ? 'Adicionar Novo Membro' : 'Editar Membro'}
            </h2>
            <button
              onClick={cancelEditing}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome Completo
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Função
                </label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {roles.map(role => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ordem de Exibição
                </label>
                <input
                  type="number"
                  value={formData.order_index}
                  onChange={(e) => setFormData(prev => ({ ...prev, order_index: parseInt(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="0"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Foto
              </label>
              <ImageUpload
                onImageSelect={(url) => setFormData(prev => ({ ...prev, image_url: url }))}
                currentImage={formData.image_url}
                onImageRemove={() => setFormData(prev => ({ ...prev, image_url: '' }))}
                folder="clergy"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Biografia
              </label>
              <RichTextEditor
                value={formData.bio}
                onChange={(value) => setFormData(prev => ({ ...prev, bio: value }))}
                placeholder="Escreva uma biografia para o membro do clero..."
              />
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
          <h3 className="text-lg font-medium text-gray-900">Membros do Clero</h3>
        </div>

        {clergy.length > 0 ? (
          <div className="divide-y divide-gray-200">
            {clergy.map((member) => (
              <div key={member.id} className="p-6 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {member.image_url && (
                    <img
                      src={member.image_url}
                      alt={member.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                  )}
                  <div>
                    <h4 className="text-lg font-medium text-gray-900">{member.name}</h4>
                    <p className="text-blue-600 font-medium">{member.role}</p>
                    <p className="text-sm text-gray-500">Ordem: {member.order_index}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => startEditing(member)}
                    className="text-blue-600 hover:text-blue-800 p-2"
                  >
                    <Edit className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(member.id)}
                    className="text-red-600 hover:text-red-800 p-2"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-6 text-center text-gray-500">
            Nenhum membro do clero cadastrado ainda.
          </div>
        )}
      </div>
    </div>
  )
}

export default ClergyManagement