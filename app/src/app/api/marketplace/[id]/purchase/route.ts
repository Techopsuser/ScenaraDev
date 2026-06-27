import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getCurrentUser } from '@/lib/session'

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params

  const item = await db.marketplaceItem.findUnique({ where: { id } })
  if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  try {
    await db.purchase.create({ data: { itemId: id, userId: user.id, pricePaid: item.price } })
    await db.marketplaceItem.update({ where: { id }, data: { downloads: { increment: 1 } } })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Already purchased' }, { status: 409 })
  }
}
