'use client'

import {
  IconBrightnessDown, IconBrightnessUp, IconCaretRightFilled,
  IconCaretUpFilled, IconChevronUp, IconMicrophone, IconMoon,
  IconPlayerSkipForward, IconPlayerTrackNext, IconPlayerTrackPrev,
  IconTable, IconVolume, IconVolume2, IconVolume3, IconSearch,
  IconWorld, IconCommand, IconCaretLeftFilled, IconCaretDownFilled,
} from '@tabler/icons-react'
import { cn } from '@/lib/utils'
import GameCanvas from './GameCanvas'

export default function MacbookStatic() {
  return (
    <div className="flex flex-col items-center" style={{ transform: 'scale(0.62)', transformOrigin: 'top center' }}>

      {/* ── LID ── */}
      <div className="relative w-[32rem] h-[21rem]">
        {/* Back shell */}
        <div className="absolute inset-0 rounded-2xl bg-[#1a1a1a]" style={{
          boxShadow: '0 -2px 0 1px #333 inset, 0 0 0 1px #555'
        }} />
        {/* Screen bezel */}
        <div className="absolute inset-[6px] rounded-xl bg-[#0a0a0a] flex flex-col">
          {/* Camera */}
          <div className="flex justify-center pt-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#2a2a2a]" />
          </div>
          {/* Screen — game canvas */}
          <div className="flex-1 mx-2 mb-2 rounded-lg overflow-hidden bg-black">
            <GameCanvas fullscreen={false} className="w-full h-full" />
          </div>
        </div>
      </div>

      {/* ── HINGE ── */}
      <div className="w-[32rem] h-[4px] bg-gradient-to-b from-[#555] to-[#333] rounded-none" />

      {/* ── BASE ── */}
      <div className="relative w-[34rem] rounded-b-2xl overflow-hidden bg-[#2a2a2a]"
        style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px #444' }}
      >
        {/* Top bar */}
        <div className="h-8 w-full relative">
          <div className="absolute inset-x-0 mx-auto w-[80%] h-3 bg-[#050505]" />
        </div>

        {/* Keyboard + speakers */}
        <div className="flex">
          <div className="w-[10%] overflow-hidden">
            <SpeakerGrid />
          </div>
          <div className="w-[80%]">
            <Keypad />
          </div>
          <div className="w-[10%] overflow-hidden">
            <SpeakerGrid />
          </div>
        </div>

        {/* Trackpad */}
        <div className="mx-auto my-2 w-[38%] h-24 rounded-xl"
          style={{ boxShadow: '0 0 0 1px #00000040 inset' }}
        />

        {/* Bottom notch */}
        <div className="mx-auto w-20 h-2 rounded-t-3xl bg-gradient-to-t from-[#272729] to-[#050505]" />
        <div className="h-3" />
      </div>
    </div>
  )
}

function KBtn({ className, children, childrenClassName, backlit = true }: {
  className?: string
  children?: React.ReactNode
  childrenClassName?: string
  backlit?: boolean
}) {
  return (
    <div className={cn('[transform:translateZ(0)] rounded-[4px] p-[0.5px]',
      backlit && 'bg-white/[0.2] shadow-xl shadow-white')}>
      <div className={cn('flex h-6 w-6 items-center justify-center rounded-[3.5px] bg-[#0A090D]', className)}
        style={{ boxShadow: '0px -0.5px 2px 0 #0D0D0F inset, -0.5px 0px 2px 0 #0D0D0F inset' }}>
        <div className={cn('flex w-full flex-col items-center justify-center text-[5px] text-neutral-200',
          childrenClassName, backlit && 'text-white')}>
          {children}
        </div>
      </div>
    </div>
  )
}

function SpeakerGrid() {
  return (
    <div className="mt-2 h-40 w-full"
      style={{
        backgroundImage: 'radial-gradient(circle, #08080A 0.5px, transparent 0.5px)',
        backgroundSize: '3px 3px',
      }} />
  )
}

function OptionKey({ className }: { className: string }) {
  return (
    <svg fill="none" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect stroke="currentColor" strokeWidth={2} x="18" y="5" width="10" height="2" />
      <polygon stroke="currentColor" strokeWidth={2} points="10.6,5 4,5 4,7 9.4,7 18.4,27 28,27 28,25 19.6,25" />
      <rect width="32" height="32" stroke="none" />
    </svg>
  )
}

function Keypad() {
  return (
    <div className="mx-1 rounded-md bg-[#050505] p-1">
      {/* Row 1 — Function */}
      <div className="mb-[2px] flex w-full gap-[2px]">
        <KBtn className="w-10 items-end justify-start pb-[2px] pl-[4px]" childrenClassName="items-start">esc</KBtn>
        <KBtn><IconBrightnessDown className="h-[6px] w-[6px]" /><span className="mt-1 inline-block">F1</span></KBtn>
        <KBtn><IconBrightnessUp className="h-[6px] w-[6px]" /><span className="mt-1 inline-block">F2</span></KBtn>
        <KBtn><IconTable className="h-[6px] w-[6px]" /><span className="mt-1 inline-block">F3</span></KBtn>
        <KBtn><IconSearch className="h-[6px] w-[6px]" /><span className="mt-1 inline-block">F4</span></KBtn>
        <KBtn><IconMicrophone className="h-[6px] w-[6px]" /><span className="mt-1 inline-block">F5</span></KBtn>
        <KBtn><IconMoon className="h-[6px] w-[6px]" /><span className="mt-1 inline-block">F6</span></KBtn>
        <KBtn><IconPlayerTrackPrev className="h-[6px] w-[6px]" /><span className="mt-1 inline-block">F7</span></KBtn>
        <KBtn><IconPlayerSkipForward className="h-[6px] w-[6px]" /><span className="mt-1 inline-block">F8</span></KBtn>
        <KBtn><IconPlayerTrackNext className="h-[6px] w-[6px]" /><span className="mt-1 inline-block">F9</span></KBtn>
        <KBtn><IconVolume3 className="h-[6px] w-[6px]" /><span className="mt-1 inline-block">F10</span></KBtn>
        <KBtn><IconVolume2 className="h-[6px] w-[6px]" /><span className="mt-1 inline-block">F11</span></KBtn>
        <KBtn><IconVolume className="h-[6px] w-[6px]" /><span className="mt-1 inline-block">F12</span></KBtn>
        <KBtn>
          <div className="h-4 w-4 rounded-full bg-gradient-to-b from-neutral-900 via-black to-neutral-900 p-px">
            <div className="h-full w-full rounded-full bg-black" />
          </div>
        </KBtn>
      </div>
      {/* Row 2 — Numbers */}
      <div className="mb-[2px] flex w-full gap-[2px]">
        <KBtn><span className="block">~</span><span className="mt-1 block">`</span></KBtn>
        <KBtn><span className="block">!</span><span className="block">1</span></KBtn>
        <KBtn><span className="block">@</span><span className="block">2</span></KBtn>
        <KBtn><span className="block">#</span><span className="block">3</span></KBtn>
        <KBtn><span className="block">$</span><span className="block">4</span></KBtn>
        <KBtn><span className="block">%</span><span className="block">5</span></KBtn>
        <KBtn><span className="block">^</span><span className="block">6</span></KBtn>
        <KBtn><span className="block">&amp;</span><span className="block">7</span></KBtn>
        <KBtn><span className="block">*</span><span className="block">8</span></KBtn>
        <KBtn><span className="block">(</span><span className="block">9</span></KBtn>
        <KBtn><span className="block">)</span><span className="block">0</span></KBtn>
        <KBtn><span className="block">—</span><span className="block">_</span></KBtn>
        <KBtn><span className="block">+</span><span className="block">=</span></KBtn>
        <KBtn className="w-10 items-end justify-end pr-[4px] pb-[2px]" childrenClassName="items-end">delete</KBtn>
      </div>
      {/* Row 3 — QWERTY */}
      <div className="mb-[2px] flex w-full gap-[2px]">
        <KBtn className="w-10 items-end justify-start pb-[2px] pl-[4px]" childrenClassName="items-start">tab</KBtn>
        {['Q','W','E','R','T','Y','U','I','O','P'].map(k => <KBtn key={k}><span>{k}</span></KBtn>)}
        <KBtn><span className="block">{'{'}</span><span className="block">{'['}</span></KBtn>
        <KBtn><span className="block">{'}'}</span><span className="block">{']'}</span></KBtn>
        <KBtn><span className="block">{'|'}</span><span className="block">{'\\'}</span></KBtn>
      </div>
      {/* Row 4 — ASDF */}
      <div className="mb-[2px] flex w-full gap-[2px]">
        <KBtn className="w-[2.8rem] items-end justify-start pb-[2px] pl-[4px]" childrenClassName="items-start">caps lock</KBtn>
        {['A','S','D','F','G','H','J','K','L'].map(k => <KBtn key={k}><span>{k}</span></KBtn>)}
        <KBtn><span>:</span><span>;</span></KBtn>
        <KBtn><span>&quot;</span><span>&apos;</span></KBtn>
        <KBtn className="w-[2.85rem] items-end justify-end pr-[4px] pb-[2px]" childrenClassName="items-end">return</KBtn>
      </div>
      {/* Row 5 — ZXCV */}
      <div className="mb-[2px] flex w-full gap-[2px]">
        <KBtn className="w-[3.65rem] items-end justify-start pb-[2px] pl-[4px]" childrenClassName="items-start">shift</KBtn>
        {['Z','X','C','V','B','N','M'].map(k => <KBtn key={k}><span>{k}</span></KBtn>)}
        <KBtn><span>&lt;</span><span>,</span></KBtn>
        <KBtn><span>&gt;</span><span>.</span></KBtn>
        <KBtn><span>?</span><span>/</span></KBtn>
        <KBtn className="w-[3.65rem] items-end justify-end pr-[4px] pb-[2px]" childrenClassName="items-end">shift</KBtn>
      </div>
      {/* Row 6 — Bottom */}
      <div className="mb-[2px] flex w-full gap-[2px]">
        <KBtn childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-end pr-1"><span>fn</span></div>
          <div className="flex w-full justify-start pl-1"><IconWorld className="h-[6px] w-[6px]" /></div>
        </KBtn>
        <KBtn childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-end pr-1"><IconChevronUp className="h-[6px] w-[6px]" /></div>
          <div className="flex w-full justify-start pl-1"><span>control</span></div>
        </KBtn>
        <KBtn childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-end pr-1"><OptionKey className="h-[6px] w-[6px]" /></div>
          <div className="flex w-full justify-start pl-1"><span>option</span></div>
        </KBtn>
        <KBtn className="w-8" childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-end pr-1"><IconCommand className="h-[6px] w-[6px]" /></div>
          <div className="flex w-full justify-start pl-1"><span>command</span></div>
        </KBtn>
        <KBtn className="w-[8.2rem]" />
        <KBtn className="w-8" childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-start pl-1"><IconCommand className="h-[6px] w-[6px]" /></div>
          <div className="flex w-full justify-start pl-1"><span>command</span></div>
        </KBtn>
        <KBtn childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-start pl-1"><OptionKey className="h-[6px] w-[6px]" /></div>
          <div className="flex w-full justify-start pl-1"><span>option</span></div>
        </KBtn>
        <div className="mt-[2px] flex h-6 w-[4.9rem] flex-col items-center justify-end rounded-[4px] p-[0.5px]">
          <KBtn className="h-3 w-6"><IconCaretUpFilled className="h-[6px] w-[6px]" /></KBtn>
          <div className="flex">
            <KBtn className="h-3 w-6"><IconCaretLeftFilled className="h-[6px] w-[6px]" /></KBtn>
            <KBtn className="h-3 w-6"><IconCaretDownFilled className="h-[6px] w-[6px]" /></KBtn>
            <KBtn className="h-3 w-6"><IconCaretRightFilled className="h-[6px] w-[6px]" /></KBtn>
          </div>
        </div>
      </div>
    </div>
  )
}
