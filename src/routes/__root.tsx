import type { AnyRouteMatch } from '@tanstack/react-router'

import geistMonoFont from '@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2?url'
import interFont from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { createRootRoute, HeadContent, Scripts } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'

import { ENV } from '@/env'
import { MY_NAME, SITE_DESCRIPTION, SITE_TITLE, SITE_URL, TWITTER_USER_ID, TWITTER_USERNAME } from '@/lib/site'
import appCss from '@/styles/index.css?url'

export const Route = createRootRoute({
  head: () => {
    const scripts: AnyRouteMatch['scripts'] = []

    if (import.meta.env.PROD && ENV.UMAMI_URL && ENV.UMAMI_WEBSITE_ID) {
      const umamiScript = {
        src: `${ENV.UMAMI_URL}/script.js`,
        defer: true,
        'data-website-id': ENV.UMAMI_WEBSITE_ID,
        'data-exclude-search': 'true',
      }

      scripts.push(umamiScript)
    }

    return {
      meta: [
        { charSet: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { title: SITE_TITLE },
        { name: 'description', content: SITE_DESCRIPTION },
        { name: 'creator', content: TWITTER_USERNAME },
        { name: 'author', content: MY_NAME },
        { name: 'theme-color', content: '#000000' },
        { name: 'robots', content: 'index, follow' },
        { name: 'googlebot', content: 'index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1' },
        { property: 'og:title', content: SITE_TITLE },
        { property: 'og:description', content: SITE_DESCRIPTION },
        { property: 'og:url', content: SITE_URL },
        { property: 'og:site_name', content: SITE_TITLE },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'en_US' },
        { property: 'og:image', content: new URL('/og-image.png', SITE_URL).href },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: SITE_DESCRIPTION },
        { property: 'og:image:type', content: 'image/png' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: `@${TWITTER_USERNAME}` },
        { name: 'twitter:site:id', content: TWITTER_USER_ID },
        { name: 'twitter:creator', content: `@${TWITTER_USERNAME}` },
        { name: 'twitter:creator:id', content: TWITTER_USER_ID },
      ],
      links: [
        { rel: 'stylesheet', href: appCss },
        { rel: 'canonical', href: SITE_URL },
        { rel: 'author', href: 'https://nelsonlai.dev' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg', sizes: 'any' },
        { rel: 'icon', type: 'image/png', href: '/favicon-16x16.png', sizes: '16x16' },
        { rel: 'icon', type: 'image/png', href: '/favicon-32x32.png', sizes: '32x32' },
        { rel: 'apple-touch-icon', type: 'image/png', href: '/apple-touch-icon.png', sizes: '180x180' },
        { rel: 'preload', as: 'font', href: geistMonoFont, type: 'font/woff2', crossOrigin: 'anonymous' },
        { rel: 'preload', as: 'font', href: interFont, type: 'font/woff2', crossOrigin: 'anonymous' },
      ],
      scripts,
    }
  },
  shellComponent: RootDocument,
})

type RootDocumentProps = {
  children: React.ReactNode
}

function RootDocument(props: RootDocumentProps) {
  const { children } = props

  return (
    <html lang='en-US'>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <TanStackDevtools plugins={[{ name: 'TanStack Router', render: <TanStackRouterDevtoolsPanel /> }]} />
        <Scripts />
      </body>
    </html>
  )
}
