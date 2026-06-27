import type { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import GitHubProvider from 'next-auth/providers/github'
import GoogleProvider from 'next-auth/providers/google'
import AzureADProvider from 'next-auth/providers/azure-ad'
import { db } from './db'
import { verifyPassword } from './auth-utils'

// Build the providers list dynamically. Credentials is always available.
// OAuth providers (GitHub / Google / Microsoft) are only registered when their
// client id + secret env vars are present, so the app runs cleanly with or
// without OAuth configured.
const providers: NextAuthOptions['providers'] = [
  CredentialsProvider({
    name: 'Credentials',
    credentials: {
      email: { label: 'Email', type: 'email' },
      password: { label: 'Password', type: 'password' },
    },
    async authorize(credentials) {
      if (!credentials?.email || !credentials?.password) return null
      const user = await db.user.findUnique({
        where: { email: credentials.email.toLowerCase() },
      })
      if (!user || !user.passwordHash) return null
      const ok = await verifyPassword(credentials.password, user.passwordHash)
      if (!ok) return null
      return { id: user.id, email: user.email, name: user.name ?? undefined, image: user.image ?? undefined }
    },
  }),
]

if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
  providers.push(
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
  )
}

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  )
}

if (
  process.env.AZURE_AD_CLIENT_ID &&
  process.env.AZURE_AD_CLIENT_SECRET &&
  process.env.AZURE_AD_TENANT_ID
) {
  providers.push(
    AzureADProvider({
      clientId: process.env.AZURE_AD_CLIENT_ID,
      clientSecret: process.env.AZURE_AD_CLIENT_SECRET,
      tenantId: process.env.AZURE_AD_TENANT_ID,
    }),
  )
}

export const authOptions: NextAuthOptions = {
  session: { strategy: 'jwt' },
  pages: { signIn: '/' },
  providers,
  callbacks: {
    async jwt({ token, user, account }) {
      // Credentials login — user.id is already the DB id.
      if (user) {
        token.id = user.id
      }
      // OAuth login — find-or-create a local SCANARA user by email so the rest
      // of the platform (which keys off the DB user id) works seamlessly.
      if (account?.provider && account.provider !== 'credentials' && user?.email) {
        const email = user.email.toLowerCase()
        let dbUser = await db.user.findUnique({ where: { email } })
        if (!dbUser) {
          dbUser = await db.user.create({
            data: {
              email,
              name: user.name ?? 'New Engineer',
              image: user.image ?? null,
              // OAuth users authenticate via their provider — no local password.
              passwordHash: '',
            },
          })
        }
        token.id = dbUser.id
      }
      return token
    },
    async session({ session, token }) {
      if (session.user && token.id) {
        ;(session.user as any).id = token.id
      }
      return session
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
}

// Helper for the client to discover which OAuth providers are configured,
// so the login page can show the right buttons (and friendly toasts otherwise).
export const configuredOAuthProviders = {
  github: !!(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET),
  google: !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET),
  microsoft: !!(
    process.env.AZURE_AD_CLIENT_ID &&
    process.env.AZURE_AD_CLIENT_SECRET &&
    process.env.AZURE_AD_TENANT_ID
  ),
}
