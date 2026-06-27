import { getServerSession } from 'next-auth'
import { authOptions } from './auth'
import { db } from './db'

export async function getCurrentUser() {
  const session = await getServerSession(authOptions)
  const id = (session?.user as any)?.id
  if (!id) return null
  const user = await db.user.findUnique({ where: { id } })
  return user
}

export async function requireUser() {
  const user = await getCurrentUser()
  if (!user) throw new Error('Unauthorized')
  return user
}
