'use client'

import Image from 'next/image'
import { useState } from 'react'

export default function BusinessCard() {
  const [flipped, setFlipped] = useState(false)

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="business-card-scene"
        onClick={() => setFlipped(f => !f)}
        role="button"
        aria-label="Retourner la carte"
      >
        <div className={`business-card ${flipped ? 'is-flipped' : ''}`}>
          <div className="card-face card-front">
            <Image
              src="/card-front.png"
              alt="HTT// Digital - carte recto"
              fill
              style={{ objectFit: 'cover', borderRadius: '14px' }}
              priority
            />
          </div>
          <div className="card-face card-back">
            <Image
              src="/card-back.png"
              alt="HTT// Digital - carte verso"
              fill
              style={{ objectFit: 'cover', borderRadius: '14px' }}
            />
          </div>
        </div>
      </div>


      <style>{`
        .business-card-scene {
          width: clamp(200px, 54vw, 320px);
          height: calc(clamp(200px, 54vw, 320px) * 0.63);
          perspective: 900px;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
        }
        .business-card {
          width: 100%;
          height: 100%;
          position: relative;
          transform-style: preserve-3d;
          transition: transform 0.65s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .business-card.is-flipped {
          transform: rotateY(180deg);
        }
        @media (hover: hover) {
          .business-card-scene:hover .business-card:not(.is-flipped) {
            transform: rotateY(180deg);
          }
        }
        .card-face {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          border-radius: 14px;
          overflow: hidden;
          box-shadow:
            0 2px 8px rgba(0,0,0,0.1),
            0 10px 30px rgba(0,0,0,0.15);
        }
        .card-back {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  )
}
