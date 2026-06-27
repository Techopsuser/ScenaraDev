'use client'

import ReactMarkdown from 'react-markdown'
import { cn } from '@/lib/utils'

export function Markdown({ content, className }: { content: string; className?: string }) {
  return (
    <div className={cn('prose prose-sm max-w-none', className)}>
      <ReactMarkdown
        components={{
          h1: ({ children }) => <h1 className="mt-6 mb-3 text-2xl font-bold text-foreground first:mt-0">{children}</h1>,
          h2: ({ children }) => <h2 className="mt-6 mb-3 text-xl font-bold text-foreground first:mt-0">{children}</h2>,
          h3: ({ children }) => <h3 className="mt-5 mb-2 text-lg font-semibold text-foreground">{children}</h3>,
          p: ({ children }) => <p className="my-3 leading-relaxed text-foreground/80">{children}</p>,
          ul: ({ children }) => <ul className="my-3 ml-5 list-disc space-y-1.5 text-foreground/80">{children}</ul>,
          ol: ({ children }) => <ol className="my-3 ml-5 list-decimal space-y-1.5 text-foreground/80">{children}</ol>,
          li: ({ children }) => <li className="leading-relaxed">{children}</li>,
          strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
          code: ({ children, className }) => {
            const isBlock = className?.includes('language-')
            if (isBlock) {
              return (
                <pre className="sv-code my-4 overflow-x-auto rounded-lg border border-border p-4 text-[13px] leading-relaxed">
                  <code className="font-mono">{children}</code>
                </pre>
              )
            }
            return <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[0.85em] text-primary">{children}</code>
          },
          pre: ({ children }) => <>{children}</>,
          blockquote: ({ children }) => (
            <blockquote className="my-4 border-l-2 border-primary/50 pl-4 text-foreground/70 italic">{children}</blockquote>
          ),
          a: ({ children, href }) => <a href={href} target="_blank" rel="noreferrer" className="text-primary underline underline-offset-2 hover:text-primary/80">{children}</a>,
          table: ({ children }) => <div className="my-4 overflow-x-auto"><table className="w-full border-collapse text-sm">{children}</table></div>,
          th: ({ children }) => <th className="border border-border bg-secondary px-3 py-2 text-left font-semibold text-foreground">{children}</th>,
          td: ({ children }) => <td className="border border-border px-3 py-2 text-foreground/80">{children}</td>,
          hr: () => <hr className="my-6 border-border" />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
