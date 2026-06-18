import { ReactNode, useEffect } from 'react'

interface ModalProps {
  isOpen:   boolean
  onClose:  () => void
  title:    string
  children: ReactNode
}

function Modal({ isOpen, onClose, title, children }: ModalProps) {
  // Fermer avec Échap
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.5)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-md p-6"
        style={{ border: '1px solid #e0d9c8', maxHeight: '90vh', overflowY: 'auto' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-serif text-lg" style={{ color: '#1a3a2a' }}>{title}</h3>
          <button
            onClick={onClose}
            className="text-2xl cursor-pointer leading-none"
            style={{ background: 'none', border: 'none', color: '#9ca3af', lineHeight: 1 }}
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export default Modal
