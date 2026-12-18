
import { createClient } from '@sanity/client'

export const sanityClient = createClient({
  projectId: '8ivjybd7',
  dataset: 'production',
  apiVersion: '2025-01-01',
  useCdn: false,
})
