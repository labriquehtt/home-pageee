import type { Hitbox } from './types'

// AABB collision with a small inset margin for forgiving gameplay
export function overlaps(a: Hitbox, b: Hitbox): boolean {
  const margin = 5
  return (
    a.x + margin < b.x + b.w - margin &&
    a.x + a.w - margin > b.x + margin &&
    a.y + margin < b.y + b.h - margin &&
    a.y + a.h - margin > b.y + margin
  )
}
