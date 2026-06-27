import { randomBytes } from 'crypto'
import { db } from './db'
import { hashPassword } from './auth-utils'

// In-memory password reset token store. Tokens are single-use, expire after
// 15 minutes, and scoped to an email address. This keeps the feature fully
// functional without a schema migration; in production these would live in a
// dedicated PasswordResetToken table or Redis.

interface ResetRecord {
  token: string
  email: string
  expiresAt: number
  used: boolean
}

const store = new Map<string, ResetRecord>()

const FIFTEEN_MINUTES = 15 * 60 * 1000

export function createResetToken(email: string): string {
  // Invalidate any prior tokens for this email.
  for (const [k, v] of store.entries()) {
    if (v.email === email) store.delete(k)
  }
  const token = randomBytes(32).toString('hex')
  store.set(token, { token, email: email.toLowerCase(), expiresAt: Date.now() + FIFTEEN_MINUTES, used: false })
  return token
}

export function consumeResetToken(token: string): { ok: true; email: string } | { ok: false; reason: 'invalid' | 'expired' | 'used' } {
  const rec = store.get(token)
  if (!rec) return { ok: false, reason: 'invalid' }
  if (rec.used) return { ok: false, reason: 'used' }
  if (Date.now() > rec.expiresAt) {
    store.delete(token)
    return { ok: false, reason: 'expired' }
  }
  rec.used = true
  // Keep it briefly so a duplicate request is rejected, then clean up.
  setTimeout(() => store.delete(token), 60_000)
  return { ok: true, email: rec.email }
}

export function isTokenValid(token: string): boolean {
  const rec = store.get(token)
  return !!rec && !rec.used && Date.now() <= rec.expiresAt
}

export async function resetPasswordWithToken(token: string, newPassword: string): Promise<{ ok: true } | { ok: false; reason: string }> {
  const consume = consumeResetToken(token)
  if (!consume.ok) {
    return { ok: false, reason: consume.reason === 'expired' ? 'This reset link has expired' : 'This reset link is invalid' }
  }
  if (newPassword.length < 6) {
    return { ok: false, reason: 'Password must be at least 6 characters' }
  }
  const user = await db.user.findUnique({ where: { email: consume.email } })
  if (!user) {
    return { ok: false, reason: 'No account found for this email' }
  }
  const passwordHash = await hashPassword(newPassword)
  await db.user.update({ where: { id: user.id }, data: { passwordHash } })
  await db.activity.create({
    data: { userId: user.id, type: 'login', detail: 'Password reset', xpAwarded: 0 },
  }).catch(() => {})
  return { ok: true }
}
