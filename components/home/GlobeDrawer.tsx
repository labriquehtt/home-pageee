'use client'

import { useState, useEffect, useRef } from 'react'
import HTTGlobe from './HTTGlobe'
import UiButton from '@/components/ui/UiButton'

export default function GlobeDrawer() {
  const [open, setOpen] = useState(false)
  const [dragY, setDragY] = useState(0)
  const dragYRef = useRef(0)
  const startYRef = useRef(0)
  const startTimeRef = useRef(0)
  const scrollYRef = useRef(0)

  // Bloquer le scroll arrière-plan (iOS + Android)
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('htt-drawer', { detail: { open } }))
    if (open) {
      scrollYRef.current = window.scrollY
      document.body.style.position = 'fixed'
      document.body.style.top = `-${scrollYRef.current}px`
      document.body.style.width = '100%'
    } else {
      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.width = ''
      window.scrollTo(0, scrollYRef.current)
    }
    return () => {
      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.width = ''
    }
  }, [open])


  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      {/* ── Bouton + card ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', opacity: open ? 0 : 1, pointerEvents: open ? 'none' : 'auto', transition: 'opacity 0.3s ease' }}>
          {/* Bouton globe */}
          <UiButton onClick={() => setOpen(true)} ariaLabel="Votre écosystème digital">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <ellipse cx="12" cy="12" rx="4" ry="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
            </svg>
          </UiButton>

          {/* Card néomorphique — mots empilés verticalement */}
          <div style={{
            borderRadius: '24px',
            background: '#ffffff',
            boxShadow: '0 4px 20px rgba(0,0,0,0.10), 0 1px 4px rgba(0,0,0,0.06)',
            padding: '14px 16px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1px',
          }}>
            {['Devenez', 'un', 'as', 'du', 'digital'].map(word => (
              <span key={word} style={{
                fontFamily: "'Courier New', monospace",
                fontSize: '9.5px',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#0a0a0a',
                lineHeight: 1.6,
              }}>
                {word}
              </span>
            ))}
          </div>
        </div>

      {/* ── Backdrop ──────────────────────────────────────────────────────── */}
      <div
        onClick={() => setOpen(false)}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 55,
          background: 'rgba(10, 5, 20, 0.35)',
          backdropFilter: 'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity 0.35s ease',
        }}
      />

      {/* ── Drawer ────────────────────────────────────────────────────────── */}
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 60,
          transform: open ? `translateY(${dragY}px)` : 'translateY(100%)',
          transition: dragY > 0 ? 'none' : 'transform 0.40s cubic-bezier(0.32, 0.72, 0, 1)',
          background: 'rgba(250, 248, 245, 0.82)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderTop: '1px solid rgba(0,0,0,0.07)',
          borderRadius: '24px 24px 0 0',
          boxShadow: '0 -8px 40px rgba(0,0,0,0.12)',
          maxHeight: '92dvh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Poignée — zone de drag */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px 20px 20px',
            position: 'relative',
            touchAction: 'none',
            cursor: 'grab',
            flexShrink: 0,
          }}
          onPointerDown={e => {
            e.currentTarget.setPointerCapture(e.pointerId)
            startYRef.current = e.clientY
            startTimeRef.current = Date.now()
          }}
          onPointerMove={e => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
            const delta = e.clientY - startYRef.current
            if (delta > 0) { dragYRef.current = delta; setDragY(delta) }
          }}
          onPointerUp={e => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
            const velocity = dragYRef.current / (Date.now() - startTimeRef.current)
            if (dragYRef.current > 40 || velocity > 0.3) setOpen(false)
            dragYRef.current = 0; setDragY(0)
          }}
        >
          <div style={{
            width: '36px',
            height: '4px',
            borderRadius: '99px',
            background: 'rgba(0,0,0,0.15)',
          }} />
          <button
            onClick={() => setOpen(false)}
            aria-label="Fermer"
            style={{
              position: 'absolute',
              right: '18px',
              top: '10px',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              border: '1px solid rgba(0,0,0,0.10)',
              background: 'rgba(0,0,0,0.05)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#333',
              fontSize: '16px',
              lineHeight: 1,
              transition: 'background 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(0,0,0,0.10)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(0,0,0,0.05)')}
          >
            ✕
          </button>
        </div>

        {/* Contenu scrollable */}
        <div style={{ overflowY: 'auto', flex: 1 }}>
          {/* Titre */}
          <p style={{
            textAlign: 'center',
            fontFamily: "'Courier New', monospace",
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'rgba(10,5,20,0.45)',
            marginTop: '6px',
            marginBottom: 0,
          }}>
            Votre écosystème digital
          </p>

          {/* Globe */}
          <HTTGlobe />
        </div>
      </div>
    </>
  )
}
