import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
  useRouteError,
} from 'react-router'
import LanguageProvider from '../src/i18n/LanguageProvider'
import { getLocaleRoute } from '../src/i18n/localeRouting'
import LoadingScreen from '../src/components/LoadingScreen'
import stylesheetUrl from '../src/index.css?url'

const fontStylesheet = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@700&family=Cormorant+Garamond:wght@700&family=Playfair+Display:wght@400;500;600;700&family=Raleway:wght@400;500;600;700&family=El+Messiri:wght@400;500;600;700&family=Tajawal:wght@400;500;700&display=swap'

export function links() {
  return [
    { rel: 'icon', type: 'image/jpeg', href: '/images/leela-logo.jpeg' },
    { rel: 'preload', as: 'image', href: '/images/leela-logo.jpeg' },
    { rel: 'preload', as: 'image', href: '/images/loading-pencil-background.webp', fetchPriority: 'high' },
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
    { rel: 'preload', as: 'style', href: fontStylesheet },
    { rel: 'stylesheet', href: fontStylesheet },
    { rel: 'stylesheet', href: stylesheetUrl },
  ]
}

export function Layout({ children }) {
  const { pathname } = useLocation()
  const { language } = getLocaleRoute(pathname)

  return (
    <html lang={language} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#003C35" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

function Root() {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <LanguageProvider>
      <Outlet />
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>
    </LanguageProvider>
  )
}

export function ErrorBoundary() {
  const error = useRouteError()
  const status = isRouteErrorResponse(error) ? error.status : 500
  const title = status === 404 ? 'Page not found' : 'Something went wrong'

  return (
    <main className="page-main">
      <article className="content-page">
        <h1>{title}</h1>
        <p className="content-page-description">
          {status === 404
            ? 'The requested page could not be found.'
            : 'Please try again later.'}
        </p>
      </article>
    </main>
  )
}

export default Root
