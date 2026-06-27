'use client'

import { Logo } from './logo'
import { TECH_REGISTRY } from '@/lib/tech-registry'
import { TechLogo } from './tech-logo'
import { Github, Twitter, Linkedin, Mail } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-2">
            <Logo size="sm" />
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              The world's first Real-Time Technology Intelligence Network. Share real-world scenarios. Learn from the global engineering community.
            </p>
            <div className="mt-4 flex gap-3">
              {[Github, Twitter, Linkedin, Mail].map((Icon, i) => (
                <a key={i} href="#" className="grid h-8 w-8 place-items-center rounded-md border border-border text-muted-foreground transition hover:border-primary/50 hover:text-primary">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Platform" links={['Intelligence Center', 'Technology Universe', 'Knowledge Graph', 'AI Copilot', 'Marketplace']} />
          <FooterCol title="Solutions" links={['Enterprise', 'Government', 'Startups', 'Security Teams', 'DevOps Teams']} />
          <FooterCol title="Company" links={['About', 'Careers', 'Blog', 'Security', 'Contact']} />
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-border pt-6">
          <span className="mr-2 text-xs uppercase tracking-wide text-muted-foreground">Powered by</span>
          {TECH_REGISTRY.slice(0, 14).map((t) => (
            <TechLogo key={t.slug} slug={t.slug} color={t.color} size={18} className="opacity-60 transition hover:opacity-100" />
          ))}
          <span className="ml-auto text-xs text-muted-foreground">© {new Date().getFullYear()} SCANARA · SOC2 Ready · GDPR Ready</span>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-foreground">{title}</h4>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="text-sm text-muted-foreground transition hover:text-primary">{l}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}
