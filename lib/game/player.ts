import type { Hitbox } from './types'

const GRAVITY = 0.75
const JUMP_FORCE = -11

export class Player {
  x: number
  y: number
  readonly w = 20
  readonly h = 36
  private vy = 0
  isJumping = false
  private frameCount = 0
  private groundY: number

  get hitbox(): Hitbox {
    return { x: this.x, y: this.y, w: this.w, h: this.h }
  }

  constructor(groundY: number) {
    this.groundY = groundY
    this.x = 120
    this.y = groundY - this.h
  }

  jump() {
    if (!this.isJumping) {
      this.vy = JUMP_FORCE
      this.isJumping = true
    }
  }

  thrust() {
    // Poussée jetpack — pas de vérification isJumping, vitesse plafonnée
    this.vy = Math.max(this.vy - 10, -14)
    this.isJumping = true
  }

  update(dt = 1) {
    this.frameCount++
    this.vy += GRAVITY * dt
    this.y += this.vy * dt

    if (this.y >= this.groundY - this.h) {
      this.y = this.groundY - this.h
      this.vy = 0
      this.isJumping = false
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    const { x, y, w, frameCount, isJumping } = this
    const leg = Math.floor(frameCount / 7) % 2
    const eyePulse = Math.floor(frameCount / 20) % 2 === 0

    // Shadow
    ctx.fillStyle = 'rgba(255,255,255,0.08)'
    ctx.ellipse(x + w / 2, this.groundY + 2, w * 0.6, 4, 0, 0, Math.PI * 2)
    ctx.fill()

    // ── JAMBES (pantalon violet sombre) ──────────────────────────────────
    ctx.fillStyle = '#2e1065'
    if (!isJumping) {
      if (leg === 0) {
        ctx.fillRect(x + 3, y + 28, 6, 9)
        ctx.fillRect(x + 11, y + 28, 6, 5)
      } else {
        ctx.fillRect(x + 3, y + 28, 6, 5)
        ctx.fillRect(x + 11, y + 28, 6, 9)
      }
    } else {
      ctx.fillRect(x + 2, y + 28, 7, 5)
      ctx.fillRect(x + 11, y + 28, 7, 5)
    }
    // Bottes rouges
    ctx.fillStyle = '#991b1b'
    if (!isJumping) {
      if (leg === 0) {
        ctx.fillRect(x + 2, y + 35, 8, 4)   // avant
        ctx.fillRect(x + 10, y + 31, 7, 3)  // arrière
      } else {
        ctx.fillRect(x + 10, y + 35, 8, 4)
        ctx.fillRect(x + 2, y + 31, 7, 3)
      }
    } else {
      ctx.fillRect(x + 2, y + 31, 7, 3)
      ctx.fillRect(x + 11, y + 31, 7, 3)
    }
    // Reflet rouge vif sur botte avant
    ctx.fillStyle = '#ef4444'
    if (!isJumping) {
      const bx = leg === 0 ? x + 2 : x + 10
      ctx.fillRect(bx, y + 35, 4, 1)
    }

    // ── BRAS (manteau violet) ─────────────────────────────────────────────
    ctx.fillStyle = '#1e0a2e'
    if (!isJumping) {
      if (leg === 0) {
        ctx.fillRect(x - 3, y + 14, 5, 8)
        ctx.fillRect(x + w - 2, y + 12, 5, 8)
      } else {
        ctx.fillRect(x - 3, y + 12, 5, 8)
        ctx.fillRect(x + w - 2, y + 14, 5, 8)
      }
    } else {
      ctx.fillRect(x - 3, y + 9, 5, 9)
      ctx.fillRect(x + w - 2, y + 9, 5, 9)
    }
    // Manchettes rouges
    ctx.fillStyle = '#dc2626'
    if (!isJumping) {
      if (leg === 0) {
        ctx.fillRect(x - 3, y + 20, 5, 2)
        ctx.fillRect(x + w - 2, y + 18, 5, 2)
      } else {
        ctx.fillRect(x - 3, y + 18, 5, 2)
        ctx.fillRect(x + w - 2, y + 20, 5, 2)
      }
    } else {
      ctx.fillRect(x - 3, y + 16, 5, 2)
      ctx.fillRect(x + w - 2, y + 16, 5, 2)
    }

    // ── TORSE (manteau sombre, col blanc, boutons rouges) ─────────────────
    ctx.fillStyle = '#1e0a2e'
    ctx.fillRect(x + 3, y + 13, 14, 15)
    // Revers / col blanc
    ctx.fillStyle = '#f1f5f9'
    ctx.fillRect(x + 7, y + 13, 6, 6)
    // Boutons rouges
    ctx.fillStyle = '#ef4444'
    ctx.fillRect(x + 9, y + 20, 2, 2)
    ctx.fillRect(x + 9, y + 24, 2, 2)
    // Liseré épaulettes violet vif
    ctx.fillStyle = '#7c3aed'
    ctx.fillRect(x + 3, y + 13, 14, 2)

    // ── TÊTE (blanc légèrement rosé) ──────────────────────────────────────
    ctx.fillStyle = '#f8f0ff'
    ctx.fillRect(x + 2, y, 16, 13)

    // Yeux rouges lumineux
    ctx.fillStyle = eyePulse ? '#ef4444' : '#dc2626'
    ctx.fillRect(x + 5, y + 3, 4, 4)
    ctx.fillRect(x + 11, y + 3, 4, 4)
    // Pupilles blanches
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(x + 6, y + 4, 2, 2)
    ctx.fillRect(x + 12, y + 4, 2, 2)
    // Petite bouche (trait rouge)
    ctx.fillStyle = '#dc2626'
    ctx.fillRect(x + 7, y + 9, 6, 1)

    // ── CHAPEAU (haut-de-forme violet / rouge) ────────────────────────────
    // Bord du chapeau
    ctx.fillStyle = '#3b0764'
    ctx.fillRect(x, y - 4, w, 3)
    // Couronne
    ctx.fillStyle = '#2e0854'
    ctx.fillRect(x + 3, y - 12, 14, 9)
    // Bande rouge
    ctx.fillStyle = '#dc2626'
    ctx.fillRect(x + 3, y - 5, 14, 2)
    // Reflet violet clair sur le côté gauche
    ctx.fillStyle = '#7c3aed'
    ctx.fillRect(x + 3, y - 12, 2, 9)
  }
}
