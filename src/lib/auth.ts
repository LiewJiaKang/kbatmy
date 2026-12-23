import { betterAuth } from 'better-auth'
import { prismaAdapter } from 'better-auth/adapters/prisma'
import { prisma } from './../db'
import { tanstackStartCookies } from 'better-auth/tanstack-start'

const authHostname = process.env.BETTER_AUTH_URL
  ? new URL(process.env.BETTER_AUTH_URL).hostname
  : undefined

const baseUrl = new URL(process.env.BASE_DOMAIN!)

const dashboardUrl = new URL(baseUrl)
dashboardUrl.hostname = `dashboard.${baseUrl.hostname}`

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  database: prismaAdapter(prisma, {
    provider: 'postgresql',
  }),
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  trustedOrigins: [baseUrl.origin, dashboardUrl.origin],
  plugins: [tanstackStartCookies()],
  advanced: {
    crossSubDomainCookies: {
      enabled: true,
      ...(authHostname
        ? {
            domain:
              authHostname === 'localhost' ||
              authHostname.endsWith('.localhost')
                ? 'localhost'
                : authHostname,
          }
        : {}),
    },
  },
})
