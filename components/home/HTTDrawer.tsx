'use client'

import { useState, useEffect, useRef } from 'react'
import UiButton from '@/components/ui/UiButton'

const SERVICES = [
  {
    id: 'sites',
    icon: '◻',
    title: 'Sites Web sur-mesure',
    desc: 'Site vitrine ou e-commerce — design unique adapté à votre secteur, performant et optimisé pour le référencement.',
    details: [
      {
        label: 'Notre processus',
        text: 'Brief client → maquette Figma → intégration Next.js → recette → mise en ligne. Chaque étape est validée avec vous avant de passer à la suivante. Vous n\'êtes jamais dans le flou.',
      },
      {
        label: 'Ce qu\'on livre',
        text: 'Site responsive (mobile, tablette, desktop), optimisé Core Web Vitals (score Lighthouse > 90), hébergement Vercel inclus le premier mois, nom de domaine configuré, formulaire de contact fonctionnel, Google Analytics installé et paramétré dès le départ.',
      },
      {
        label: 'Nos technologies',
        text: 'Next.js pour la performance et le SEO technique, Tailwind CSS pour un design pixel-perfect, Framer Motion pour les animations fluides. Des choix techniques éprouvés qui garantissent un site rapide, maintenable et évolutif sur le long terme.',
      },
      {
        label: 'Identité visuelle',
        text: 'Chaque secteur a ses codes visuels. Un site de paysagisme organique et naturel n\'a rien à voir avec un garage automobile racing ou un salon de coiffure haut de gamme. On s\'adapte à votre métier, votre clientèle cible et votre ton. L\'objectif : que vos clients reconnaissent immédiatement votre univers.',
      },
      {
        label: 'Délais',
        text: 'Site vitrine simple : 2 semaines. Site vitrine avec sections multiples et animations : 3 semaines. E-commerce avec catalogue produits, panier et paiement : 3 à 4 semaines. Ces délais sont tenus — on ne livre pas en retard sans vous prévenir bien en avance.',
      },
      {
        label: 'Maintenance',
        text: 'Suivi technique mensuel proposé en option : mises à jour des dépendances, sauvegardes, corrections de bugs, petites modifications de contenu. Vous gardez la main sur votre site, on gère la technique.',
      },
    ],
  },
  {
    id: 'seo',
    icon: '◈',
    title: 'Référencement & Visibilité',
    desc: 'SEO, Google Ads, Google Business — on positionne votre entreprise là où vos clients cherchent, au bon moment.',
    details: [
      {
        label: 'SEO — référencement naturel',
        text: 'Audit complet de votre site (structure technique, vitesse de chargement, balises, maillage interne, contenu). Recherche de mots-clés stratégiques pour votre secteur et votre zone géographique. Optimisation des pages existantes. Création de contenu orienté recherche. Les résultats SEO sont durables — contrairement à la pub payante, ils ne disparaissent pas quand le budget s\'arrête. Comptez 2 à 4 mois pour voir les premiers effets significatifs.',
      },
      {
        label: 'Google Business Profile',
        text: 'Votre fiche Google Maps est souvent le premier contact qu\'un client a avec vous. On la crée ou l\'optimise de A à Z : photos professionnelles, description rédigée avec les bons mots-clés, catégories et attributs bien choisis, gestion des avis clients, posts hebdomadaires pour signaler à Google que votre fiche est active. Indispensable pour capter la clientèle locale à moins de 20 km.',
      },
      {
        label: 'Google Ads',
        text: 'Campagnes Search ciblées sur vos mots-clés les plus rentables. On paramètre le suivi des conversions (appels, formulaires, achats) dès le premier jour pour mesurer le vrai retour. A/B testing des annonces pour identifier ce qui convertit. Rapport mensuel clair en français, sans jargon. Budget maîtrisé — pas de dépenses inutiles sur des clics non qualifiés.',
      },
      {
        label: 'Stratégie locale',
        text: 'Pour les artisans et PME en Île-de-France, on combine SEO local + Google Business + gestion des avis pour dominer les résultats dans votre zone de chalandise. Quand quelqu\'un cherche "plombier Paris 15" ou "coiffeur Versailles", l\'objectif est que vous apparaissiez en premier.',
      },
      {
        label: 'Reporting mensuel',
        text: 'Tableau de bord mensuel avec : positions Google sur vos mots-clés cibles, évolution du trafic, clics et impressions, nombre d\'appels et de formulaires générés, performance des campagnes Ads. Vous savez exactement ce que chaque euro investi rapporte.',
      },
    ],
  },
  {
    id: 'outils',
    icon: '⬡',
    title: 'Outils numériques',
    desc: 'Configurateurs, systèmes de réservation, tableaux de bord — des petits outils digitaux qui résolvent concrètement vos problèmes du quotidien.',
    details: [
      {
        label: 'C\'est quoi exactement ?',
        text: 'Des petits logiciels web taillés pour un besoin précis. Pas des applications lourdes et complexes — des outils légers, accessibles depuis n\'importe quel navigateur, qui règlent un problème concret de votre quotidien professionnel. On part toujours d\'une douleur réelle que vous rencontrez, jamais d\'une idée technologique abstraite.',
      },
      {
        label: 'Configurateur de devis',
        text: 'Vos clients remplissent un formulaire intelligent sur votre site → ils reçoivent une estimation automatique selon leurs choix → vous recevez par email un lead qualifié avec tous les détails de leur besoin. Résultat : moins de temps passé au téléphone à qualifier des prospects, plus de devis envoyés aux bonnes personnes.',
      },
      {
        label: 'Système de réservation',
        text: 'Calendrier en ligne connecté à votre agenda Google ou Outlook. Vos clients réservent directement un créneau disponible, reçoivent une confirmation automatique par email, un rappel SMS 24h avant. Vous recevez une notification à chaque réservation. Zéro double-réservation, zéro téléphone manqué.',
      },
      {
        label: 'Tableau de bord métier',
        text: 'Visualisez vos chantiers en cours, vos clients, vos factures et vos indicateurs clés sur une interface simple et épurée, accessible depuis votre téléphone. Fini les fichiers Excel qui débordent ou les post-it perdus. Un outil construit exactement pour votre façon de travailler.',
      },
      {
        label: 'Galerie interactive',
        text: 'Présentez vos réalisations avec filtres par catégorie, comparatif avant/après, zoom haute définition. Bien plus convaincant qu\'une galerie photo basique. Pour les paysagistes, les artisans du bâtiment, les décorateurs — montrer le travail bien fait, ça convertit.',
      },
      {
        label: 'Délais',
        text: 'Outil simple (formulaire intelligent, mini-configurateur de devis) : 1 à 2 semaines. Outil intermédiaire (système de réservation avec notifications) : 2 à 3 semaines. Outil complet (tableau de bord métier sur-mesure) : 3 à 5 semaines selon la complexité.',
      },
    ],
  },
]

export default function HTTDrawer() {
  const [open, setOpen] = useState(false)
  const [expandedCard, setExpandedCard] = useState<string | null>(null)
  const [dragY, setDragY] = useState(0)
  const dragYRef = useRef(0)
  const startYRef = useRef(0)
  const startTimeRef = useRef(0)
  const scrollRef = useRef<HTMLDivElement>(null)
  const scrollYRef = useRef(0)


  // Contenu scrollable — ferme si on tire vers le bas depuis le haut
  useEffect(() => {
    const el = scrollRef.current
    if (!el || !open) return
    let startY = 0
    let startScrollTop = 0
    const onStart = (e: TouchEvent) => {
      startY = e.touches[0].clientY
      startScrollTop = el.scrollTop
    }
    const onMove = (e: TouchEvent) => {
      const delta = e.touches[0].clientY - startY
      if (startScrollTop === 0 && delta > 0) {
        e.preventDefault()
        dragYRef.current = delta
        setDragY(delta)
      }
    }
    const onEnd = () => {
      if (dragYRef.current > 80) setOpen(false)
      dragYRef.current = 0; setDragY(0)
    }
    el.addEventListener('touchstart', onStart, { passive: true })
    el.addEventListener('touchmove', onMove, { passive: false })
    el.addEventListener('touchend', onEnd, { passive: true })
    return () => {
      el.removeEventListener('touchstart', onStart)
      el.removeEventListener('touchmove', onMove)
      el.removeEventListener('touchend', onEnd)
    }
  }, [open])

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
      setExpandedCard(null)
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
        {/* Bouton ? */}
        <UiButton onClick={() => setOpen(true)} ariaLabel="Qu'est-ce que HTT Digital">
          ?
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
          {["Qu'est", 'ce', 'que', 'HTT', 'Digital'].map(word => (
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
          position: 'fixed', inset: 0, zIndex: 55,
          background: 'rgba(10, 5, 20, 0.35)',
          backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity 0.35s ease',
        }}
      />

      {/* ── Drawer ────────────────────────────────────────────────────────── */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 60,
        transform: open ? `translateY(${dragY}px)` : 'translateY(100%)',
        transition: dragY > 0 ? 'none' : 'transform 0.40s cubic-bezier(0.32, 0.72, 0, 1)',
        background: 'rgba(250, 248, 245, 0.88)',
        backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
        borderTop: '1px solid rgba(0,0,0,0.07)',
        borderRadius: '24px 24px 0 0',
        boxShadow: '0 -8px 40px rgba(0,0,0,0.12)',
        maxHeight: '92dvh', display: 'flex', flexDirection: 'column',
      }}>
        {/* Poignée + fermeture — zone de drag, pas de scroll ici */}
        <div

          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px 20px 20px', position: 'relative', touchAction: 'none', cursor: 'grab', flexShrink: 0 }}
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
          <div style={{ width: '36px', height: '4px', borderRadius: '99px', background: 'rgba(0,0,0,0.15)' }} />
          <button
            onClick={() => setOpen(false)}
            style={{
              position: 'absolute', right: '18px', top: '10px',
              width: '32px', height: '32px', borderRadius: '50%',
              border: '1px solid rgba(0,0,0,0.10)', background: 'rgba(0,0,0,0.05)',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#333', fontSize: '16px', lineHeight: 1, transition: 'background 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(0,0,0,0.10)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(0,0,0,0.05)')}
          >✕</button>
        </div>

        {/* Contenu scrollable séparé */}
        <div
          ref={scrollRef}
          style={{ overflowY: 'auto', flex: 1 }}
        >
        <div style={{ padding: '20px 32px 48px', maxWidth: '680px', margin: '0 auto' }}>

          {/* Titre */}
          <p style={{
            fontFamily: "'Courier New', monospace",
            fontSize: '11px', fontWeight: 700,
            letterSpacing: '0.20em', textTransform: 'uppercase',
            color: 'rgba(10,5,20,0.40)', marginBottom: '24px', textAlign: 'center',
          }}>
            Qu'est-ce que HTT Digital
          </p>

          {/* Accroche */}
          <h2 style={{
            fontFamily: "'Courier New', monospace",
            fontSize: '1.35rem', fontWeight: 900,
            letterSpacing: '0.04em', color: '#0a0514',
            marginBottom: '16px', lineHeight: 1.3, textAlign: 'center',
          }}>
            Votre partenaire de<br />digitalisation
          </h2>

          <p style={{ fontSize: '14px', color: '#3a3550', lineHeight: 1.7, marginBottom: '28px', textAlign: 'center' }}>
            HTT Digital accompagne les artisans, TPE et PME dans leur transformation numérique —
            de la première page web jusqu'aux outils digitaux sur-mesure qui automatisent et font grandir votre activité.
          </p>

          {/* Cartes services avec "En savoir plus" */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {SERVICES.map(({ id, icon, title, desc, details }) => (
              <div key={id} style={{
                background: 'rgba(255,255,255,0.55)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(0,0,0,0.06)',
                borderRadius: '18px',
                padding: '16px 20px',
              }}>
                {/* En-tête carte */}
                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <span style={{
                    fontFamily: "'Courier New', monospace",
                    fontSize: '18px', color: '#0a0514',
                    lineHeight: 1, marginTop: '2px', flexShrink: 0,
                  }}>{icon}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{
                      fontFamily: "'Courier New', monospace",
                      fontSize: '11px', fontWeight: 700,
                      letterSpacing: '0.12em', textTransform: 'uppercase',
                      color: '#0a0514', marginBottom: '5px',
                    }}>{title}</p>
                    <p style={{ fontSize: '12.5px', color: '#3a3550', lineHeight: 1.6 }}>{desc}</p>
                  </div>
                </div>

                {/* Contenu expandé */}
                {expandedCard === id && (
                  <div style={{
                    marginTop: '16px',
                    borderTop: '1px solid rgba(0,0,0,0.07)',
                    paddingTop: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                  }}>
                    {details.map(({ label, text }) => (
                      <div key={label}>
                        <p style={{
                          fontFamily: "'Courier New', monospace",
                          fontSize: '10px', fontWeight: 700,
                          letterSpacing: '0.12em', textTransform: 'uppercase',
                          color: '#0a0514', marginBottom: '5px',
                        }}>{label}</p>
                        <p style={{ fontSize: '12.5px', color: '#3a3550', lineHeight: 1.7 }}>{text}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Bouton En savoir plus / Réduire — aligné à droite */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
                  <button
                    onClick={() => setExpandedCard(expandedCard === id ? null : id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      fontFamily: "'Courier New', monospace",
                      fontSize: '10px',
                      fontWeight: 700,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: 'rgba(10,5,20,0.45)',
                      padding: '0',
                      transition: 'color 0.15s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'rgba(10,5,20,0.85)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(10,5,20,0.45)')}
                  >
                    {expandedCard === id ? 'Réduire ↑' : 'En savoir plus ↓'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>{/* fin scrollable */}
      </div>
    </>
  )
}
