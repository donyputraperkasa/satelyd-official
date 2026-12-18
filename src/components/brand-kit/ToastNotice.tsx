import React, { useEffect, useState } from 'react'
import { AlertCircle, X } from 'lucide-react'

const TOAST_EVENT = 'satelyd:toast'

export function showToast(message: string, duration = 4000) {
  window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: { message, duration } }))
}

export interface ToastNoticeProps {
  message?: string | null
  onClose?: () => void
}

export const ToastNotice: React.FC<ToastNoticeProps> = ({ message, onClose }) => {
  const [internalMessage, setInternalMessage] = useState<string | null>(null)

  useEffect(() => {
    if (message !== undefined) return
    let timer: number | undefined

    const handleToast = (event: Event) => {
      const detail = (event as CustomEvent<{ message: string; duration?: number }>).detail
      if (!detail?.message) return
      if (timer) window.clearTimeout(timer)
      setInternalMessage(detail.message)
      timer = window.setTimeout(() => setInternalMessage(null), detail.duration ?? 4000)
    }

    window.addEventListener(TOAST_EVENT, handleToast)
    return () => {
      window.removeEventListener(TOAST_EVENT, handleToast)
      if (timer) window.clearTimeout(timer)
    }
  }, [message])

  const activeMessage = message !== undefined ? message : internalMessage
  if (!activeMessage) return null

  const handleClose = () => {
    if (onClose) onClose()
    else setInternalMessage(null)
  }

  return (
    <div className="toast-backdrop" onClick={handleClose} role="presentation">
      <div className="toast-notice" role="alert" onClick={(e) => e.stopPropagation()}>
        <div className="toast-icon-wrap">
          <AlertCircle size={22} className="toast-icon" />
        </div>
        <div className="toast-text-wrap">
          <span className="toast-text">{activeMessage}</span>
        </div>
        <button
          type="button"
          className="toast-close-btn"
          onClick={handleClose}
          aria-label="Tutup notifikasi"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  )
}

export default ToastNotice
