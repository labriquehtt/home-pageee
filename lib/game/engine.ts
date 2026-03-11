import { Player } from './player'
import { DecorEntity } from './decor-entity'
import { overlaps } from './collision'
import type { DecorType } from './types'
import { getRandomQuestion } from './questions'

const OBSTACLE_TYPES: DecorType[] = ['server', 'antenna', 'cable']
const DECOR_TYPES:    DecorType[] = ['screen', 'ruins']

interface QuizState {
  question: string
  answers: string[]
  correctIndex: number
  explanation: string
}

export class GameEngine {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private player!: Player
  private entities: DecorEntity[] = []
  private frameId = 0
  private lastTime = 0
  private score = 0
  private speed = 9
  private groundY!: number
  private frameCount = 0
  private isDead = false
  private deathTimer = 0
  private deathParticles: Array<{ x: number; y: number; vx: number; vy: number; life: number }> = []
  private started = false
  private minSpawnGap = 260
  public enabled = false   // bloqué jusqu'à ce que le couvercle soit ouvert

  // Portal & quiz
  private nextPortalScore = 800            // score brut minimum pour premier portail
  private quizActive = false
  private quiz: QuizState | null = null
  private quizResult: 'correct' | 'wrong' | null = null
  private quizTimer = 0
  private quizStreak = 0                   // bonnes réponses consécutives
  private quizFlashAlpha = 0
  private postQuizSafeFrames = 0          // frames sans spawn d'obstacles après quiz

  // Pouvoirs
  private hasShield = false
  private shieldFlash = 0
  private jetpackActive = false
  private jetpackFuel = 0                  // max 150
  private jetpackParticles: Array<{ x: number; y: number; vy: number; life: number; color: string }> = []
  private powerNotif: { text: string; isShield: boolean; timer: number } | null = null
  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')!
    this.ctx.imageSmoothingEnabled = false
    this.init()
    this.bindInput()
  }

  private init() {
    this.groundY = this.canvas.height * 0.75
    this.player = new Player(this.groundY)
    this.entities = []
    this.frameCount = 0
    this.score = 0
    this.speed = 9
    this.isDead = false
    this.deathTimer = 0
    this.deathParticles = []
    this.started = false
    this.minSpawnGap = 260
    this.nextPortalScore = 800
    this.quizActive = false
    this.quiz = null
    this.quizResult = null
    this.quizTimer = 0
    this.quizStreak = 0
    this.quizFlashAlpha = 0
    this.postQuizSafeFrames = 180         // 3s safe au démarrage/respawn
    this.entities = this.entities.filter(e => !e.collidable)  // vider les obstacles

    // Pouvoirs
    this.hasShield = false
    this.shieldFlash = 0
    this.jetpackActive = false
    this.jetpackFuel = 0
    this.jetpackParticles = []
    this.powerNotif = null
  }

  setEnabled(v: boolean) { this.enabled = v }

  private bindInput() {
    const onJump = () => {
      if (!this.enabled) return           // couvercle pas encore ouvert
      if (this.quizActive) return         // ignore jump pendant quiz
      if (this.isDead) {
        if (this.deathTimer > 40) this.init()
        return
      }
      this.started = true
      if (this.jetpackActive && this.jetpackFuel > 0) {
        this.player.thrust()
        this.jetpackFuel = Math.max(0, this.jetpackFuel - 10)
      } else {
        this.player.jump()
      }
    }

    window.addEventListener('keydown', (e) => {
      if (!this.enabled) return
      if (this.quizActive && this.quiz && !this.quizResult) {
        if (e.key === '1' || e.key === 'a' || e.key === 'A') { e.preventDefault(); this.answerQuiz(0) }
        if (e.key === '2' || e.key === 'b' || e.key === 'B') { e.preventDefault(); this.answerQuiz(1) }
        if (e.key === '3' || e.key === 'c' || e.key === 'C') { e.preventDefault(); this.answerQuiz(2) }
        return
      }
      if (e.code === 'Space' || e.code === 'ArrowUp') { e.preventDefault(); onJump() }
    })

    window.addEventListener('touchstart', (e) => {
      if (!this.enabled) return
      const target = e.target as HTMLElement
      if (target.closest('a, button')) return
      if (this.quizActive && this.quiz && !this.quizResult) {
        this.handleQuizTouch(e)
        return
      }
      onJump()
    }, { passive: true })

    window.addEventListener('click', (e) => {
      if (!this.enabled) return
      const target = e.target as HTMLElement
      if (target.closest('a, button')) return
      if (this.quizActive && this.quiz && !this.quizResult) {
        this.handleQuizClick(e)
        return
      }
      onJump()
    })
  }

  private handleQuizTouch(e: TouchEvent) {
    const touch = e.touches[0]
    if (!touch) return
    const rect = this.canvas.getBoundingClientRect()
    const scaleX = this.canvas.width  / rect.width
    const scaleY = this.canvas.height / rect.height
    const cx = (touch.clientX - rect.left) * scaleX
    const cy = (touch.clientY - rect.top)  * scaleY
    this.detectQuizAnswerAt(cx, cy)
  }

  private handleQuizClick(e: MouseEvent) {
    const rect = this.canvas.getBoundingClientRect()
    const scaleX = this.canvas.width  / rect.width
    const scaleY = this.canvas.height / rect.height
    const cx = (e.clientX - rect.left) * scaleX
    const cy = (e.clientY - rect.top)  * scaleY
    this.detectQuizAnswerAt(cx, cy)
  }

  private detectQuizAnswerAt(cx: number, cy: number) {
    if (!this.quiz) return
    const { W, H, boxW, boxH, boxX, boxY } = this.getQuizLayout()
    const answerStartY = boxY + 80
    const answerH = 42
    for (let i = 0; i < 3; i++) {
      const ay = answerStartY + i * (answerH + 8)
      if (cx >= boxX + 10 && cx <= boxX + boxW - 10 && cy >= ay && cy <= ay + answerH) {
        this.answerQuiz(i)
        return
      }
    }
  }

  private getQuizLayout() {
    const W = this.canvas.width
    const H = this.canvas.height
    const boxW = Math.min(520, W - 40)
    const boxH = 260
    const boxX = (W - boxW) / 2
    const boxY = (H - boxH) / 2
    return { W, H, boxW, boxH, boxX, boxY }
  }

  private answerQuiz(index: number) {
    if (!this.quiz || this.quizResult) return
    const correct = index === this.quiz.correctIndex
    this.quizResult = correct ? 'correct' : 'wrong'
    this.quizTimer = 0
    this.quizFlashAlpha = 1

    if (correct) {
      this.quizStreak++
      const multiplier = this.quizStreak >= 3 ? 1.5 : 1
      this.score += Math.floor(4000 * multiplier)
      // Attribuer un pouvoir aléatoire parmi ceux disponibles
      const pool: string[] = []
      if (!this.hasShield) pool.push('shield')
      if (!this.jetpackActive) pool.push('jetpack')
      if (pool.length === 0) pool.push('shield')
      const power = pool[Math.floor(Math.random() * pool.length)]

      if (power === 'shield') {
        this.hasShield = true
        this.powerNotif = { text: '♥  BOUCLIER ACTIVÉ  ♥', isShield: true, timer: 120 }
      } else {
        this.jetpackActive = true
        this.jetpackFuel = 400
        this.powerNotif = { text: '🚀  JETPACK !  [ESPACE]', isShield: false, timer: 120 }
      }
    } else {
      this.quizStreak = 0
    }
  }

  start() { this.lastTime = 0; this.frameId = requestAnimationFrame(this.loop) }
  stop()  { cancelAnimationFrame(this.frameId) }

  resize() {
    this.groundY = this.canvas.height * 0.75
    this.player = new Player(this.groundY)
    this.entities = []
  }

  private getFrame = () => this.frameCount

  private loop = (timestamp: number) => {
    // Delta time universel : normalise à 60fps peu importe le refresh rate ou l'appareil
    // 30fps → dt≈2, 60fps → dt≈1, 120fps → dt≈0.5 → vitesse rendue identique partout
    const dt = this.lastTime ? Math.min((timestamp - this.lastTime) / (1000 / 60), 3) : 1
    this.lastTime = timestamp
    this.update(dt)
    this.render()
    this.frameId = requestAnimationFrame(this.loop)
  }

  private update(dt = 1) {
    this.frameCount++

    if (!this.started) return

    // ── Quiz actif : on gèle le jeu ───────────────────────────────────────
    if (this.quizActive) {
      if (this.quizFlashAlpha > 0) this.quizFlashAlpha -= 0.04
      if (this.quizResult) {
        this.quizTimer++
        const resultDuration = this.quizResult === 'wrong' ? 210 : 120  // mauvaise: 3.5s, bonne: 2s
        if (this.quizTimer > resultDuration) {
          const wasWrong = this.quizResult === 'wrong'
          this.quizActive = false
          this.quiz = null
          this.quizResult = null
          this.quizTimer = 0

          if (wasWrong) {
            // Mauvaise réponse = mort + reset complet (die and retry)
            this.isDead = true
            this.deathTimer = 0
            const px = this.player.x + this.player.w / 2
            const py = this.player.y + this.player.h / 2
            for (let i = 0; i < 16; i++) {
              const angle = (i / 16) * Math.PI * 2
              const s = 2 + Math.random() * 4
              this.deathParticles.push({ x: px, y: py, vx: Math.cos(angle) * s, vy: Math.sin(angle) * s - 2, life: 30 + Math.floor(Math.random() * 20) })
            }
          } else {
            this.postQuizSafeFrames = 180
            // Supprimer tous les obstacles — 3s de répit garanti après le quiz
            this.entities = this.entities.filter(e => !e.collidable)
            this.nextPortalScore = this.score + 1200
          }
        }
      }
      return
    }

    if (this.isDead) {
      this.deathTimer += dt
      this.deathParticles.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 0.3 * dt; p.life -= dt })
      this.deathParticles = this.deathParticles.filter(p => p.life > 0)
      return
    }

    this.score += dt

    if (this.frameCount % 400 === 0) {
      this.speed = Math.min(this.speed + 0.8, 22)
      this.minSpawnGap = Math.max(this.minSpawnGap - 12, 160)
    }

    this.player.update(dt)
    this.spawnEntities()

    this.entities = this.entities.filter(e => !e.isOffScreen)
    for (const entity of this.entities) entity.update(dt)

    // Jetpack — drain carburant passif + particules flamme
    if (this.jetpackActive) {
      this.jetpackFuel = Math.max(0, this.jetpackFuel - 0.4 * dt)
      if (this.jetpackFuel <= 0) this.jetpackActive = false
      // Plafond : empêcher de sortir de l'écran
      if (this.player.y < this.canvas.height * 0.08) {
        this.player.y = this.canvas.height * 0.08
      }
      // Particules flamme
      const px = this.player.x + 4
      const py = this.player.y + this.player.h
      const colors = ['#ff4400', '#ff8800', '#ffcc00']
      this.jetpackParticles.push({
        x: px + Math.random() * 12,
        y: py,
        vy: 1.5 + Math.random() * 2,
        life: 18 + Math.floor(Math.random() * 10),
        color: colors[Math.floor(Math.random() * colors.length)],
      })
    }
    // Mise à jour particules jetpack
    for (const p of this.jetpackParticles) { p.y += p.vy * dt; p.vy += 0.2 * dt; p.life -= dt }
    this.jetpackParticles = this.jetpackParticles.filter(p => p.life > 0)

    if (this.shieldFlash > 0) this.shieldFlash -= dt

    // Obstacle collisions
    for (const entity of this.entities) {
      if (entity.collidable && overlaps(this.player.hitbox, entity.hitbox)) {
        this.triggerDeath(); break
      }
    }

    // Portal trigger
    for (let i = this.entities.length - 1; i >= 0; i--) {
      const e = this.entities[i]
      if (e.type === 'portal' && overlaps(this.player.hitbox, e.hitbox)) {
        this.entities.splice(i, 1)
        this.triggerQuiz()
        break
      }
    }
  }

  private triggerQuiz() {
    const q = getRandomQuestion()
    this.quiz = {
      question: q.question,
      answers:  q.shuffledAnswers,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
    }
    this.quizActive = true
    this.quizResult = null
    this.quizTimer = 0
    this.quizFlashAlpha = 0
  }

  private triggerDeath() {
    // Le bouclier absorbe le premier coup
    if (this.hasShield) {
      this.hasShield = false
      this.shieldFlash = 20
      // Supprime uniquement l'obstacle touché, pas tous les obstacles visibles
      this.entities = this.entities.filter(e =>
        !e.collidable || !overlaps(this.player.hitbox, e.hitbox)
      )
      return
    }
    this.isDead = true
    this.deathTimer = 0
    const px = this.player.x + this.player.w / 2
    const py = this.player.y + this.player.h / 2
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2
      const s = 2 + Math.random() * 4
      this.deathParticles.push({ x: px, y: py, vx: Math.cos(angle) * s, vy: Math.sin(angle) * s - 2, life: 30 + Math.floor(Math.random() * 20) })
    }
  }

  private spawnEntities() {
    const W = this.canvas.width

    // Background decor (ruins, screens) — max 2 screens simultanés pour éviter overlap
    if (Math.random() < 0.004) {
      const type = DECOR_TYPES[Math.floor(Math.random() * DECOR_TYPES.length)]
      const screenCount = this.entities.filter(e => e.type === 'screen').length
      if (type !== 'screen' || screenCount < 2) {
        this.entities.push(new DecorEntity(type, W + 60, this.groundY, this.speed * 0.15, this.getFrame))
      }
    }

    // Portal spawn
    if (this.score >= this.nextPortalScore) {
      const hasPortal = this.entities.some(e => e.type === 'portal')
      if (!hasPortal) {
        this.entities.push(new DecorEntity('portal', W + 60, this.groundY, this.speed * 0.8, this.getFrame))
        this.nextPortalScore = this.score + 1400  // empêche double spawn immédiat
      }
    }

    // Obstacles (bloqués pendant la zone safe post-quiz)
    if (this.postQuizSafeFrames > 0) {
      this.postQuizSafeFrames--
    } else {
      // Pas d'obstacle quand un portail est visible — zone safe garantie
      const hasPortal = this.entities.some(e => e.type === 'portal')
      if (!hasPortal) {
        const safeGap = Math.min(Math.ceil(this.speed * 29 * 1.3), Math.floor(W * 0.7))
        const effectiveGap = Math.max(safeGap, this.minSpawnGap)
        const rightmostObstacle = this.entities.filter(e => e.collidable).reduce((max, e) => Math.max(max, e.x + e.w), 0)
        if (rightmostObstacle < W - effectiveGap && Math.random() < 0.025) {
          const type = OBSTACLE_TYPES[Math.floor(Math.random() * OBSTACLE_TYPES.length)]
          this.entities.push(new DecorEntity(type, W + 40, this.groundY, this.speed, this.getFrame))
        }
      }
    }
  }

  // ── RENDER ────────────────────────────────────────────────────────────────

  private render() {
    const { ctx, canvas, groundY } = this
    const { width: W, height: H } = canvas

    // 1. Ciel dégradé apocalyptique
    this.drawApocalypticSky(W, H)

    // 2. Skyline NYC (couche la plus lointaine)
    this.drawCityscape(W, H)

    // 3. Grille rougeoyante
    this.drawGrid(W, H)

    // 3. Ruines en arrière-plan (couche lente)
    for (const e of this.entities) {
      if (e.type === 'ruins') e.draw(ctx)
    }

    // 4. Screens flottants
    for (const e of this.entities) {
      if (e.type === 'screen') e.draw(ctx)
    }

    // 5. Sol rouge sang
    this.drawGround(W)

    // 6. Portails
    for (const e of this.entities) {
      if (e.type === 'portal') e.draw(ctx)
    }

    // 7. Obstacles
    for (const e of this.entities) {
      if (e.collidable) e.draw(ctx)
    }

    // 8. Particules jetpack (avant joueur)
    this.drawJetpackParticles()

    // 9. Joueur ou particules de mort + shield aura
    if (!this.isDead) {
      // Shield flash blanc
      if (this.shieldFlash > 0) {
        ctx.fillStyle = `rgba(255,255,255,${this.shieldFlash / 20 * 0.4})`
        ctx.fillRect(0, 0, W, H)
      }
      // Shield aura
      if (this.hasShield) {
        const pulse = 0.5 + 0.5 * Math.sin(this.frameCount * 0.12)
        ctx.strokeStyle = `rgba(6, 182, 212, ${0.5 + 0.4 * pulse})`
        ctx.lineWidth = 2
        ctx.strokeRect(this.player.x - 5, this.player.y - 5, this.player.w + 10, this.player.h + 10)
        ctx.strokeStyle = `rgba(168, 85, 247, ${0.2 + 0.2 * pulse})`
        ctx.lineWidth = 1
        ctx.strokeRect(this.player.x - 8, this.player.y - 8, this.player.w + 16, this.player.h + 16)
      }
      this.player.draw(ctx)
      // Jetpack sur le dos du joueur
      if (this.jetpackActive) this.drawJetpackOnPlayer()
    } else {
      this.drawDeathParticles()
    }

    // 10. Scanlines
    this.drawScanlines(W, H)

    // 11. Glitch flash occasionnel
    this.drawGlitch(W, H)

    // 12. HUD
    this.drawHUD(W, H)

    // 13. Notification pouvoir
    this.drawPowerNotif(W, H)

    // 14. Prompts
    if (!this.started) this.drawStartPrompt(W, H)
    if (this.isDead && this.deathTimer > 50) this.drawRestartPrompt(W, H)

    // 15. Quiz overlay
    if (this.quizActive && this.quiz) this.drawQuiz(W, H)
  }

  // ── FOND APOCALYPTIQUE ────────────────────────────────────────────────────

  private drawApocalypticSky(W: number, H: number) {
    const { ctx } = this
    // Dégradé vertical : noir violacé → violet sombre
    const sky = ctx.createLinearGradient(0, 0, 0, H)
    sky.addColorStop(0,   '#0a0005')
    sky.addColorStop(0.5, '#110318')
    sky.addColorStop(1,   '#1a0a2e')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, W, H)

    // Lune pixel art en arrière-plan
    const moonX = W * 0.82, moonY = H * 0.15, moonR = 22
    const moonPulse = 0.5 + 0.5 * Math.sin(this.frameCount * 0.01)
    // Glow lune
    const moonGlow = ctx.createRadialGradient(moonX, moonY, 0, moonX, moonY, moonR * 3)
    moonGlow.addColorStop(0,   `rgba(200, 80, 255, ${0.12 * moonPulse})`)
    moonGlow.addColorStop(1,   'rgba(0,0,0,0)')
    ctx.fillStyle = moonGlow
    ctx.fillRect(moonX - moonR * 3, moonY - moonR * 3, moonR * 6, moonR * 6)
    // Corps de la lune
    ctx.fillStyle = '#2a0a3e'
    ctx.beginPath(); ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2); ctx.fill()
    // Cratères pixel art
    ctx.fillStyle = '#1a0528'
    ctx.fillRect(moonX - 12, moonY - 4, 7, 7)
    ctx.fillRect(moonX + 4,  moonY + 6, 5, 5)
    ctx.fillRect(moonX - 4,  moonY + 8, 4, 4)
    // Halo
    ctx.strokeStyle = `rgba(180, 60, 240, ${0.25 + 0.1 * moonPulse})`
    ctx.lineWidth = 2
    ctx.beginPath(); ctx.arc(moonX, moonY, moonR + 4, 0, Math.PI * 2); ctx.stroke()

    // Étoiles/débris pixels
    ctx.fillStyle = 'rgba(200,150,255,0.4)'
    const stars = [0.1, 0.2, 0.35, 0.5, 0.65, 0.75, 0.9, 0.15, 0.45, 0.85]
    for (let i = 0; i < stars.length; i++) {
      const sx = (stars[i] * W + this.frameCount * 0.02 * (i % 3 === 0 ? 1 : 0)) % W
      const sy = ((i * 37 + 20) % (this.groundY * 0.7))
      if (Math.floor(this.frameCount / 60 + i) % 3 !== 0) {
        ctx.fillRect(sx, sy, 2, 2)
      }
    }
  }

  private drawCityscape(W: number, H: number) {
    const { ctx, frameCount } = this
    // Parallaxe très lente — la ville défile doucement en arrière-plan
    const scrollOffset = (frameCount * this.speed * 0.04) % W
    const hash = (n: number) => ((n * 1664525 + 1013904223) >>> 0)
    const buildW = 44
    const total = Math.ceil(W / buildW) + 3

    for (let i = 0; i < total; i++) {
      const worldI = Math.floor(scrollOffset / buildW) + i
      const bx = i * buildW - (scrollOffset % buildW)
      const s = hash(worldI)
      const bw = 26 + (s % 28)
      const bh = 75 + ((s >>> 4) % 145)
      const by = this.groundY - bh

      if (bx + bw < -10 || bx > W + 10) continue

      // Silhouette sombre — bleu nuit / violet très foncé
      const base = 9 + ((s >>> 12) % 10)
      ctx.fillStyle = `rgb(${base}, ${Math.floor(base * 0.5)}, ${base * 2 + 5})`
      ctx.fillRect(bx, by, bw, bh)

      // Toits étagés pour les grands immeubles (style Empire State)
      if (bh > 155) {
        ctx.fillStyle = `rgb(${base + 4}, ${Math.floor((base + 4) * 0.5)}, ${(base + 4) * 2})`
        ctx.fillRect(bx + 4, by - 13, bw - 8, 14)
        ctx.fillRect(bx + 8, by - 23, bw - 16, 11)
        ctx.fillRect(bx + 11, by - 31, bw - 22, 9)
        // Antenne
        ctx.fillStyle = 'rgba(130, 0, 200, 0.6)'
        ctx.fillRect(bx + Math.floor(bw / 2) - 1, by - 46, 2, 16)
        // Feu rouge clignotant
        if (Math.floor(frameCount / 35) % 2 === 0) {
          ctx.fillStyle = '#ef4444'
          ctx.fillRect(bx + Math.floor(bw / 2) - 1, by - 48, 2, 3)
        }
      }

      // Château d'eau pour immeubles moyens
      if (bh > 110 && bh <= 155 && bw >= 30) {
        ctx.fillStyle = `rgb(${base + 3}, ${Math.floor((base + 3) * 0.4)}, ${(base + 3) * 2})`
        ctx.fillRect(bx + bw - 13, by - 11, 11, 11)
        ctx.fillStyle = `rgb(${base}, ${Math.floor(base * 0.3)}, ${base * 2})`
        ctx.fillRect(bx + bw - 14, by - 14, 13, 4)
      }

      // Fenêtres
      const cols = Math.max(1, Math.floor((bw - 6) / 8))
      const rows = Math.max(2, Math.floor(bh / 11))
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const wx = bx + 3 + c * 8
          const wy = by + 5 + r * 11
          if (wy + 6 >= this.groundY - 2) continue
          const litH = hash(worldI * 31 + r * 13 + c * 7) % 10
          if (litH < 4) {
            const colH = hash(worldI * 17 + r * 9 + c * 5) % 4
            if (colH === 0)      ctx.fillStyle = 'rgba(255, 200, 70, 0.55)'   // jaune chaud
            else if (colH === 1) ctx.fillStyle = 'rgba(140, 200, 255, 0.35)'  // bleu froid
            else if (colH === 2) ctx.fillStyle = 'rgba(200, 80, 255, 0.35)'   // violet néon
            else                 ctx.fillStyle = 'rgba(255, 80, 80, 0.30)'    // rouge
            ctx.fillRect(wx, wy, 4, 5)
          }
        }
      }

      // Enseigne néon rouge sur certains immeubles
      if ((s >>> 8) % 5 === 1 && bw >= 34) {
        const neonAlpha = 0.4 + 0.3 * Math.sin(frameCount * 0.05 + worldI)
        ctx.fillStyle = `rgba(220, 38, 38, ${neonAlpha})`
        ctx.fillRect(bx + 4, by + Math.floor(bh * 0.25), bw - 8, 3)
        ctx.fillRect(bx + 4, by + Math.floor(bh * 0.25) + 5, Math.floor((bw - 8) * 0.6), 3)
      }
    }
  }

  private drawGrid(W: number, H: number) {
    const { ctx, frameCount } = this
    // Grille rouge-orange tintée (ambiance apocalyptique)
    ctx.strokeStyle = 'rgba(255, 60, 30, 0.04)'
    ctx.lineWidth = 1
    const size = 70
    const offset = (frameCount * this.speed * 0.5) % size
    for (let x = -offset; x < W; x += size) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke()
    }
    for (let y = 0; y < H; y += size) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke()
    }
  }

  private drawGround(W: number) {
    const { ctx, groundY } = this
    // Glow rouge sous le sol
    const glow = ctx.createLinearGradient(0, groundY, 0, groundY + 30)
    glow.addColorStop(0, 'rgba(220, 30, 30, 0.25)')
    glow.addColorStop(1, 'rgba(180, 10, 10, 0)')
    ctx.fillStyle = glow
    ctx.fillRect(0, groundY, W, 30)
    // Ligne rouge sang
    ctx.fillStyle = '#cc1a1a'
    ctx.fillRect(0, groundY, W, 2)
    // Ligne secondaire pointillée
    ctx.strokeStyle = 'rgba(220,30,30,0.2)'
    ctx.lineWidth = 1
    ctx.setLineDash([8, 12])
    ctx.beginPath(); ctx.moveTo(0, groundY + 8); ctx.lineTo(W, groundY + 8); ctx.stroke()
    ctx.setLineDash([])
  }

  private drawScanlines(W: number, H: number) {
    const { ctx } = this
    ctx.fillStyle = 'rgba(0,0,0,0.10)'
    for (let y = 0; y < H; y += 3) ctx.fillRect(0, y, W, 1)
  }

  private drawGlitch(W: number, H: number) {
    const { ctx, frameCount } = this
    if (frameCount % 180 < 4) {
      const glitchY = Math.floor(Math.random() * H * 0.8)
      ctx.fillStyle = `rgba(255, 0, 80, ${0.08 + Math.random() * 0.07})`
      ctx.fillRect(0, glitchY, W, 2 + Math.floor(Math.random() * 3))
    }
  }

  // ── QUIZ OVERLAY ──────────────────────────────────────────────────────────

  private drawQuiz(W: number, H: number) {
    if (!this.quiz) return
    const { ctx } = this
    const { boxW, boxH, boxX, boxY } = this.getQuizLayout()
    const frame = this.frameCount

    // Fond assombri avec vignette violette
    ctx.fillStyle = 'rgba(5, 0, 15, 0.82)'
    ctx.fillRect(0, 0, W, H)

    // Flash de résultat
    if (this.quizFlashAlpha > 0) {
      const col = this.quizResult === 'correct' ? `rgba(0,255,120,${this.quizFlashAlpha * 0.25})` : `rgba(255,30,60,${this.quizFlashAlpha * 0.25})`
      ctx.fillStyle = col
      ctx.fillRect(0, 0, W, H)
    }

    // Boîte principale avec glow violet
    const borderPulse = 0.6 + 0.4 * Math.sin(frame * 0.06)
    ctx.shadowColor = `rgba(168, 85, 247, ${borderPulse * 0.8})`
    ctx.shadowBlur = 20
    ctx.fillStyle = '#0a0018'
    ctx.fillRect(boxX, boxY, boxW, boxH)
    ctx.shadowBlur = 0

    // Bordure néon
    ctx.strokeStyle = `rgba(168, 85, 247, ${0.6 + 0.3 * borderPulse})`
    ctx.lineWidth = 2
    ctx.strokeRect(boxX, boxY, boxW, boxH)
    // Bordure intérieure cyan
    ctx.strokeStyle = `rgba(6, 182, 212, 0.25)`
    ctx.lineWidth = 1
    ctx.strokeRect(boxX + 4, boxY + 4, boxW - 8, boxH - 8)

    // Coins décoration
    ctx.fillStyle = '#a855f7'
    const cs = 6
    ctx.fillRect(boxX, boxY, cs, cs); ctx.fillRect(boxX + boxW - cs, boxY, cs, cs)
    ctx.fillRect(boxX, boxY + boxH - cs, cs, cs); ctx.fillRect(boxX + boxW - cs, boxY + boxH - cs, cs, cs)

    if (!this.quizResult) {
      // ── EN ATTENTE DE RÉPONSE ──────────────────────────────────────────

      // Badge QUESTION
      ctx.fillStyle = '#7c3aed'
      ctx.fillRect(boxX + 12, boxY + 10, 80, 16)
      ctx.font = '9px "Courier New", monospace'
      ctx.fillStyle = '#e9d5ff'
      ctx.textAlign = 'left'
      ctx.fillText('❓ QUESTION', boxX + 18, boxY + 22)

      // Question text (wrap simple)
      ctx.font = 'bold 13px "Courier New", monospace'
      ctx.fillStyle = '#ffffff'
      ctx.textAlign = 'center'
      const words = this.quiz.question.split(' ')
      let line = '', lineY = boxY + 46
      for (const word of words) {
        const test = line ? line + ' ' + word : word
        if (ctx.measureText(test).width > boxW - 32) {
          ctx.fillText(line, boxX + boxW / 2, lineY)
          line = word; lineY += 18
        } else { line = test }
      }
      if (line) ctx.fillText(line, boxX + boxW / 2, lineY)

      // Réponses
      const answerStartY = boxY + 90
      const answerH = 38
      const labels = ['A', 'B', 'C']
      for (let i = 0; i < 3; i++) {
        const ay = answerStartY + i * (answerH + 6)
        const ax = boxX + 12
        const aw = boxW - 24

        // Fond de la réponse
        ctx.fillStyle = 'rgba(90, 30, 130, 0.4)'
        ctx.fillRect(ax, ay, aw, answerH)
        ctx.strokeStyle = 'rgba(168, 85, 247, 0.5)'
        ctx.lineWidth = 1
        ctx.strokeRect(ax, ay, aw, answerH)

        // Label lettre
        ctx.fillStyle = '#a855f7'
        ctx.fillRect(ax, ay, 26, answerH)
        ctx.font = 'bold 12px "Courier New", monospace'
        ctx.fillStyle = '#ffffff'
        ctx.textAlign = 'center'
        ctx.fillText(labels[i], ax + 13, ay + answerH / 2 + 4)

        // Texte réponse
        ctx.font = '11px "Courier New", monospace'
        ctx.fillStyle = '#e9d5ff'
        ctx.textAlign = 'left'
        const txt = this.quiz.answers[i] || ''
        ctx.fillText(txt.length > 48 ? txt.slice(0, 48) + '…' : txt, ax + 32, ay + answerH / 2 + 4)
      }

      ctx.textAlign = 'left'

    } else {
      // ── AFFICHAGE DU RÉSULTAT ─────────────────────────────────────────

      const correct = this.quizResult === 'correct'
      const col = correct ? '#00ff88' : '#ff3060'
      const duration = this.quizResult === 'wrong' ? 210 : 120
      const fade = Math.max(0, 1 - this.quizTimer / (duration * 0.8))

      // Icône résultat
      ctx.font = `bold 36px "Courier New", monospace`
      ctx.textAlign = 'center'
      ctx.fillStyle = col
      ctx.fillText(correct ? '✓' : '✗', boxX + boxW / 2, boxY + boxH * 0.35)

      // Message
      ctx.font = 'bold 14px "Courier New", monospace'
      ctx.fillStyle = col
      ctx.fillText(correct ? 'BONNE RÉPONSE !' : 'MAUVAISE RÉPONSE', boxX + boxW / 2, boxY + boxH * 0.52)

      if (correct) {
        const bonus = this.quizStreak >= 3 ? '+750 PTS  ×STREAK' : '+500 PTS'
        ctx.font = '12px "Courier New", monospace'
        ctx.fillStyle = `rgba(0,255,136,${fade})`
        ctx.fillText(bonus, boxX + boxW / 2, boxY + boxH * 0.64)
      } else {
        ctx.font = '11px "Courier New", monospace'
        ctx.fillStyle = 'rgba(255,255,255,0.7)'
        const bon = this.quiz.answers[this.quiz.correctIndex] || ''
        ctx.fillText('Bonne réponse : ' + (bon.length > 38 ? bon.slice(0, 38) + '…' : bon), boxX + boxW / 2, boxY + boxH * 0.64)
      }

      // Explication
      ctx.font = '10px "Courier New", monospace'
      ctx.fillStyle = 'rgba(200,180,255,0.8)'
      ctx.fillText(this.quiz.explanation, boxX + boxW / 2, boxY + boxH * 0.80)

      ctx.textAlign = 'left'
    }
  }

  // ── HUD & PROMPTS ─────────────────────────────────────────────────────────

  private drawHUD(W: number, H: number) {
    const { ctx, score, speed } = this
    const displayScore = String(Math.floor(score / 8)).padStart(5, '0')
    const level = Math.floor((speed - 9) / 0.6)

    ctx.font = '13px "Courier New", monospace'
    ctx.fillStyle = 'rgba(255,100,100,0.55)'
    ctx.textAlign = 'right'
    ctx.fillText(`HTT// RUNNER  •  SCORE: ${displayScore}  •  LVL: ${level}`, W - 20, 28)
    ctx.textAlign = 'left'

    // Pouvoirs actifs — bas gauche
    let hudY = H - 16
    ctx.font = '12px "Courier New", monospace'
    if (this.hasShield) {
      const pulse = 0.6 + 0.4 * Math.sin(this.frameCount * 0.1)
      ctx.fillStyle = `rgba(6, 182, 212, ${pulse})`
      ctx.fillText('♥  SHIELD', 16, hudY)
      hudY -= 20
    }
    if (this.jetpackActive) {
      // Barre de carburant
      const barW = 80
      const fuelPct = this.jetpackFuel / 400
      const barColor = fuelPct > 0.4 ? '#ff8800' : '#ff2200'
      ctx.fillStyle = 'rgba(0,0,0,0.5)'
      ctx.fillRect(16, hudY - 12, barW, 10)
      ctx.fillStyle = barColor
      ctx.fillRect(16, hudY - 12, Math.floor(barW * fuelPct), 10)
      ctx.strokeStyle = 'rgba(255,140,0,0.6)'
      ctx.lineWidth = 1
      ctx.strokeRect(16, hudY - 12, barW, 10)
      ctx.fillStyle = 'rgba(255,200,100,0.9)'
      ctx.fillText('🚀 FUEL', 102, hudY - 3)
    }
  }

  private drawStartPrompt(W: number, H: number) {
    const { ctx, frameCount } = this
    const cx = W / 2
    const cy = H / 2

    // Halo derrière le titre
    const pulse = 0.5 + 0.5 * Math.sin(frameCount * 0.05)
    const grad = ctx.createRadialGradient(cx, cy - 30, 0, cx, cy - 30, 180)
    grad.addColorStop(0, `rgba(168, 85, 247, ${0.18 * pulse})`)
    grad.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = grad
    ctx.fillRect(cx - 180, cy - 110, 360, 160)

    // "Digital Quiz" — grand titre pixel retro
    const titleSize = Math.max(28, Math.min(52, W * 0.072))
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    // Ombre décalée cyan
    ctx.font = `bold ${titleSize}px "Courier New", monospace`
    ctx.fillStyle = `rgba(6, 182, 212, ${0.35 + 0.25 * pulse})`
    ctx.fillText('Digital Quiz', cx + 3, cy - 28 + 3)

    // Texte principal blanc/violet
    ctx.fillStyle = `rgba(255, 255, 255, ${0.85 + 0.15 * pulse})`
    ctx.fillText('Digital Quiz', cx, cy - 28)

    // Sous-ligne violette fine
    const tw = ctx.measureText('Digital Quiz').width
    ctx.strokeStyle = `rgba(168, 85, 247, ${0.5 + 0.4 * pulse})`
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(cx - tw / 2, cy - 28 + titleSize * 0.7)
    ctx.lineTo(cx + tw / 2, cy - 28 + titleSize * 0.7)
    ctx.stroke()

    // Clignotement "appuyer pour démarrer"
    if (Math.floor(frameCount / 30) % 2 === 0) {
      ctx.font = `${Math.max(11, Math.min(14, W * 0.018))}px "Courier New", monospace`
      ctx.fillStyle = 'rgba(200, 100, 255, 0.7)'
      ctx.fillText('[ ESPACE ]  ou  [ TAP ]  pour démarrer', cx, cy + 28)
    }

    ctx.textBaseline = 'alphabetic'
    ctx.textAlign = 'left'
  }

  private drawRestartPrompt(W: number, H: number) {
    const { ctx, frameCount, score } = this
    ctx.font = '14px "Courier New", monospace'
    ctx.fillStyle = 'rgba(255,100,100,0.8)'
    ctx.textAlign = 'center'
    ctx.fillText(`SCORE: ${String(Math.floor(score / 8)).padStart(5, '0')}`, W / 2, H * 0.80)
    if (Math.floor(frameCount / 35) % 2 === 0) {
      ctx.font = '13px "Courier New", monospace'
      ctx.fillStyle = 'rgba(200,100,255,0.6)'
      ctx.fillText('[ ESPACE ] ou [ TAP ] pour recommencer', W / 2, H * 0.88)
    }
    ctx.textAlign = 'left'
  }

  private drawJetpackParticles() {
    const { ctx } = this
    for (const p of this.jetpackParticles) {
      const alpha = p.life / 28
      ctx.fillStyle = p.color.replace(')', `,${alpha})`).replace('rgb', 'rgba')
      const size = Math.max(1, Math.floor(p.life / 6))
      ctx.fillRect(p.x - size / 2, p.y - size / 2, size, size)
    }
  }

  private drawJetpackOnPlayer() {
    const { ctx, player } = this
    const px = player.x, py = player.y
    const pulse = 0.5 + 0.5 * Math.sin(this.frameCount * 0.2)
    // Corps jetpack (sur le dos = côté gauche du perso)
    ctx.fillStyle = '#334155'
    ctx.fillRect(px - 7, py + 10, 6, 18)
    // Tuyaux
    ctx.fillStyle = '#1e293b'
    ctx.fillRect(px - 6, py + 12, 4, 6)
    ctx.fillRect(px - 6, py + 20, 4, 6)
    // Boutons indicateurs
    const fuelPct = this.jetpackFuel / 150
    ctx.fillStyle = fuelPct > 0.4 ? '#ff8800' : '#ff2200'
    ctx.fillRect(px - 5, py + 11, 2, 2)
    ctx.fillStyle = fuelPct > 0.7 ? '#00ff88' : '#1a3a2a'
    ctx.fillRect(px - 5, py + 15, 2, 2)
    // Flamme sortant du bas du jetpack
    const flameH = 4 + Math.floor(pulse * 5)
    ctx.fillStyle = `rgba(255, ${Math.floor(100 + pulse * 120)}, 0, 0.9)`
    ctx.fillRect(px - 6, py + 28, 4, flameH)
    ctx.fillStyle = `rgba(255, 220, 0, 0.7)`
    ctx.fillRect(px - 5, py + 28, 2, Math.floor(flameH * 0.6))
  }

  private drawPowerNotif(W: number, H: number) {
    if (!this.powerNotif) return
    this.powerNotif.timer--
    if (this.powerNotif.timer <= 0) { this.powerNotif = null; return }

    const t = this.powerNotif.timer
    const alpha = t > 20 ? 1 : t / 20
    const isShield = this.powerNotif.isShield
    const col = isShield ? `rgba(6, 182, 212, ${alpha})` : `rgba(255, 140, 0, ${alpha})`
    const shadow = isShield ? `rgba(6, 182, 212, ${alpha * 0.5})` : `rgba(255, 100, 0, ${alpha * 0.5})`

    const { ctx } = this
    const fontSize = Math.max(14, Math.min(20, W * 0.025))
    ctx.save()
    ctx.font = `bold ${fontSize}px "Courier New", monospace`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    // Ombre
    ctx.fillStyle = shadow
    ctx.fillText(this.powerNotif.text, W / 2 + 2, H * 0.22 + 2)
    // Texte
    ctx.fillStyle = col
    ctx.fillText(this.powerNotif.text, W / 2, H * 0.22)
    ctx.textBaseline = 'alphabetic'
    ctx.textAlign = 'left'
    ctx.restore()
  }

  private drawDeathParticles() {
    const { ctx, deathParticles } = this
    for (const p of deathParticles) {
      const alpha = p.life / 50
      ctx.fillStyle = `rgba(255,80,80,${alpha})`
      ctx.fillRect(p.x - 2, p.y - 2, 5, 5)
    }
  }
}
