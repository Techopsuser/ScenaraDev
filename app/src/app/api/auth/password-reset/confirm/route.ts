import { NextResponse } from 'next/server'
import { z } from 'zod'
import { resetPasswordWithToken } from '@/lib/password-reset'

const schema = z.object({
  token: z.string().min(10),
  password: z.string().min(6).max(100),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Token and a valid password (min 6 chars) are required' }, { status: 400 })
    }
    const result = await resetPasswordWithToken(parsed.data.token, parsed.data.password)
    if (!result.ok) {
      return NextResponse.json({ error: result.reason }, { status: 400 })
    }
    return NextResponse.json({ ok: true, message: 'Your password has been reset. You can now sign in.' })
  } catch (e: any) {
    console.error('[password-reset/confirm]', e)
    return NextResponse.json({ error: 'Password reset failed' }, { status: 500 })
  }
}
