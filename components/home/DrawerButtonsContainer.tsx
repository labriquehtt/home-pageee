'use client'

import { useState, useEffect } from 'react'
import HTTDrawer from './HTTDrawer'
import GlobeDrawer from './GlobeDrawer'

export default function DrawerButtonsContainer() {
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    const handler = (e: Event) => setDrawerOpen((e as CustomEvent).detail.open)
    window.addEventListener('htt-drawer', handler)
    return () => window.removeEventListener('htt-drawer', handler)
  }, [])

  return (
    <div style={{
      height: 0,
      overflow: 'visible',
      position: 'relative',
      zIndex: drawerOpen ? 0 : 10,
      display: 'flex',
      justifyContent: 'center',
      pointerEvents: drawerOpen ? 'none' : 'auto',
      visibility: drawerOpen ? 'hidden' : 'visible',
    }}>
      <div style={{ position: 'absolute', top: '80px', display: 'flex', alignItems: 'center', gap: '48px' }}>
        <HTTDrawer />
        <GlobeDrawer />
      </div>
    </div>
  )
}
