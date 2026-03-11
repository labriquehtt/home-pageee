import type { DecorType, Hitbox } from './types'

export class DecorEntity {
  x: number
  y: number
  w: number
  h: number
  type: DecorType
  collidable: boolean
  private speed: number
  private frameRef: () => number

  get hitbox(): Hitbox {
    return { x: this.x, y: this.y, w: this.w, h: this.h }
  }

  get isOffScreen(): boolean {
    return this.x + this.w < -60
  }

  constructor(
    type: DecorType,
    x: number,
    groundY: number,
    speed: number,
    getFrame: () => number
  ) {
    this.type = type
    this.speed = speed
    this.frameRef = getFrame
    this.collidable = type !== 'cloud' && type !== 'screen' && type !== 'portal' && type !== 'ruins'

    switch (type) {
      case 'server':
        this.w = 28; this.h = 54
        this.x = x; this.y = groundY - this.h
        break
      case 'antenna':
        this.w = 12; this.h = 76
        this.x = x; this.y = groundY - this.h
        break
      case 'cable':
        this.w = 48; this.h = 12
        this.x = x; this.y = groundY - this.h
        break
      case 'screen':
        this.w = 44; this.h = 32
        this.x = x; this.y = groundY - 130 - Math.random() * 40
        break
      case 'cloud':
        this.w = 90; this.h = 28
        this.x = x; this.y = groundY * 0.1 + Math.random() * (groundY * 0.35)
        break
      case 'portal':
        this.w = 36; this.h = 90
        this.x = x; this.y = groundY - this.h
        break
      case 'ruins':
        this.w = 60 + Math.floor(Math.random() * 60)
        this.h = 40 + Math.floor(Math.random() * 60)
        this.x = x
        this.y = groundY - this.h
        break
    }
  }

  update(dt = 1) {
    this.x -= this.speed * dt
  }

  draw(ctx: CanvasRenderingContext2D) {
    switch (this.type) {
      case 'server':   return this.drawServer(ctx)
      case 'antenna':  return this.drawAntenna(ctx)
      case 'cable':    return this.drawCable(ctx)
      case 'screen':   return this.drawScreen(ctx)
      case 'cloud':    return this.drawCloud(ctx)
      case 'portal':   return this.drawPortal(ctx)
      case 'ruins':    return this.drawRuins(ctx)
    }
  }

  private drawServer(ctx: CanvasRenderingContext2D) {
    const { x, y, w, h } = this
    ctx.fillStyle = '#1e293b'
    ctx.fillRect(x, y, w, h)
    ctx.fillStyle = '#334155'
    for (let i = 4; i < h - 4; i += 10) ctx.fillRect(x + 2, y + i, w - 4, 6)
    const frame = this.frameRef()
    for (let i = 4; i < h - 4; i += 10) {
      const on = Math.floor((frame + i * 3) / 20) % 3 !== 0
      ctx.fillStyle = on ? '#00ff88' : '#1e3a2a'
      ctx.fillRect(x + w - 7, y + i + 2, 3, 3)
    }
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 1
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1)
    ctx.fillStyle = '#64748b'; ctx.fillRect(x + 4, y + 1, w - 8, 3)
  }

  private drawAntenna(ctx: CanvasRenderingContext2D) {
    const { x, y, w, h } = this
    const cx = x + w / 2
    ctx.fillStyle = '#94a3b8'; ctx.fillRect(cx - 2, y + 18, 4, h - 18)
    ctx.fillStyle = '#64748b'; ctx.fillRect(x, y + h - 6, w, 6)
    ctx.fillStyle = '#e2e8f0'
    ctx.fillRect(cx - 4, y + 8, 8, 12); ctx.fillRect(cx - 2, y, 4, 10)
    const frame = this.frameRef()
    ctx.fillStyle = Math.floor(frame / 30) % 2 === 0 ? '#ef4444' : '#450a0a'
    ctx.fillRect(cx - 2, y - 2, 4, 4)
    const t = (frame % 120) / 120
    const alpha = t < 0.5 ? t * 2 : (1 - t) * 2
    ctx.strokeStyle = `rgba(56, 189, 248, ${alpha * 0.6})`; ctx.lineWidth = 1
    for (const r of [14, 22, 30]) {
      ctx.beginPath(); ctx.arc(cx, y + 2, r, -Math.PI * 0.75, -Math.PI * 0.25); ctx.stroke()
    }
  }

  private drawCable(ctx: CanvasRenderingContext2D) {
    const { x, y, w, h } = this
    ctx.fillStyle = '#0f172a'; ctx.fillRect(x, y, w, h)
    ctx.fillStyle = '#1e293b'; ctx.fillRect(x + 2, y + 2, w - 4, 3)
    ctx.fillStyle = '#334155'; ctx.fillRect(x + 2, y + 7, w - 4, 2)
    ctx.fillStyle = '#475569'
    ctx.fillRect(x - 3, y - 5, 8, 5); ctx.fillRect(x + w - 5, y - 5, 8, 5)
  }

  private drawScreen(ctx: CanvasRenderingContext2D) {
    const { x, y, w, h } = this
    const frame = this.frameRef()
    ctx.fillStyle = '#0f172a'; ctx.fillRect(x, y, w, h)
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 2; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1)
    ctx.fillStyle = 'rgba(0, 255, 136, 0.04)'; ctx.fillRect(x + 2, y + 2, w - 4, h - 4)
    ctx.fillStyle = '#00ff88'
    const lines = [22, 14, 28, 18, 24, 10, 20]
    for (let i = 0; i < lines.length; i++) {
      if (((frame + i * 8) % 80) < 70) ctx.fillRect(x + 4, y + 4 + i * 4, lines[i], 2)
    }
    if (Math.floor(frame / 25) % 2 === 0) ctx.fillRect(x + 4, y + 4 + lines.length * 4, 5, 2)
    ctx.fillStyle = '#334155'
    ctx.fillRect(x + w / 2 - 2, y + h, 4, 8); ctx.fillRect(x + w / 2 - 9, y + h + 7, 18, 3)
  }

  private drawCloud(ctx: CanvasRenderingContext2D) {
    const { x, y, w, h } = this
    ctx.fillStyle = 'rgba(148, 163, 184, 0.08)'
    ctx.fillRect(x + 12, y, w - 24, h); ctx.fillRect(x, y + 8, w, h - 14); ctx.fillRect(x + 20, y - 8, w - 40, 10)
    ctx.fillStyle = 'rgba(56, 189, 248, 0.3)'
    const bits = [0, 1, 0, 1, 1, 0, 0, 1]
    for (let i = 0; i < bits.length; i++) {
      if (bits[i]) ctx.fillRect(x + 8 + i * 10, y + 10, 4, 4)
    }
  }

  // ── PORTAIL ──────────────────────────────────────────────────────────────
  private drawPortal(ctx: CanvasRenderingContext2D) {
    const { x, y, w, h } = this
    const frame = this.frameRef()
    const cx = x + w / 2
    const cy = y + h / 2

    // Pulse glow behind portal
    const pulse = 0.5 + 0.5 * Math.sin(frame * 0.08)
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * 1.2)
    grad.addColorStop(0, `rgba(168, 85, 247, ${0.25 * pulse})`)
    grad.addColorStop(0.5, `rgba(6, 182, 212, ${0.12 * pulse})`)
    grad.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = grad
    ctx.fillRect(x - 20, y - 20, w + 40, h + 40)

    // Inner portal fill
    ctx.fillStyle = `rgba(10, 0, 30, 0.85)`
    ctx.fillRect(x + 4, y + 4, w - 8, h - 8)

    // Animated border (4 sides, offset by frame)
    const bOffset = (frame * 2) % ((w + h) * 2)
    const perimeter = (w + h) * 2
    const dashLen = 12
    ctx.strokeStyle = `rgba(168, 85, 247, ${0.6 + 0.4 * pulse})`
    ctx.lineWidth = 2
    ctx.setLineDash([dashLen, dashLen])
    ctx.lineDashOffset = -bOffset
    ctx.strokeRect(x + 2, y + 2, w - 4, h - 4)
    ctx.setLineDash([])

    // Outer neon border
    ctx.strokeStyle = `rgba(6, 182, 212, ${0.4 + 0.3 * pulse})`
    ctx.lineWidth = 1
    ctx.strokeRect(x, y, w, h)

    // Corner pixels (pixel art corners)
    ctx.fillStyle = '#a855f7'
    const corners = [[x, y], [x + w - 4, y], [x, y + h - 4], [x + w - 4, y + h - 4]]
    for (const [cx2, cy2] of corners) ctx.fillRect(cx2, cy2, 4, 4)

    // Center "?" with flicker
    const flicker = Math.floor(frame / 8) % 5 !== 0
    if (flicker) {
      ctx.font = `bold ${Math.floor(28 + pulse * 6)}px "Courier New", monospace`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      // Shadow
      ctx.fillStyle = `rgba(6, 182, 212, 0.4)`
      ctx.fillText('?', cx + 2, cy + 2)
      // Main
      ctx.fillStyle = `rgba(255, 255, 255, ${0.7 + 0.3 * pulse})`
      ctx.fillText('?', cx, cy)
      ctx.textBaseline = 'alphabetic'
      ctx.textAlign = 'left'
    }

    // Orbiting particles
    for (let i = 0; i < 4; i++) {
      const angle = (frame * 0.04) + (i / 4) * Math.PI * 2
      const orbitX = cx + Math.cos(angle) * (w * 0.7)
      const orbitY = cy + Math.sin(angle) * (h * 0.45)
      const pAlpha = 0.4 + 0.6 * Math.abs(Math.sin(angle))
      ctx.fillStyle = i % 2 === 0
        ? `rgba(168, 85, 247, ${pAlpha})`
        : `rgba(6, 182, 212, ${pAlpha})`
      ctx.fillRect(orbitX - 2, orbitY - 2, 4, 4)
    }
  }

  // ── RUINES (remplace cloud en couche de fond) ─────────────────────────────
  private drawRuins(ctx: CanvasRenderingContext2D) {
    const { x, y, w, h } = this
    const frame = this.frameRef()

    // Main building silhouette
    ctx.fillStyle = '#160820'
    ctx.fillRect(x, y, w, h)

    // Crumbled top edge (pixel art jagged)
    ctx.fillStyle = '#0a0010'
    const jagSize = 6
    for (let i = 0; i < w; i += jagSize) {
      const notchH = Math.floor(((x + i) * 13 + 7) % 12)
      ctx.fillRect(x + i, y, jagSize, notchH)
    }

    // Windows (broken / dark)
    ctx.fillStyle = '#0d0118'
    for (let col = 0; col < 3; col++) {
      for (let row = 0; row < 3; row++) {
        const wx = x + 6 + col * (w / 3 - 2)
        const wy = y + 8 + row * 14
        if (wy + 8 < y + h - 4) {
          ctx.fillRect(wx, wy, 8, 8)
          // Occasional red glow in window
          const glowChance = ((wx * 7 + wy * 3) % 11)
          if (glowChance < 3) {
            const flicker = Math.floor((frame + wx) / 40) % 3 !== 0
            if (flicker) {
              ctx.fillStyle = 'rgba(200, 20, 20, 0.3)'
              ctx.fillRect(wx, wy, 8, 8)
              ctx.fillStyle = '#0d0118'
            }
          }
        }
      }
    }

    // Exposed circuit lines on wall
    ctx.strokeStyle = 'rgba(80, 20, 100, 0.4)'
    ctx.lineWidth = 1
    ctx.setLineDash([3, 5])
    ctx.beginPath()
    ctx.moveTo(x + w * 0.3, y + h * 0.2)
    ctx.lineTo(x + w * 0.3, y + h * 0.7)
    ctx.lineTo(x + w * 0.7, y + h * 0.7)
    ctx.stroke()
    ctx.setLineDash([])

    // Hanging cable pixel art
    ctx.fillStyle = 'rgba(120, 60, 180, 0.5)'
    for (let i = 0; i < 4; i++) {
      ctx.fillRect(x + 10 + i * 12, y - 5, 1, 5 + (i % 3) * 3)
    }
  }
}
