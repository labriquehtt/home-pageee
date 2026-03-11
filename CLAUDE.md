# CLAUDE.md — HTT// Homepage

> Référence permanente du projet pour Claude Code.
> Mis à jour le : 2026-03-12 (v4)

---

## 🎯 Vue d'ensemble

Page d'accueil de l'agence HTT// Digital. Site vitrine Next.js avec une expérience scroll immersive : carte de visite flip en header, section hero, puis un MacBook Aceternity qui s'anime au scroll pour révéler un mini-jeu runner pixel art complet (Digital Quiz Runner) avec portails quiz, pouvoirs et ambiance apocalyptique.

**Stack :** Next.js 16 (App Router) · TypeScript · Tailwind CSS · `motion/react` (Framer Motion v11)

**URL de dev :** `/home` → `app/home/page.tsx`

**Déployé sur :** https://htt-digital.vercel.app/
**GitHub :** https://github.com/hhhsimo/htt-digital

---

## 📁 Architecture

```
home page htt/
├── app/
│   ├── globals.css          # overflow-x: clip (pas hidden — bug sticky!)
│   ├── layout.tsx           # Layout racine
│   ├── page.tsx             # Redirect vers /home
│   └── home/
│       ├── layout.tsx       # Layout de la route /home
│       └── page.tsx         # Page principale — compose les sections
├── components/
│   ├── home/
│   │   ├── HomeHeader.tsx           # Header — BusinessCard flip
│   │   ├── BusinessCard.tsx         # Carte de visite recto/verso (flip 3D)
│   │   ├── HeroSection.tsx          # Slogan + 3 CTA — 'use client', se cache quand drawer ouvert
│   │   ├── HTTDrawer.tsx            # Drawer "Qu'est-ce que HTT" — bouton ? + 3 cartes services expandables
│   │   ├── GlobeDrawer.tsx          # Drawer globe — bouton globe + HTTGlobe
│   │   ├── HTTGlobe.tsx             # Globe 3D interactif
│   │   ├── HTTSphere.tsx            # Sphère (variante)
│   │   ├── DrawerButtonsContainer.tsx # Wrapper client (non utilisé dans page.tsx actuellement)
│   │   ├── GameSection.tsx          # MacbookScroll + GameCanvas — cache hint quand drawer ouvert
│   │   ├── GameCanvas.tsx           # Canvas React — mode fullscreen ou contained
│   │   ├── MacbookStatic.tsx        # Version statique du MacBook (non utilisé)
│   │   ├── MobileGameSection.tsx    # Alternative mobile (non intégré dans page.tsx)
│   │   └── HomeFooter.tsx           # Copyright + liens réseaux
│   └── ui/
│       ├── macbook-scroll.tsx       # Composant MacbookScroll Aceternity (modifié)
│       ├── UiButton.tsx             # Bouton néomorphique plastic/glass (globe + ?)
│       └── 3d-globe.tsx             # Composant globe Aceternity
├── lib/
│   ├── utils.ts                 # cn() helper
│   └── game/
│       ├── engine.ts            # GameEngine — boucle principale, render, quiz, pouvoirs
│       ├── player.ts            # Player — physique, dessin pixel art
│       ├── decor-entity.ts      # DecorEntity — obstacles, décor, portails, ruines
│       ├── collision.ts         # overlaps() — AABB collision
│       ├── types.ts             # Types partagés (DecorType, Hitbox)
│       └── questions.ts         # 34 questions quiz digital marketing + getRandomQuestion()
└── public/
    ├── card-front.png           # Carte de visite recto
    ├── card-back.png            # Carte de visite verso
    ├── desk.png                 # Bureau (utilisé dans MobileGameSection)
    └── laptop.jpg               # iMac top-down (non utilisé)
```

---

## ⚙️ Commandes utiles

```bash
# Lancer le dev server
npm run dev
# → ouvrir http://localhost:3000/home

# Build prod
npm run build

# Lint
npm run lint
```

---

## ✅ État du projet

### Ce qui fonctionne
- BusinessCard flip 3D au hover/click (recto = card-front.png, verso = card-back.png)
- MacbookScroll : couvercle s'ouvre (0→25% scroll), puis MacBook zoome pour remplir l'écran (25→85%)
- Jeu canvas complet : runner pixel art apocalyptique
  - Personnage pixel art animé (marche, saut, jetpack)
  - 3 types d'obstacles (server, antenna, cable) + décor (ruins, screen)
  - Portails quiz → 34 questions digital marketing
  - 2 pouvoirs : bouclier, jetpack (boules de feu supprimées)
  - Particules mort, flash glitch, scanlines, lune pixel art
  - HUD score/niveau/pouvoirs
  - Input : clavier (Space/ArrowUp) + touch (tap) + click
- `overflow-x: clip` sur html/body (ne casse pas sticky)
- HTTDrawer : drawer "Qu'est-ce que HTT Digital" avec 3 cartes services expandables ("En savoir plus")
- GlobeDrawer : drawer globe avec HTTGlobe interactif
- Drawers : swipe-to-close via Pointer Events + setPointerCapture sur la poignée
- Drawers : iOS scroll lock (position: fixed + top: -scrollY)
- Drawers : fermeture au backdrop click, bouton ✕, touche Escape
- Drawers : boutons/cartes disparaissent à l'ouverture (opacity 0)
- HeroSection CTA : se cachent quand un drawer est ouvert (event custom `htt-drawer`)
- GameSection : hint "Scroller pour déplier" se cache quand un drawer est ouvert
- Titre hero : police Orbitron (digital), Courier New pour textes secondaires
- CTA hero : animation sweep noir→blanc au hover
- Ombres texte retirées sur les cartes mot (HTTDrawer + GlobeDrawer)
- Zone de grab élargie : padding 20px sur tous les côtés de la poignée

### En cours / Incomplet
- `MobileGameSection.tsx` existe mais non utilisé dans `page.tsx`
- `DrawerButtonsContainer.tsx` créé mais non utilisé (remplacé par approche directe)
- Les CTA hero pointent vers `#` (liens à câbler)
- Les liens footer (Instagram, LinkedIn, Twitter) pointent vers `#` (Instagram réel : https://www.instagram.com/htt.digital)
- `MacbookStatic.tsx` existant mais non utilisé
- Swipe-to-close sur le contenu scrollable du HTTDrawer (depuis le haut) — fiabilité mobile à confirmer
- `DrawerButtonsContainer.tsx` existe dans le repo mais inutilisé — peut être supprimé

### Pas encore commencé / À venir
- Route `/contact`
- Intégration des vrais liens réseaux sociaux
- Hero Parallax Aceternity envisagé (https://ui.aceternity.com/components/hero-parallax)
- Composant 3D Spline éventuellement (exploré via community.spline.design)

---

## 📋 Historique des changements

### 2026-03-12 — Finalisation UX drawers (v4)
- Zone de grab élargie : padding 20px sur tous les côtés (HTTDrawer + GlobeDrawer)
- Ombres texte supprimées sur les cartes mot des deux drawers
- Trigger buttons (globe + ?) masqués quand drawer ouvert via `opacity: 0 + pointerEvents: none`
- HeroSection CTA masqués quand drawer ouvert (event `htt-drawer`)
- DrawerButtonsContainer créé puis abandonné — page.tsx utilise HTTDrawer/GlobeDrawer directement
- Fichiers touchés : `HTTDrawer.tsx`, `GlobeDrawer.tsx`, `HeroSection.tsx`, `app/home/page.tsx`

### 2026-03-12 — Refonte UX drawers + améliorations UI (v3)
- Suppression des boules de feu du jeu (engine, canvas, instructions)
- Ajout HTTDrawer : 3 cartes services avec contenu expandable "En savoir plus"
- Ajout GlobeDrawer : drawer globe avec HTTGlobe
- Drawers : swipe-to-close via Pointer Events + setPointerCapture (remplacement touch natifs)
- Drawers : iOS scroll lock avec `position: fixed` + `top: -scrollY` (overflow:hidden ne fonctionne pas sur iOS)
- Drawers : séparation poignée (non-scrollable) / contenu (scrollable) — fix conflit scroll/drag
- Drawers : boutons disparaissent à l'ouverture, réapparaissent à la fermeture
- Event custom `htt-drawer` dispatché à chaque open/close — écouté par HeroSection et GameSection
- HeroSection CTA masqués quand drawer ouvert
- GameSection : hint scroll masqué quand drawer ouvert
- Titre hero : police Orbitron Black
- CTA hero : style sweep animation noir/blanc (Uiverse.io)
- Ombres texte retirées sur les cartes mot des drawers
- Fichiers touchés : `HTTDrawer.tsx`, `GlobeDrawer.tsx`, `HeroSection.tsx`, `GameSection.tsx`, `app/home/page.tsx`, `app/layout.tsx`, `lib/game/engine.ts`, `components/home/GameCanvas.tsx`

### 2026-03-11 — Mise à jour v2 (relecture complète session)
- Relecture intégrale de tous les fichiers du projet
- Ajout : page `/portfolio` vue en local, Hero Parallax envisagé, Spline exploré
- Ajout : lien Instagram réel, notes détaillées engine.ts
- Précisions gameplay : score = `Math.floor(score/8)`, vitesse 3.5→9 par paliers de 400 frames
- Précisions portails : 1er à score brut 800, puis tous les ~1400 points

### 2026-03-11 — Création du CLAUDE.md (v1)
- Génération initiale depuis analyse complète du code
- Fichiers couverts : tous les tsx/ts/css du projet

### Avant 2026-03-11 — État au moment de la création
- Jeu runner complet avec quiz, pouvoirs, portails
- MacbookScroll Aceternity modifié (translate=0, animation couvercle [0,0.25])
- Bug sticky résolu : `overflow-x: clip` au lieu de `overflow-x: hidden`
- BusinessCard flip opérationnel
- Déployé sur Vercel + GitHub

---

## ⚠️ Notes importantes

### Bug critique connu (résolu)
**`overflow-x: hidden` sur `html, body` casse `position: sticky`.**
→ Solution : `overflow-x: clip` dans `globals.css`. Même effet visuel, ne casse pas sticky.

### MacbookScroll — comportement custom
- `translate = 0` → le couvercle ne glisse PAS hors de l'écran (comportement Aceternity modifié)
- Animation couvercle sur `[0, 0.25]` du scroll progress
- Phase zoom : base → targetScale calculé dynamiquement (75% viewport height)
- Structure sticky : outer div `ref` (300vh) + inner div `position: sticky, top: 0, height: 100vh`

### GameCanvas — modes
- `fullscreen={true}` → suit `window` (mobile background)
- `fullscreen={false}` → ResizeObserver sur container (mode MacBook)
- Touch events sur `window` (pas canvas) pour éviter blocage z-index

### Drawers — architecture touch
- Poignée : Pointer Events React + `setPointerCapture` — fiable sur iOS/Android/desktop
- `touchAction: 'none'` sur la poignée pour bloquer le scroll browser
- Seuil fermeture : 40px ou vélocité > 0.3 px/ms (flick rapide)
- Scroll lock iOS : `position: fixed` + `top: -scrollY` sur body (overflow:hidden inefficace sur iOS)
- Structure drawer : flex column — poignée (flexShrink:0) + contenu (overflowY:auto, flex:1)
- Event `htt-drawer` : `window.dispatchEvent(new CustomEvent('htt-drawer', { detail: { open } }))`

### Input jeu
- Pendant quiz : touches 1/2/3 ou A/B/C pour répondre, clic/touch sur les zones réponse
- Tap simple → sauter
- Mort → tap/espace après 40 frames pour recommencer
- Boules de feu supprimées (F key, double-tap retirés)

### Background global
- Couleur : `#ffffff` (blanc pur) — défini dans `globals.css` et `page.tsx`
- Drawers : `rgba(250, 248, 245, 0.88)` avec backdropFilter blur(24px)

### Mécanique jeu — valeurs clés (engine.ts)
- Score affiché : `Math.floor(score / 8)` (score brut interne ÷ 8)
- Vitesse de départ : `3.5` → max `9`, +0.4 toutes les 400 frames
- `minSpawnGap` : démarre à `320`, descend jusqu'à `220`
- 1er portail quiz : score brut `≥ 800`, ensuite tous les `~1400` points
- Post-quiz safe : `180` frames sans obstacles (3s à 60fps)
- Streak quiz ≥ 3 bonnes réponses → multiplicateur `×1.5` sur bonus score

### Collaborateurs
- **teobtn** (Teo Breton) — dev principal
- **PKfreezze / hhhhhhsimo** — co-fondateur, product owner NXM

### Déploiement
- Vercel : https://htt-digital.vercel.app/
- GitHub : https://github.com/hhhsimo/htt-digital
- Instagram agence : https://www.instagram.com/htt.digital
