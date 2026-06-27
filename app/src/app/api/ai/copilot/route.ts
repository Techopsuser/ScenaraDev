import { NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/session'
import { copilotChat } from '@/lib/ai'

export async function POST(req: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { messages, context } = await req.json()
  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json({ error: 'Messages required' }, { status: 400 })
  }

  const reply = await copilotChat(messages, context || '')
  return NextResponse.json({ reply })
}
