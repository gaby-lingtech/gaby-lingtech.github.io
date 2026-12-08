import { APIError, type Access, type CollectionConfig } from 'payload'
import { categories } from '../lib/blog-categories'
import { invalidateBlog } from '../lib/blog-invalidation'

export const isBlogAdmin: Access = ({ req }) => req.user?.collection === 'admins'

export const Articles: CollectionConfig = {
  slug: 'articles',
  labels: { singular: 'Artículo', plural: 'Artículos' },
  admin: { group: 'Blog', useAsTitle: 'title', defaultColumns: ['title', 'category', 'featured', '_status', 'publishedAt'] },
  access: {
    read: ({ req }) => req.user?.collection === 'admins' ? true : { _status: { equals: 'published' } },
    create: isBlogAdmin,
    update: isBlogAdmin,
    delete: isBlogAdmin,
    readVersions: isBlogAdmin,
  },
  versions: { drafts: true },
  fields: [
    { name: 'title', label: 'Título', type: 'text', required: true, maxLength: 160 },
    { name: 'slug', type: 'slug', useAsSlug: 'title' },
    { name: 'summary', label: 'Resumen breve', type: 'textarea', required: true, maxLength: 350 },
    { name: 'image', label: 'Foto o ilustración', type: 'upload', relationTo: 'media', required: true, admin: { description: 'Sube una imagen y describe lo que muestra en su texto alternativo. Los archivos que subas aquí son públicos.' } },
    { name: 'category', label: 'Categoría', type: 'select', options: categories.map(({ label, value }) => ({ label, value })), required: true, admin: { position: 'sidebar' } },
    { name: 'featured', label: 'Mostrar en Destacados', type: 'checkbox', defaultValue: false, index: true, admin: { position: 'sidebar' } },
    { name: 'publishedAt', label: 'Fecha de publicación', type: 'date', index: true, admin: { position: 'sidebar', readOnly: true } },
    { name: 'body', label: 'Cuerpo del artículo', type: 'textarea', required: true, maxLength: 40000, admin: { description: 'Deja una línea en blanco entre párrafos. Usa frases cortas y una idea por párrafo.' } },
    { name: 'takeaway', label: 'Idea clave', type: 'textarea', maxLength: 400, admin: { description: 'Opcional. Resume la idea principal en una frase.' } },
  ],
  hooks: {
    beforeChange: [async ({ data, originalDoc, req }) => {
      if (data._status !== 'published') return data
      const image = data.image ?? originalDoc?.image
      const id = typeof image === 'object' && image ? image.id : image
      const media = id && await req.payload.findByID({ collection: 'media', id, depth: 0, disableErrors: true, overrideAccess: false, user: req.user, req })
      if (!media?.mimeType?.startsWith('image/') || !media.alt?.trim()) {
        throw new APIError('Elige una foto o ilustración con texto alternativo.', 400)
      }
      return { ...data, publishedAt: originalDoc?.publishedAt || new Date().toISOString() }
    }],
    afterChange: [async ({ doc, previousDoc }) => { await invalidateBlog(previousDoc?.slug, doc.slug); return doc }],
    afterDelete: [async ({ doc }) => { await invalidateBlog(doc.slug); return doc }],
  },
}
