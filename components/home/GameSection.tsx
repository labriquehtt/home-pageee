'use client'

import { useState, useEffect } from 'react'
import { MacbookScroll } from '@/components/ui/macbook-scroll'
import GameCanvas from './GameCanvas'

export default function GameSection() {
  const [progress, setProgress] = useState(0)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const lidOpen          = progress >= 0.15
  const showInstructions = progress >= 0.45

  useEffect(() => {
    const handler = (e: Event) => setDrawerOpen((e as CustomEvent).detail.open)
    window.addEventListener('htt-drawer', handler)
    return () => window.removeEventListener('htt-drawer', handler)
  }, [])

  return (
    <div style={{ background: 'transparent', position: 'relative' }}>
      <MacbookScroll onScrollProgress={setProgress}>
        <GameCanvas fullscreen={false} className="w-full h-full" enabled={lidOpen} />
      </MacbookScroll>

      {/* Message "scroller" — disparaît quand couvercle ouvert */}
      <div style={{
        position: 'sticky',
        bottom: '40px',
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 20,
        opacity: (lidOpen || drawerOpen) ? 0 : 1,
        transform: (lidOpen || drawerOpen) ? 'translateY(8px)' : 'translateY(0)',
        transition: 'opacity 0.5s ease, transform 0.5s ease',
        marginTop: '-60px',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(255,255,255,0.55)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(0,0,0,0.07)',
          borderRadius: '99px',
          padding: '8px 18px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        }}>
          <svg
            width="13" height="13" viewBox="0 0 24 24" fill="none"
            stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            style={{ animation: 'scrollHint 1.4s ease-in-out infinite' }}
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <polyline points="19 12 12 19 5 12" />
          </svg>
          <span style={{
            fontFamily: "'Courier New', monospace",
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.10em',
            textTransform: 'uppercase',
            color: '#0a0a0a',
            whiteSpace: 'nowrap',
          }}>
            Scroller pour déplier l'écran
          </span>
        </div>
      </div>

      {/* Instructions jeu — apparaissent avant que l'écran soit complètement déplié */}
      <div style={{
        position: 'sticky',
        bottom: '32px',
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 21,
        opacity: showInstructions ? 1 : 0,
        transform: showInstructions ? 'translateY(0)' : 'translateY(12px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
        marginTop: '-60px',
      }}>
        <div style={{
          display: 'flex',
          gap: '8px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          maxWidth: '520px',
        }}>
          {[
            { icon: '◈', label: 'Portails quiz — Bonus points' },
            { icon: '⬡', label: 'Pouvoirs — Bouclier & Jetpack' },
          ].map(({ icon, label }) => (
            <div key={label} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              background: 'rgba(255,255,255,0.50)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              border: '1px solid rgba(0,0,0,0.06)',
              borderRadius: '99px',
              padding: '6px 14px',
              boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
            }}>
              <span style={{
                fontFamily: "'Courier New', monospace",
                fontSize: '11px',
                fontWeight: 800,
                color: '#0a0a0a',
                minWidth: '14px',
                textAlign: 'center',
              }}>
                {icon}
              </span>
              <span style={{
                fontFamily: "'Courier New', monospace",
                fontSize: '10px',
                fontWeight: 500,
                letterSpacing: '0.06em',
                color: 'rgba(10,10,10,0.65)',
                whiteSpace: 'nowrap',
              }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scrollHint {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(3px); }
        }
      `}</style>
    </div>
  )
}
