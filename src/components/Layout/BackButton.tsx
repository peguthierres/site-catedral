import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

interface BackButtonProps {
  to?: string
  className?: string
  children?: React.ReactNode
}

const BackButton: React.FC<BackButtonProps> = ({ 
  to, 
  className = '',
  children = 'Voltar'
}) => {
  const navigate = useNavigate()

  const handleClick = () => {
    if (to) {
      navigate(to)
    } else {
      navigate(-1)
    }
  }

  return (
    <button
      onClick={handleClick}
      className={`inline-flex items-center space-x-2 text-blue-600 hover:text-blue-800 font-medium transition-colors ${className}`}
    >
      <ArrowLeft className="h-5 w-5" />
      <span>{children}</span>
    </button>
  )
}

export default BackButton