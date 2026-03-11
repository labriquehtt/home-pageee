'use client'

import { useState, useEffect } from 'react'

export default function HeroSection() {
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    const handler = (e: Event) => setDrawerOpen((e as CustomEvent).detail.open)
    window.addEventListener('htt-drawer', handler)
    return () => window.removeEventListener('htt-drawer', handler)
  }, [])

  return (
    <main className="flex-grow flex flex-col items-center justify-center px-6 text-center max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 style={{
          fontFamily: 'var(--font-orbitron)',
          fontSize: 'clamp(1.5rem, 4vw, 2.6rem)',
          fontWeight: 900,
          lineHeight: 1.2,
          color: '#0a0a0a',
          letterSpacing: '0.02em',
        }}>
          Le digital au service<br />de votre métier
        </h1>
      </div>

      <div className="mb-12">
        <p className="text-base md:text-lg text-gray-500 leading-relaxed font-normal max-w-xl mx-auto">
          Site web qui convertit, référencement qui vous rend visible, outils numériques qui vous font gagner du temps.
          On s&apos;occupe de votre digital de A à Z
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-6 w-full justify-center items-center" style={{ opacity: drawerOpen ? 0 : 1, pointerEvents: drawerOpen ? 'none' : 'auto', transition: 'opacity 0.3s ease' }}>
        <a href="#" className="cta-btn"><span>Voir notre portfolio</span></a>
        <a href="#" className="cta-btn"><span>Voir nos services</span></a>
        <a href="#" className="cta-btn"><span>Nous contacter</span></a>
      </div>

      <style>{`
        .cta-btn {
          position: relative;
          display: inline-flex;
          justify-content: center;
          align-items: center;
          border-radius: 5px;
          background: #0a0a0a;
          box-shadow: 0px 6px 24px 0px rgba(0,0,0,0.2);
          overflow: hidden;
          cursor: pointer;
          border: none;
          text-decoration: none;
        }

        .cta-btn::after {
          content: " ";
          width: 0%;
          height: 100%;
          background: #ffffff;
          position: absolute;
          transition: all 0.4s ease-in-out;
          right: 0;
        }

        .cta-btn:hover::after {
          right: auto;
          left: 0;
          width: 100%;
        }

        .cta-btn span {
          text-align: center;
          width: 100%;
          padding: 16px 28px;
          color: #ffffff;
          font-family: 'Courier New', monospace;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          white-space: nowrap;
          z-index: 20;
          transition: color 0.3s ease-in-out;
        }

        .cta-btn:hover span {
          color: #0a0a0a;
          animation: scaleUp 0.3s ease-in-out;
        }

        @keyframes scaleUp {
          0%   { transform: scale(1); }
          50%  { transform: scale(0.95); }
          100% { transform: scale(1); }
        }
      `}</style>
    </main>
  )
}
