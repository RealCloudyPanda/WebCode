/** In-memory sliding-window rate limiter. */
export class RateLimiter {
  private hits = new Map<string, number[]>()
  private expires = new Map<string, number>()
  private nextSweep = 0

  /** Records a hit; returns false when the key is over `limit` within `windowMs`. */
  hit(key: string, limit: number, windowMs: number, now: number = Date.now()): boolean {
    this.sweep(now)
    this.expires.set(key, now + windowMs)
    const recent = (this.hits.get(key) ?? []).filter(t => t > now - windowMs)
    if (recent.length >= limit) {
      this.hits.set(key, recent)
      return false
    }
    recent.push(now)
    this.hits.set(key, recent)
    return true
  }

  /** Number of keys currently remembered. */
  get size(): number {
    return this.hits.size
  }

  /** At most once a minute, drop keys (IP addresses) whose window has passed. */
  private sweep(now: number): void {
    if (now < this.nextSweep) return
    this.nextSweep = now + 60_000
    for (const [key, at] of this.expires) {
      if (at > now) continue
      this.expires.delete(key)
      this.hits.delete(key)
    }
  }
}
