'use client'

import { useEffect, useRef } from 'react'
import { GameEngine } from '@/lib/game/engine'

interface GameCanvasProps {
  className?: string
  /** true = plein écran (mobile background), false = taille du conteneur (MacBook) */
  fullscreen?: boolean
  /** false = inputs bloqués (couvercle pas encore ouvert) */
  enabled?: boolean
}

export default function GameCanvas({ className, fullscreen = true, enabled = true }: GameCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const canvasRef  = useRef<HTMLCanvasElement>(null)
  const engineRef  = useRef<GameEngine | null>(null)

  useEffect(() => {
    const canvas  = canvasRef.current
    const wrapper = wrapperRef.current
    if (!canvas || !wrapper) return

    if (fullscreen) {
      // Mode plein écran — suit window
      const resize = () => {
        canvas.width  = window.innerWidth
        canvas.height = window.innerHeight
        engineRef.current?.resize()
      }
      resize()
      window.addEventListener('resize', resize)
      engineRef.current = new GameEngine(canvas)
      engineRef.current.start()
      return () => {
        engineRef.current?.stop()
        window.removeEventListener('resize', resize)
      }
    } else {
      // Mode contained — suit le conteneur (MacBook screen)
      const ro = new ResizeObserver(() => {
        canvas.width  = wrapper.clientWidth
        canvas.height = wrapper.clientHeight
        engineRef.current?.resize()
      })
      ro.observe(wrapper)
      canvas.width  = wrapper.clientWidth
      canvas.height = wrapper.clientHeight
      engineRef.current = new GameEngine(canvas)
      engineRef.current.start()
      return () => {
        engineRef.current?.stop()
        ro.disconnect()
      }
    }
  }, [fullscreen])

  // Activer / désactiver les inputs selon l'état du couvercle
  useEffect(() => {
    engineRef.current?.setEnabled(enabled)
  }, [enabled])

  return (
    <div ref={wrapperRef} className={`${className ?? ''} overflow-hidden`}>
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
        style={{ touchAction: 'none' }}
      />
    </div>
  )
}
