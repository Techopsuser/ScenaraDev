import { NextResponse } from 'next/server'
import { configuredOAuthProviders } from '@/lib/auth'

// Returns which OAuth providers are currently configured on the server.
// The login page uses this to decide whether to render each "Continue with X"
// button, and to show a friendly toast when a provider is not yet configured.
export async function GET() {
  return NextResponse.json({ providers: configuredOAuthProviders })
}
