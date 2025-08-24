"use client"

import { useState, useEffect } from "react"

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)
  const [isFading, setIsFading] = useState(false)

  useEffect(() => {
    // End loading when window fully loaded OR after minimal delay (1s) whichever first
    let done = false
    const finish = () => {
      if (done) return
      done = true
      setIsFading(true)
      setTimeout(() => setIsLoading(false), 550) // match fade duration
    }
    const timeout = setTimeout(finish, 1600)
    if (typeof window !== 'undefined') {
      window.addEventListener('load', finish)
    }
    return () => {
      clearTimeout(timeout)
      if (typeof window !== 'undefined') window.removeEventListener('load', finish)
    }
  }, [])

  if (!isLoading) return null

  return (
    <div className={`loading-screen ${isFading ? 'fade-out' : ''}`}>
      <div className="loader-wrapper">
        <div className="rings" aria-hidden="true">
          <span className="loader-ring ring-outer" />
          <span className="loader-ring ring-mid" />
          <span className="loader-ring ring-inner" />
        </div>
        <div className="brand-mark select-none">
          <span className="brand-text">Homeefy</span>
          <span className="brand-sub">Our work. Your signature.</span>
        </div>
      </div>
    </div>
  )
}
