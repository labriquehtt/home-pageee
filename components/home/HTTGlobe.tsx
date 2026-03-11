'use client'

import createGlobe from 'cobe'
import { useCallback, useEffect, useRef, useState } from 'react'

const AUTO_ROTATE = 0.003

interface Service {
  id: string
  label: string
  lat: number
  lng: number
  desc: string
}

const SERVICES: Service[] = [
  {
    id: 'seo',
    label: 'SEO',
    lat: 45, lng: 20,
    desc: 'Positionnez votre site en 1ère page Google — audit technique, mots-clés stratégiques et optimisation on-page pour un trafic durable.',
  },
  {
    id: 'google-ads',
    label: 'Google Ads',
    lat: 18, lng: -55,
    desc: 'Campagnes Search & Display ciblées au millimètre — budget maîtrisé, annonces A/B testées et ROI mesurable dès J+30.',
  },
  {
    id: 'website',
    label: 'Site Vitrine',
    lat: -12, lng: 55,
    desc: 'Site rapide, responsive et pensé conversion — design sur-mesure, Core Web Vitals optimisés et hébergement haute performance.',
  },
  {
    id: 'google-biz',
    label: 'Google Business',
    lat: 38, lng: -115,
    desc: 'Fiche Google Maps complète et optimisée — photos, avis, posts et Q&A gérés pour dominer les résultats locaux.',
  },
  {
    id: 'analytics',
    label: 'Analytics',
    lat: -32, lng: -25,
    desc: 'Google Analytics 4 + Search Console configurés — tableaux de bord clairs pour piloter vos décisions avec des données réelles.',
  },
  {
    id: 'ecommerce',
    label: 'E-commerce',
    lat: 12, lng: 105,
    desc: 'Boutique Shopify ou sur-mesure — tunnel d\'achat optimisé, paiement sécurisé et intégrations logistiques clé en main.',
  },
  {
    id: 'content',
    label: 'Contenu Web',
    lat: -48, lng: 85,
    desc: 'Rédaction SEO, landing pages et fiches produits — chaque mot travaille pour votre référencement et votre taux de conversion.',
  },
]

const CONNECTIONS: [string, string][] = [
  ['seo', 'website'],
  ['seo', 'google-ads'],
  ['seo', 'content'],
  ['seo', 'analytics'],
  ['google-ads', 'analytics'],
  ['google-ads', 'ecommerce'],
  ['google-biz', 'seo'],
  ['google-biz', 'google-ads'],
  ['website', 'ecommerce'],
  ['content', 'website'],
]

function project(lat: number, lng: number, phi: number, theta: number, radius: number, cx: number, cy: number) {
  const latR = (lat * Math.PI) / 180
  const lngR = (lng * Math.PI) / 180
  const x0 = Math.cos(latR) * Math.sin(lngR)
  const y0 = Math.sin(latR)
  const z0 = Math.cos(latR) * Math.cos(lngR)
  // Rotation Y (phi)
  const x1 = x0 * Math.cos(phi) + z0 * Math.sin(phi)
  const z1 = -x0 * Math.sin(phi) + z0 * Math.cos(phi)
  // Tilt X (theta dynamique)
  const y2 = y0 * Math.cos(theta) - z1 * Math.sin(theta)
  const z2 = y0 * Math.sin(theta) + z1 * Math.cos(theta)
  return { x: cx + x1 * radius, y: cy - y2 * radius, z: z2, visible: z2 > 0.05 }
}

export default function HTTGlobe() {
  const globeRef   = useRef<HTMLCanvasElement>(null)
  const overlayRef = useRef<HTMLCanvasElement>(null)

  // Rotation state
  const phiRef   = useRef(0)
  const thetaRef = useRef(0.3)

  // Drag state — track pointer X & Y
  const dragging       = useRef(false)
  const lastPointer    = useRef({ x: 0, y: 0 })
  const velocity       = useRef({ x: 0, y: 0 })   // inertie

  const selectedRef    = useRef<string | null>(null)
  const hoveredRef     = useRef<string | null>(null)
  const sizeRef        = useRef(400)
  const pausedRef      = useRef(false)   // globe pausé quand un nœud est sélectionné
  const clickLockedRef = useRef(false)   // popup verrouillé par un clic

  const [selected, setSelected]       = useState<Service | null>(null)
  const [selectedPos, setSelectedPos] = useState({ x: 0, y: 0 })

  const getProj = useCallback((phi: number, theta: number) => {
    const s = sizeRef.current
    const r = s * 0.43
    const cx = s / 2, cy = s / 2
    return SERVICES.map(sv => ({ ...sv, ...project(sv.lat, sv.lng, phi, theta, r, cx, cy) }))
  }, [])

  const drawOverlay = useCallback((phi: number, theta: number) => {
    const canvas = overlayRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const dpr = window.devicePixelRatio || 1
    const s = sizeRef.current
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.save()
    ctx.scale(dpr, dpr)

    const pts = getProj(phi, theta)

    // Veines noires
    for (const [a, b] of CONNECTIONS) {
      const pa = pts.find(p => p.id === a)
      const pb = pts.find(p => p.id === b)
      if (!pa || !pb || !pa.visible || !pb.visible) continue
      const alpha = Math.min(pa.z, pb.z) * 0.65
      const mx = (pa.x + pb.x) / 2
      const my = (pa.y + pb.y) / 2 - s * 0.04
      ctx.beginPath()
      ctx.moveTo(pa.x, pa.y)
      ctx.quadraticCurveTo(mx, my, pb.x, pb.y)
      ctx.strokeStyle = `rgba(10, 5, 20, ${alpha})`
      ctx.lineWidth = 2.2
      ctx.stroke()
    }

    // Nœuds + labels
    for (const p of pts) {
      if (!p.visible) continue
      const isSel = p.id === selectedRef.current
      const isHov = p.id === hoveredRef.current
      const alpha = 0.35 + p.z * 0.65
      const r = isSel ? 11 : isHov ? 10 : 7

      // Halo sur le nœud sélectionné
      if (isSel) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, r + 6, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(90, 20, 180, 0.15)`
        ctx.fill()
      }

      ctx.beginPath()
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
      ctx.fillStyle = isSel ? `rgba(90, 20, 180, ${alpha})` : `rgba(10, 5, 20, ${alpha})`
      ctx.fill()

      if (p.z > 0.15) {
        ctx.font = `${isSel ? 'bold' : '600'} 12px "Courier New", monospace`
        ctx.fillStyle = `rgba(10, 5, 20, ${Math.min(1, alpha * 1.1)})`
        const onLeft = p.x < s / 2
        ctx.textAlign = onLeft ? 'right' : 'left'
        ctx.fillText(p.label, p.x + (onLeft ? -(r + 7) : r + 7), p.y + 5)
      }
    }
    ctx.restore()
  }, [getProj])

  useEffect(() => {
    const gc = globeRef.current
    const oc = overlayRef.current
    if (!gc || !oc) return

    const onResize = () => {
      const size = gc.offsetWidth || 400
      sizeRef.current = size
      const dpr = window.devicePixelRatio || 1
      oc.width  = size * dpr
      oc.height = size * dpr
      oc.style.width  = `${size}px`
      oc.style.height = `${size}px`
    }
    window.addEventListener('resize', onResize)
    onResize()

    const globe = createGlobe(gc, {
      devicePixelRatio: 2,
      width:  sizeRef.current * 2,
      height: sizeRef.current * 2,
      phi:   phiRef.current,
      theta: thetaRef.current,
      dark: 0,
      diffuse: 1.1,
      mapSamples: 1,
      mapBrightness: 0,
      baseColor:   [0.97, 0.95, 0.99],
      markerColor: [0.1, 0.05, 0.15],
      glowColor:   [0.98, 0.97, 0.96],
      markers: [],
      onRender: (state) => {
        // Inertie : amortir la vélocité (stoppé si nœud sélectionné)
        if (!dragging.current && !pausedRef.current) {
          velocity.current.x *= 0.95
          velocity.current.y *= 0.95
          phiRef.current   += AUTO_ROTATE + velocity.current.x
          thetaRef.current += velocity.current.y
        }
        // Clamp theta pour éviter le flip complet
        thetaRef.current = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, thetaRef.current))

        state.phi   = phiRef.current
        state.theta = thetaRef.current
        state.width  = sizeRef.current * 2
        state.height = sizeRef.current * 2
        drawOverlay(state.phi, state.theta)
      },
    })

    setTimeout(() => { if (gc) gc.style.opacity = '1' }, 100)
    return () => { globe.destroy(); window.removeEventListener('resize', onResize) }
  }, [drawOverlay])

  // ── Helpers pointer universels (souris + touch) ──────────────────────────

  const onDragStart = useCallback((x: number, y: number) => {
    dragging.current = true
    lastPointer.current = { x, y }
    velocity.current = { x: 0, y: 0 }
    // Fermer le popup et reprendre la rotation au début d'un drag
    selectedRef.current = null
    clickLockedRef.current = false
    pausedRef.current = false
    setSelected(null)
  }, [])

  const onDragMove = useCallback((x: number, y: number) => {
    if (!dragging.current) return
    const dx = x - lastPointer.current.x
    const dy = y - lastPointer.current.y
    const s = sizeRef.current
    const dPhi   = (dx / s) * Math.PI * 1.8
    const dTheta = (dy / s) * Math.PI * 1.8
    phiRef.current   += dPhi
    thetaRef.current += dTheta
    velocity.current = { x: dPhi, y: dTheta }
    lastPointer.current = { x, y }
  }, [])

  const onDragEnd = useCallback(() => {
    dragging.current = false
  }, [])

  // Détection de clic/tap sur un nœud — rayon généreux pour mobile
  const hitTest = useCallback((x: number, y: number) => {
    const pts = getProj(phiRef.current, thetaRef.current)
    for (const p of pts) {
      if (!p.visible) continue
      if (Math.hypot(p.x - x, p.y - y) < 32) return p
    }
    return null
  }, [getProj])

  const getCanvasPos = (canvas: HTMLCanvasElement, clientX: number, clientY: number) => {
    const rect = canvas.getBoundingClientRect()
    return { x: clientX - rect.left, y: clientY - rect.top }
  }

  // ── Mouse events ──────────────────────────────────────────────────────────

  const handleMouseDown = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const { x, y } = getCanvasPos(e.currentTarget, e.clientX, e.clientY)
    onDragStart(x, y)
    e.currentTarget.style.cursor = 'grabbing'
  }, [onDragStart])

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const { x, y } = getCanvasPos(e.currentTarget, e.clientX, e.clientY)
    onDragMove(x, y)
    const hit = hitTest(x, y)
    hoveredRef.current = hit?.id ?? null
    e.currentTarget.style.cursor = hit ? 'pointer' : dragging.current ? 'grabbing' : 'grab'
    // Afficher le popup au survol (sauf si drag ou clic verrouillé)
    if (!dragging.current && !clickLockedRef.current) {
      if (hit) {
        selectedRef.current = hit.id
        pausedRef.current = true
        setSelected(SERVICES.find(s => s.id === hit.id) ?? null)
        setSelectedPos({ x: hit.x, y: hit.y })
      } else {
        selectedRef.current = null
        pausedRef.current = false
        setSelected(null)
      }
    }
  }, [onDragMove, hitTest])

  const handleMouseUp = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    onDragEnd()
    e.currentTarget.style.cursor = 'grab'
  }, [onDragEnd])

  const handleClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    if (Math.abs(velocity.current.x) > 0.005 || Math.abs(velocity.current.y) > 0.005) return
    const { x, y } = getCanvasPos(e.currentTarget, e.clientX, e.clientY)
    const hit = hitTest(x, y)
    if (hit) {
      if (clickLockedRef.current && selectedRef.current === hit.id) {
        // Déverrouiller — le hover reprend le contrôle
        clickLockedRef.current = false
        pausedRef.current = false
      } else {
        // Verrouiller le popup sur ce nœud
        clickLockedRef.current = true
        selectedRef.current = hit.id
        pausedRef.current = true
        velocity.current = { x: 0, y: 0 }
        setSelected(SERVICES.find(s => s.id === hit.id) ?? null)
        setSelectedPos({ x: hit.x, y: hit.y })
      }
    } else {
      clickLockedRef.current = false
      selectedRef.current = null
      pausedRef.current = false
      setSelected(null)
    }
  }, [hitTest])

  // ── Touch events ──────────────────────────────────────────────────────────

  const handleTouchStart = useCallback((e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length === 1) {
      const t = e.touches[0]
      const { x, y } = getCanvasPos(e.currentTarget, t.clientX, t.clientY)
      onDragStart(x, y)
    }
  }, [onDragStart])

  const handleTouchMove = useCallback((e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault()
    if (e.touches.length === 1) {
      const t = e.touches[0]
      const { x, y } = getCanvasPos(e.currentTarget, t.clientX, t.clientY)
      onDragMove(x, y)
    }
  }, [onDragMove])

  const handleTouchEnd = useCallback((e: React.TouchEvent<HTMLCanvasElement>) => {
    onDragEnd()
    // Tap → clic sur nœud
    if (e.changedTouches.length === 1) {
      const t = e.changedTouches[0]
      const { x, y } = getCanvasPos(e.currentTarget, t.clientX, t.clientY)
      const hit = hitTest(x, y)
      if (hit) {
        if (selectedRef.current === hit.id) {
          selectedRef.current = null
          pausedRef.current = false
          setSelected(null)
        } else {
          selectedRef.current = hit.id
          pausedRef.current = true
          velocity.current = { x: 0, y: 0 }
          setSelected(SERVICES.find(s => s.id === hit.id) ?? null)
          setSelectedPos({ x: hit.x, y: hit.y })
        }
      } else {
        selectedRef.current = null
        pausedRef.current = false
        setSelected(null)
      }
    }
  }, [onDragEnd, hitTest])

  return (
    <div className="relative w-full flex justify-center items-center py-20">
      <div
        className="relative select-none"
        style={{ width: 'clamp(280px, 80vw, 440px)', aspectRatio: '1' }}
      >
        {/* Globe WebGL — clippé en cercle pour supprimer le halo de bord */}
        <div style={{
          position: 'absolute',
          top: '7%', left: '7%',
          width: '86%', height: '86%',
          borderRadius: '50%',
          overflow: 'hidden',
          pointerEvents: 'none',
        }}>
          <canvas
            ref={globeRef}
            style={{
              position: 'absolute',
              top: '-8.1%', left: '-8.1%',
              width: '116%', height: '116%',
              opacity: 0, transition: 'opacity 1s ease',
            }}
          />
        </div>

        {/* Ombre douce derrière la sphère */}
        <div
          style={{
            position: 'absolute',
            top: '7%', left: '7%',
            width: '86%', height: '86%',
            borderRadius: '50%',
            boxShadow: '0 20px 60px rgba(0,0,0,0.18), 0 6px 20px rgba(0,0,0,0.10)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        {/* Overlay : veines + nœuds + interactions */}
        <canvas
          ref={overlayRef}
          style={{ position: 'absolute', inset: 0, cursor: 'grab', touchAction: 'none' }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={() => {
            onDragEnd()
            hoveredRef.current = null
            if (!clickLockedRef.current) {
              selectedRef.current = null
              pausedRef.current = false
              setSelected(null)
            }
          }}
          onClick={handleClick}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        />

        {/* Popup glassmorphisme */}
        {selected && (
          <div
            style={{
              position: 'absolute',
              top: Math.max(8, selectedPos.y - 60),
              ...(selectedPos.x < sizeRef.current / 2
                ? { left: Math.min(selectedPos.x + 20, sizeRef.current - 200) }
                : { right: Math.min(sizeRef.current - selectedPos.x + 20, sizeRef.current - 200) }),
              zIndex: 20,
              width: 185,
              animation: 'fadeInPopup 0.2s ease',
            }}
          >
            <div style={{
              background: 'rgba(255, 255, 255, 0.30)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.5)',
              borderRadius: '16px',
              padding: '14px 16px',
              boxShadow: '0 4px 24px rgba(0,0,0,0.06), 0 1px 0 rgba(255,255,255,0.6) inset',
            }}>
              <p style={{
                fontFamily: "'Courier New', monospace",
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#0a0514',
                marginBottom: '6px',
              }}>
                {selected.label}
              </p>
              <p style={{
                fontSize: '11.5px',
                color: '#3a3550',
                lineHeight: 1.55,
              }}>
                {selected.desc}
              </p>
            </div>
          </div>
        )}

        <style>{`
          @keyframes fadeInPopup {
            from { opacity: 0; transform: translateY(4px) scale(0.97); }
            to   { opacity: 1; transform: translateY(0) scale(1); }
          }
        `}</style>
      </div>
    </div>
  )
}
