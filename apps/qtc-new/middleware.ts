import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'

const allowedRoutes = createRouteMatcher(['/', '/(api|trpc)(.*)', '/claim', '/sign-in', '/sign-up', '/sso-callback'])
export default function middleware(req: NextRequest, ev: any) {
  try {
    const { pathname } = req.nextUrl
    // Skip middleware logic for `/api` routes
    if (pathname.startsWith('/api')) {
      return clerkMiddleware()(req, ev)
    }

    // workaround to redirect wrong routes to homepage since `not-found.tsx` doesn't work on vercel
    if (!allowedRoutes(req)) {
      return NextResponse.redirect(new URL('/', req.url), 308)
    }

    return clerkMiddleware()(req, ev)
  } catch (e) {
    return NextResponse.next()
  }
}
export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
}
