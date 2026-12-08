import type { CollectionConfig } from 'payload'

import { createFolderField, createTagField } from 'payload'
import { invalidateBlog } from '../lib/blog-invalidation'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    createFolderField({ relationTo: 'folders' }),
    createTagField({ relationTo: 'tags' }),
  ],
  upload: {
    modifyResponseHeaders: ({ headers }) => {
      headers.set('Cache-Control', 'public, max-age=300, s-maxage=300')
      return headers
    },
  },
  hooks: {
    afterChange: [async ({ doc }) => { await invalidateBlog(); return doc }],
    afterDelete: [async ({ doc }) => { await invalidateBlog(); return doc }],
  },
}
