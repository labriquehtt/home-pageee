'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Lid, Trackpad, Keypad, SpeakerGrid } from '@/components/ui/macbook-scroll'
import GameCanvas from './GameCanvas'

export default function MobileGameSection() {
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  // Exactement les mêmes transforms qu'Aceternity
  const scaleX   = useTransform(scrollYProgress, [0, 0.3], [1.2, 1])
  const scaleY   = useTransform(scrollYProgress, [0, 0.3], [0.6, 1])
  const translate = useTransform(scrollYProgress, [0, 1], [0, 1500])
  const rotate    = useTransform(scrollYProgress, [0.1, 0.12, 0.3], [-28, -28, 0])

  return (
    <div ref={ref} style={{ minHeight: '200vh' }}>

      {/* Sticky container — bureau + MacBook ensemble */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          perspective: '800px',
        }}
      >
        {/* Image du bureau encadrée — centrée dans le sticky */}
        <div
          style={{
            position: 'absolute',
            width: '92vw',
            aspectRatio: '16/10',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: `
              0 4px 12px rgba(0,0,0,0.10),
              0 16px 40px rgba(0,0,0,0.18),
              0 40px 80px rgba(0,0,0,0.15)
            `,
            transform: 'perspective(1200px) rotateX(2deg)',
          }}
        >
          <img
            src="/desk.png"
            alt="Bureau"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 35%', display: 'block' }}
          />
        </div>

        {/* MacBook — centré sur le bureau, scale mobile */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            transform: 'scale(0.3)',
            transformOrigin: 'center center',
          }}
        >
          {/* Lid animé */}
          <Lid
            scaleX={scaleX}
            scaleY={scaleY}
            rotate={rotate}
            translate={translate}
          >
            <GameCanvas fullscreen={false} className="w-full h-full" />
          </Lid>

          {/* Base clavier */}
          <div className="relative -z-10 h-[22rem] w-[32rem] overflow-hidden rounded-2xl bg-gray-200 dark:bg-[#272729]"
            style={{ boxShadow: '0 40px 80px rgba(0,0,0,0.55)' }}>
            <div className="relative h-10 w-full">
              <div className="absolute inset-x-0 mx-auto h-4 w-[80%] bg-[#050505]" />
            </div>
            <div className="relative flex">
              <div className="mx-auto h-full w-[10%] overflow-hidden"><SpeakerGrid /></div>
              <div className="mx-auto h-full w-[80%]"><Keypad /></div>
              <div className="mx-auto h-full w-[10%] overflow-hidden"><SpeakerGrid /></div>
            </div>
            <Trackpad />
            <div className="absolute inset-x-0 bottom-0 mx-auto h-2 w-20 rounded-tl-3xl rounded-tr-3xl bg-gradient-to-t from-[#272729] to-[#050505]" />
          </div>
        </div>
      </div>
    </div>
  )
}
