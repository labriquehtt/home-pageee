'use client'

import createGlobe from 'cobe'
import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

interface Marker {
  lat: number
  lng: number
  src?: string
  label?: string
}

interface GlobeConfig {
  atmosphereColor?: string
  atmosphereIntensity?: number
  bumpScale?: number
  autoRotateSpeed?: number
}

interface Globe3DProps {
  className?: string
  markers?: Marker[]
  config?: GlobeConfig
  onMarkerClick?: (marker: Marker) => void
  onMarkerHover?: (marker: Marker | null) => void
}

export function Globe3D({ className, config = {} }: Globe3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerInteracting = useRef<number | null>(null)
  const pointerInteractionMovement = useRef(0)
  const phiRef = useRef(0)

  const {
    autoRotateSpeed = 0.3,
    atmosphereColor = '#4da6ff',
  } = config

  useEffect(() => {
    let phi = 0
    let width = 0

    const onResize = () => {
      if (canvasRef.current) {
        width = canvasRef.current.offsetWidth
      }
    }
    window.addEventListener('resize', onResize)
    onResize()

    const globe = createGlobe(canvasRef.current!, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 0,
      theta: 0.3,
      dark: 0,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [0.96, 0.94, 0.97],      // beige très légèrement violet
      markerColor: [0.8, 0.2, 0.9],        // violet
      glowColor: [0.85, 0.82, 0.95],
      markers: [],
      onRender: (state) => {
        if (!pointerInteracting.current) {
          phi += autoRotateSpeed * 0.005
        }
        state.phi = phi + pointerInteractionMovement.current
        phiRef.current = state.phi
        state.width = width * 2
        state.height = width * 2
      },
    })

    setTimeout(() => {
      if (canvasRef.current) {
        canvasRef.current.style.opacity = '1'
      }
    }, 100)

    return () => {
      globe.destroy()
      window.removeEventListener('resize', onResize)
    }
  }, [autoRotateSpeed])

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={(e) => {
        pointerInteracting.current = e.clientX - pointerInteractionMovement.current
        if (canvasRef.current) canvasRef.current.style.cursor = 'grabbing'
      }}
      onPointerUp={() => {
        pointerInteracting.current = null
        if (canvasRef.current) canvasRef.current.style.cursor = 'grab'
      }}
      onPointerOut={() => {
        pointerInteracting.current = null
        if (canvasRef.current) canvasRef.current.style.cursor = 'grab'
      }}
      onMouseMove={(e) => {
        if (pointerInteracting.current !== null) {
          const delta = e.clientX - pointerInteracting.current
          pointerInteractionMovement.current = delta * 0.01
        }
      }}
      onTouchMove={(e) => {
        if (pointerInteracting.current !== null && e.touches[0]) {
          const delta = e.touches[0].clientX - pointerInteracting.current
          pointerInteractionMovement.current = delta * 0.01
        }
      }}
      style={{
        width: '100%',
        height: '100%',
        cursor: 'grab',
        opacity: 0,
        transition: 'opacity 1s ease',
      }}
      className={cn(className)}
    />
  )
}
