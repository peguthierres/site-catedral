import React, { useState, useEffect } from 'react'
import { Save, TestTube, CheckCircle, XCircle } from 'lucide-react'
import { supabase } from '../../lib/supabase'

interface CloudinaryConfig {
  cloudName: string
  apiKey: string
  apiSecret: string
}

const CloudinarySettings: React.FC = () => {
  const [config, setConfig] = useState<CloudinaryConfig>({
    cloudName: '',
    apiKey: '',
    apiSecret: ''
  })
  const [saving, setSaving] = useState(false)
  const [testing, setTesting] = useState(false)
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    loadConfig()
  }, [])

  const loadConfig = async () => {
    try {
      const { data } = await supabase
        .from('site_settings')
        .select('*')
        .in('key', ['cloudinary_cloud_name', 'cloudinary_api_key', 'cloudinary_api_secret'])

      if (data) {
        const configObj: any = {}
        data.forEach(setting => {
          switch (setting.key) {
            case 'cloudinary_cloud_name':
              configObj.cloudName = setting.value || ''
              break
            case 'cloudinary_api_key':
              configObj.apiKey = setting.value || ''
              break
            case 'cloudinary_api_secret':
              configObj.apiSecret = setting.value || ''
              break
          }
        })
        setConfig(configObj)
      }
    } catch (error) {
      console.error('Error loading Cloudinary config:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage('')

    try {
      const updates = [
        { key: 'cloudinary_cloud_name', value: config.cloudName },
        { key: 'cloudinary_api_key', value: config.apiKey },
        { key: 'cloudinary_api_secret', value: config.apiSecret }
      ]

      for (const update of updates) {
        await supabase
          .from('site_settings')
          .upsert({ ...update, updated_at: new Date().toISOString() }, { onConflict: 'key' })
      }

      setMessage('Configurações do Cloudinary salvas com sucesso!')
    } catch (error) {
      console.error('Error saving Cloudinary config:', error)
      setMessage('Erro ao salvar configurações do Cloudinary.')
    } finally {
      setSaving(false)
    }
  }

  const testConnection = async () => {
    if (!config.cloudName || !config.apiKey || !config.apiSecret) {
      setTestResult({
        success: false,
        message: 'Preencha todas as credenciais antes de testar a conexão'
      })
      return
    }

    setTesting(true)
    setTestResult(null)

    try {
      const { data, error } = await supabase.functions.invoke('cloudinary-test', {
        body: {
          cloudName: config.cloudName,
          apiKey: config.apiKey,
          apiSecret: config.apiSecret
        }
      })

      if (error) throw error
      
      setTestResult({
        success: data.success,
        message: data.success 
          ? 'Conexão com Cloudinary estabelecida com sucesso!'
          : 'Falha na conexão com Cloudinary. Verifique suas credenciais.'
      })
    } catch (error) {
      console.error('Cloudinary test error:', error)
      setTestResult({
        success: false,
        message: 'Erro ao testar conexão com Cloudinary. Verifique suas credenciais.'
      })
    } finally {
      setTesting(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Configuração do Cloudinary</h1>
        <p className="mt-2 text-sm sm:text-base text-gray-600">
          Configure a integração com o Cloudinary para gerenciamento de mídias
        </p>
      </div>

      <div className="bg-white shadow rounded-lg p-4 sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Credenciais do Cloudinary</h2>
          <p className="text-sm text-gray-600">
            Obtenha suas credenciais no{' '}
            <a 
              href="https://cloudinary.com/console" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800"
            >
              console do Cloudinary
            </a>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cloud Name
            </label>
            <input
              type="text"
              value={config.cloudName}
              onChange={(e) => setConfig(prev => ({ ...prev, cloudName: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="seu-cloud-name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              API Key
            </label>
            <input
              type="text"
              value={config.apiKey}
              onChange={(e) => setConfig(prev => ({ ...prev, apiKey: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="123456789012345"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              API Secret
            </label>
            <input
              type="password"
              value={config.apiSecret}
              onChange={(e) => setConfig(prev => ({ ...prev, apiSecret: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="sua-api-secret"
              required
            />
          </div>

          <div className="border-t pt-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 space-y-2 sm:space-y-0">
              <h3 className="text-lg font-medium text-gray-900">Teste de Conexão</h3>
              <button
                type="button"
                onClick={testConnection}
                disabled={testing}
                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-md font-medium flex items-center justify-center space-x-2 transition-colors"
              >
                <TestTube className="h-5 w-5" />
                <span>{testing ? 'Testando...' : 'Testar Conexão'}</span>
              </button>
            </div>

            {testResult && (
              <div className={`p-4 rounded-md flex items-start space-x-2 ${
                testResult.success ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {testResult.success ? (
                  <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                ) : (
                  <XCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                )}
                <span className="text-sm">{testResult.message}</span>
              </div>
            )}
          </div>

          <div className="flex justify-end pt-6 border-t">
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
            <div className={`p-4 rounded-md text-sm ${
              message.includes('sucesso') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {message}
            </div>
          )}
        </form>

        <div className="mt-8 p-4 bg-blue-50 rounded-md">
          <h4 className="font-medium text-blue-900 mb-2">Como obter suas credenciais:</h4>
          <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
            <li>Acesse <a href="https://cloudinary.com" target="_blank" rel="noopener noreferrer" className="underline">cloudinary.com</a> e crie uma conta</li>
            <li>No console, vá para a seção "Dashboard"</li>
            <li>Copie o "Cloud Name", "API Key" e "API Secret"</li>
            <li>Cole as credenciais nos campos acima</li>
            <li>Teste a conexão antes de salvar</li>
          </ol>
        </div>
      </div>
    </div>
  )
}

export default CloudinarySettings