import React from 'react'
import { Church, MapPin, Phone, Mail, Clock } from 'lucide-react'

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-[#001a3d] to-[#003e74] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Church className="h-8 w-8 text-yellow-300" />
              <div>
                <div className="font-bold text-lg">Catedral São Miguel</div>
                <div className="text-sm text-blue-100">Arcanjo</div>
              </div>
            </div>
            <p className="text-blue-100 text-sm">
              Uma comunidade de fé, esperança e amor, servindo nossa cidade com dedicação e propósito.
            </p>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Contato</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-yellow-300 mt-0.5" />
                <div className="text-sm text-blue-100">
                  <div>Rua da Cathedral, 123</div>
                  <div>Centro - Cidade, Estado</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-yellow-300" />
                <span className="text-sm text-blue-100">(11) 1234-5678</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-yellow-300" />
                <span className="text-sm text-blue-100">contato@catedralsaomiguel.com.br</span>
              </div>
            </div>
          </div>

          {/* Mass Schedule */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Horários de Missa</h3>
            <div className="flex items-start space-x-3">
              <Clock className="h-5 w-5 text-yellow-300 mt-0.5" />
              <div className="text-sm text-blue-100 space-y-1">
                <div><strong>Segunda a Sexta:</strong> 7h e 18h</div>
                <div><strong>Sábado:</strong> 7h e 19h</div>
                <div><strong>Domingo:</strong> 7h, 9h, 11h e 19h</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-600 mt-8 pt-8 text-center">
          <p className="text-sm text-blue-200">
            © {new Date().getFullYear()} Catedral de São Miguel Arcanjo. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer