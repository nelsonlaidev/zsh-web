import * as z from 'zod'

export const publicEnv = z
  .object({
    VITE_SITE_URL: z.url(),
    VITE_UMAMI_URL: z.preprocess((value) => (value === '' ? undefined : value), z.url().optional()),
    VITE_UMAMI_WEBSITE_ID: z.preprocess((value) => (value === '' ? undefined : value), z.uuid().optional()),
  })
  .parse(import.meta.env)
