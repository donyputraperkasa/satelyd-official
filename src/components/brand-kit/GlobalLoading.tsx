import React, { useEffect, useState } from 'react'
import catImg from './cat.png'

interface GlobalLoadingProps {
  isLoading?: boolean
  text?: string
  duration?: number
}

export const GlobalLoading: React.FC<GlobalLoadingProps> = ({
  isLoading,
  text = 'bentar yaaa',
  duration = 750,
}) => {
  const [internalLoading, setInternalLoading] = useState(isLoading === undefined)

  useEffect(() => {
    if (isLoading !== undefined) return
    const timer = window.setTimeout(() => setInternalLoading(false), duration)
    return () => clearTimeout(timer)
  }, [isLoading, duration])

  const visible = isLoading !== undefined ? isLoading : internalLoading
  if (!visible) return null

  return (
    <div className="satelyd-loading-backdrop" role="status" aria-live="polite">
      <div className="satelyd-loading-card">
        <img
          src={catImg}
          alt="Loading"
          width={110}
          height={110}
          className="satelyd-loading-cat"
        />
        <p className="satelyd-loading-text">{text}</p>
        <div className="satelyd-loading-bar-track">
          <div className="satelyd-loading-bar-fill" />
        </div>
      </div>
    </div>
  )
}

export default GlobalLoading
