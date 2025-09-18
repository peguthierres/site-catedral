import React, { useState, useEffect } from 'react'
import { Save, Upload } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import RichTextEditor from '../../components/RichTextEditor'
import ImageUpload from '../../components/ImageUpload'

interface SiteSettings {
  cathedral_name: string
  cathedral_subtitle: string
  about_cathedral: string
  history_content: string
  contact_address: string
  contact_phone: string
  contact_email: string
  mass_schedule: string
}

const Settings: React.FC = () => {
  const [settings, setSettings] = useState<SiteSettings>({
    cathedral_name: '',
    cathedral_subtitle: '',
    about_cathedral: '',
    history_content: '',
    contact_address: '',
    contact_phone: '',
    contact_email: '',
    mass_schedule: ''
  })
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const { data } = await supabase
        .from('site_settings')
        .select('*')

      if (data) {
        const settingsObj: any = {}
        data.forEach(setting => {
          settingsObj[setting.key] = setting.value || ''
        })
        setSettings(settingsObj)
      }
    } catch (error) {
      console.error('Error fetching settings:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage('')

    try {
      const updates = Object.entries(settings).map(([key, value]) => ({
        key,
        value,
        updated_at: new Date().toISOString()
      }))

      for (const update of updates) {
        await supabase
          .from('site_settings')
          .upsert(update, { onConflict: 'key' })
      }

      setMessage('Configurações salvas com sucesso!')
    } catch (error) {
      console.error('Error saving settings:', error)
      setMessage('Erro ao salvar configurações.')
    } finally {
      setSaving(false)
    }
  }

  const updateSetting = (key: keyof SiteSettings, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Configurações do Site</h1>
        <p className="mt-2 text-gray-600">
          Configure as informações gerais que aparecerão no site da catedral
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Informações Básicas</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome da Catedral
              </label>
              <input
                type="text"
                value={settings.cathedral_name}
                onChange={(e) => updateSetting('cathedral_name', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ex: Catedral de São Miguel Arcanjo"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subtítulo
              </label>
              <input
                type="text"
                value={settings.cathedral_subtitle}
                onChange={(e) => updateSetting('cathedral_subtitle', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ex: Uma comunidade de fé, esperança e amor"
              />
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Conteúdo das Páginas</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sobre Nossa Catedral
              </label>
              <RichTextEditor
                value={settings.about_cathedral}
                onChange={(value) => updateSetting('about_cathedral', value)}
                placeholder="Descreva a catedral e sua missão..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nossa História
              </label>
              <RichTextEditor
                value={settings.history_content}
                onChange={(value) => updateSetting('history_content', value)}
                placeholder="Conte a história da catedral..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Horários de Missa
              </label>
              <RichTextEditor
                value={settings.mass_schedule}
                onChange={(value) => updateSetting('mass_schedule', value)}
                placeholder="Defina os horários de missa..."
                height="200px"
              />
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Informações de Contato</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Endereço
              </label>
              <textarea
                value={settings.contact_address}
                onChange={(e) => updateSetting('contact_address', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Endereço completo da catedral"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Telefone
              </label>
              <input
                type="text"
                value={settings.contact_phone}
                onChange={(e) => updateSetting('contact_phone', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="(11) 1234-5678"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={settings.contact_email}
                onChange={(e) => updateSetting('contact_email', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="contato@catedral.com.br"
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-md font-medium flex items-center space-x-2 transition-colors"
          >
            <Save className="h-5 w-5" />
            <span>{saving ? 'Salvando...' : 'Salvar Configurações'}</span>
          </button>
        </div>

        {message && (
          <div className={`p-4 rounded-md ${
            message.includes('sucesso') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {message}
          </div>
        )}
      </form>
    </div>
  )
}

export default Settings