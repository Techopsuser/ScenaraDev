import { NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { hashPassword } from '@/lib/auth-utils'
import { levelFromXp } from '@/lib/utils-game'

const schema = z.object({
  name: z.string().min(2).max(60),
  email: z.string().email().toLowerCase(),
  password: z.string().min(6).max(100),
  title: z.string().optional(),
  company: z.string().optional(),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input', details: parsed.error.flatten() }, { status: 400 })
    }
    const { name, email, password, title, company } = parsed.data

    const existing = await db.user.findUnique({ where: { email } })
    if (existing) {
      return NextResponse.json({ error: 'An account with this email already exists' }, { status: 409 })
    }

    const passwordHash = await hashPassword(password)
    const user = await db.user.create({
      data: {
        email,
        name,
        passwordHash,
        title: title || null,
        company: company || null,
        plan: 'free',
        role: 'member',
      },
    })

    // award first-signup achievement via activity
    await db.activity.create({
      data: { userId: user.id, type: 'login', detail: 'Account created', xpAwarded: 20 },
    })

    return NextResponse.json({
      id: user.id,
      email: user.email,
      name: user.name,
    })
  } catch (e: any) {
    console.error('[register]', e)
    return NextResponse.json({ error: 'Registration failed' }, { status: 500 })
  }
}
