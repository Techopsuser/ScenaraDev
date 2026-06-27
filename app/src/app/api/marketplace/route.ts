import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getCurrentUser } from '@/lib/session'

export async function GET() {
  const items = await db.marketplaceItem.findMany({
    orderBy: { downloads: 'desc' },
    include: { seller: { select: { name: true, image: true } } },
  })
  return NextResponse.json({ items })
}

export async function POST(req: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json()
  const { title, description, category, price, content } = body
  if (!title?.trim()) return NextResponse.json({ error: 'Title required' }, { status: 400 })
  const item = await db.marketplaceItem.create({
    data: { title, description, category: category || 'template', price: price || 0, content: content || '', sellerId: user.id },
  })
  return NextResponse.json({ item })
}
