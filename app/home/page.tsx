import HomeHeader from '@/components/home/HomeHeader'
import HeroSection from '@/components/home/HeroSection'
import GameSection from '@/components/home/GameSection'
import GlobeDrawer from '@/components/home/GlobeDrawer'
import HTTDrawer from '@/components/home/HTTDrawer'

export default function HomePage() {
  return (
    <div className="text-black" style={{ backgroundColor: '#ffffff' }}>
      <HomeHeader />
      <HeroSection />

      {/* Les deux boutons flottants côte à côte — height:0 pour ne pas pousser le MacBook */}
      <div style={{ height: 0, overflow: 'visible', position: 'relative', zIndex: 10, display: 'flex', justifyContent: 'center' }}>
        <div style={{ position: 'absolute', top: '80px', display: 'flex', alignItems: 'center', gap: '48px' }}>
          <HTTDrawer />
          <GlobeDrawer />
        </div>
      </div>

      <div style={{ position: 'relative' }}>
        <GameSection />
      </div>
    </div>
  )
}
