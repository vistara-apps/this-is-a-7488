import React from 'react'
import { Mic, Square } from 'lucide-react'

export const RecordButton = ({ variant = 'inactive', onClick, size = 'default' }) => {
  const sizeClasses = {
    default: 'w-16 h-16',
    large: 'w-24 h-24'
  }

  const iconSize = size === 'large' ? 32 : 24

  if (variant === 'active') {
    return (
      <button
        onClick={onClick}
        className={`${sizeClasses[size]} bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors duration-150 shadow-lg animate-pulse-record`}
      >
        <Square size={iconSize} className="text-white" fill="currentColor" />
      </button>
    )
  }

  return (
    <button
      onClick={onClick}
      className={`${sizeClasses[size]} bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors duration-150 shadow-lg`}
    >
      <Mic size={iconSize} className="text-white" />
    </button>
  )
}