'use client'

import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { UserAvatar } from './user-avatar'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { useAuth } from '@/hooks/use-auth'
import { toast } from 'sonner'
import { timeAgo } from '@/lib/utils-game'
import { ThumbsUp, Send, Loader2 } from 'lucide-react'

// ───────── Types ─────────
export interface CommentData {
  id: string
  content: string
  createdAt: string
  parentId: string | null
  author: { id: string; name: string | null; image: string | null }
  replies?: CommentData[]
}

// Derive a clean @handle from a display name (e.g. "Alex Chen" → "@alexchen").
function handleFromName(name: string | null | undefined): string {
  if (!name) return '@engineer'
  const h = '@' + name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 16)
  return h || '@engineer'
}

// Build a tree from a flat comment list using parentId.
// Supports unlimited nesting depth.
export function buildCommentTree(comments: CommentData[]): CommentData[] {
  const map = new Map<string, CommentData>()
  const roots: CommentData[] = []
  // First pass: clone each comment and attach an empty replies array.
  comments.forEach((c) => map.set(c.id, { ...c, replies: [] }))
  // Second pass: wire up parent → child relationships.
  comments.forEach((c) => {
    const node = map.get(c.id)!
    if (c.parentId && map.has(c.parentId)) {
      map.get(c.parentId)!.replies!.push(node)
    } else {
      roots.push(node)
    }
  })
  return roots
}

// ───────── CommentThread (recursive) ─────────
// Renders a single comment with its avatar, @handle, content, thumbs-up +
// reply actions, and recursively renders nested replies with YouTube-style
// connector lines (drawn via .ct-branch / .ct-stem CSS in globals.css).
export function CommentThread({
  comment,
  scenarioId,
  depth = 0,
}: {
  comment: CommentData
  scenarioId: string
  depth?: number
}) {
  const { user } = useAuth()
  const qc = useQueryClient()
  const [replying, setReplying] = useState(false)
  const [replyText, setReplyText] = useState('')

  const isReply = depth > 0

  const replyMut = useMutation({
    mutationFn: async () => {
      return fetch(`/api/scenarios/${scenarioId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: replyText, parentId: comment.id }),
      }).then((r) => r.json())
    },
    onSuccess: () => {
      setReplyText('')
      setReplying(false)
      qc.invalidateQueries({ queryKey: ['scenario', scenarioId] })
      toast.success('Reply posted')
    },
    onError: () => toast.error('Reply failed'),
  })

  const replies = comment.replies || []

  return (
    <div className={isReply ? 'ct-reply' : 'ct-row'}>
      {/* Connector branch (only for replies) — curved line from parent */}
      {isReply && <span className="ct-branch" aria-hidden="true" />}
      {/* Vertical stem continuation (only for non-last replies) */}
      {isReply && <span className="ct-stem" aria-hidden="true" />}

      {/* Comment row: avatar + content column */}
      <div className="flex gap-3">
        <div className="ct-avatar shrink-0">
          <UserAvatar name={comment.author.name} image={comment.author.image} size={36} />
        </div>
        <div className="min-w-0 flex-1">
          {/* Author row: @handle · name · timestamp */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="font-semibold text-foreground">{handleFromName(comment.author.name)}</span>
            <span className="text-muted-foreground/60">·</span>
            <span className="text-muted-foreground">{comment.author.name}</span>
            <span className="text-muted-foreground/60">·</span>
            <span className="text-muted-foreground">{timeAgo(comment.createdAt)}</span>
          </div>

          {/* Comment text */}
          <p className="mt-1 text-sm leading-relaxed text-foreground/80">{comment.content}</p>

          {/* Action row: thumbs up + reply */}
          <div className="mt-1.5 flex items-center gap-1 text-xs text-muted-foreground">
            <button className="flex items-center gap-1 rounded-md px-1.5 py-1 transition hover:bg-secondary/60 hover:text-foreground">
              <ThumbsUp className="h-3 w-3" />
            </button>
            {user && (
              <button
                onClick={() => setReplying(!replying)}
                className="rounded-md px-2 py-1 font-medium transition hover:bg-secondary/60 hover:text-foreground"
              >
                Reply
              </button>
            )}
          </div>

          {/* Inline reply composer */}
          {replying && user && (
            <div className="mt-3 flex gap-2.5">
              <UserAvatar name={user.name} image={user.image} level={user.level} size={28} />
              <div className="flex-1 space-y-2">
                <Textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={`Reply to ${handleFromName(comment.author.name)}…`}
                  className="resize-none border-border bg-background/60 text-sm"
                  rows={2}
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) replyMut.mutate()
                  }}
                />
                <div className="flex justify-end gap-2">
                  <Button size="sm" variant="ghost" onClick={() => { setReplying(false); setReplyText('') }}>
                    Cancel
                  </Button>
                  <Button
                    size="sm"
                    disabled={!replyText.trim() || replyMut.isPending}
                    onClick={() => replyMut.mutate()}
                    className="gap-1.5 bg-primary hover:bg-primary/90"
                  >
                    {replyMut.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                    Reply
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Recursive replies */}
          {replies.length > 0 && (
            <div className="mt-4 space-y-4">
              {replies.map((reply) => (
                <CommentThread key={reply.id} comment={reply} scenarioId={scenarioId} depth={depth + 1} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
