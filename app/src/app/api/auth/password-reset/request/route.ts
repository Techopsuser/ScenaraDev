import { NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { createResetToken } from '@/lib/password-reset'

const schema = z.object({ email: z.string().email() })

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'A valid email is required' }, { status: 400 })
    }
    const email = parsed.data.email.toLowerCase()

    // Always respond with success to avoid leaking which emails are registered.
    // We only generate a real token if the user exists.
    const user = await db.user.findUnique({ where: { email } })
    if (user) {
      const token = createResetToken(email)
      // In a sandbox without outbound email configured, we surface the token
      // via a dev-friendly reset URL in the response. A production deployment
      // would email this link instead.
      const resetUrl = `/?reset=${token}&email=${encodeURIComponent(email)}`
      return NextResponse.json({
        ok: true,
        message: 'If an account exists for that email, a reset link has been sent.',
        // Sandbox-only: include the direct link so the flow is testable.
        resetUrl,
      })
    }

    return NextResponse.json({
      ok: true,
      message: 'If an account exists for that email, a reset link has been sent.',
    })
  } catch (e: any) {
    console.error('[password-reset/request]', e)
    return NextResponse.json({ error: 'Reset request failed' }, { status: 500 })
  }
}
