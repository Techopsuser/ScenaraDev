'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, Lock, FileCheck, AlertTriangle, ScanLine, KeyRound, ScrollText, Eye, Activity, Zap, CheckCircle2 } from 'lucide-react'

export function EnterpriseView() {
  const features = [
    { icon: Lock, t: 'Private Knowledge Cloud', d: 'Isolated tenant with your own scenarios, solutions, and members.' },
    { icon: KeyRound, t: 'SSO & SAML', d: 'Connect Okta, Azure AD, Google Workspace in minutes.' },
    { icon: ScrollText, t: 'RBAC + Audit Logs', d: 'Granular roles with every action logged and exportable.' },
    { icon: FileCheck, t: 'Compliance Exports', d: 'SOC2, GDPR, HIPAA-ready data export pipelines.' },
    { icon: Eye, t: 'Org Intelligence', d: 'Trends, hotspots, and risk dashboards for your team.' },
    { icon: Activity, t: 'Anomaly Detection', d: 'ML-based detection of unusual access patterns.' },
    { icon: ScanLine, t: 'File Validation', d: 'Every upload scanned and validated before storage.' },
    { icon: Zap, t: 'Rate Limiting', d: 'API and per-user rate limits to protect availability.' },
  ]
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <span className="inline-block rounded-full border border-border bg-secondary/40 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-primary">Enterprise</span>
        <h1 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">Your organization's private intelligence.</h1>
        <p className="mt-3 text-muted-foreground">Secure, scalable, and compliance-ready — built for Fortune 500s and government agencies.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <motion.div key={f.t} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="sv-card sv-card-hover rounded-xl p-5">
            <div className="mb-3 grid h-10 w-10 place-items-center rounded-lg bg-primary/15 text-primary"><f.icon className="h-5 w-5" /></div>
            <h3 className="text-sm font-semibold text-foreground">{f.t}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{f.d}</p>
          </motion.div>
        ))}
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {[{ v: '2,400+', l: 'Enterprises' }, { v: '99.99%', l: 'Uptime SLA' }, { v: '< 5 min', l: 'MTTR target' }].map((s) => (
          <div key={s.l} className="sv-card rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-primary">{s.v}</div>
            <div className="mt-1 text-sm text-muted-foreground">{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function SecurityView() {
  const layers = [
    { icon: ShieldCheck, t: 'Authentication & Authorization', d: 'NextAuth credentials, JWT sessions, RBAC + ABAC, MFA-ready.' },
    { icon: Lock, t: 'Encryption', d: 'TLS in transit, encryption at rest, managed key rotation.' },
    { icon: ScanLine, t: 'File Validation', d: 'Type + size validation, virus-scan hooks, sandboxed processing.' },
    { icon: KeyRound, t: 'Session Protection', d: 'Short-lived JWTs, device tracking, session revocation.' },
    { icon: AlertTriangle, t: 'Threat Detection', d: 'Anomaly detection, rate limiting, brute-force protection.' },
    { icon: ScrollText, t: 'Audit Logs', d: 'Every privileged action logged, exportable, immutable.' },
    { icon: Eye, t: 'API Protection', d: 'CSRF tokens, XSS sanitization, SQL injection prevention.' },
    { icon: FileCheck, t: 'Compliance', d: 'SOC2-ready architecture, GDPR-ready data pipelines.' },
  ]
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <span className="inline-block rounded-full border border-border bg-secondary/40 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-primary">Security Center</span>
        <h1 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">Enterprise-grade security, by design.</h1>
        <p className="mt-3 text-muted-foreground">Defense in depth across every layer of the SCANARA platform.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {layers.map((l, i) => (
          <motion.div key={l.t} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="sv-card sv-card-hover rounded-xl p-5">
            <div className="mb-3 grid h-10 w-10 place-items-center rounded-lg bg-primary/15 text-primary"><l.icon className="h-5 w-5" /></div>
            <h3 className="text-sm font-semibold text-foreground">{l.t}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{l.d}</p>
          </motion.div>
        ))}
      </div>
      <div className="mt-10 sv-card rounded-2xl p-6">
        <h3 className="mb-4 text-sm font-semibold text-foreground">Security Posture</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[{ l: 'Security Score', v: 'A+', c: '#10b981' }, { l: 'Open Vulnerabilities', v: '0', c: '#10b981' }, { l: 'Compliance Status', v: 'SOC2 Ready', c: '#00B8FF' }, { l: 'Last Audit', v: '2 days ago', c: '#FFAB00' }].map((s) => (
            <div key={s.l} className="rounded-lg border border-border bg-background/40 p-4 text-center">
              <div className="text-2xl font-bold" style={{ color: s.c }}>{s.v}</div>
              <div className="mt-1 text-xs text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
