import { APIError, type CollectionConfig } from 'payload'
import { invalidateComments } from '../lib/blog-invalidation'
import { isBlogAdmin } from './Articles'

const readOnlyForPublic = { create: ({ req }: { req: { user?: { collection?: string } | null } }) => req.user?.collection === 'admins', update: ({ req }: { req: { user?: { collection?: string } | null } }) => req.user?.collection === 'admins' }

export const Comments: CollectionConfig = {
  slug: 'comments',
  labels: { singular: 'Comentario', plural: 'Comentarios' },
  admin: { group: 'Blog', useAsTitle: 'name', defaultColumns: ['name', 'article', 'visible', 'createdAt'] },
  access: {
    create: ({ req }) => req.user?.collection === 'admins' || req.context?.fromBlogCommentForm === true,
    read: ({ req }) => req.user?.collection === 'admins' ? true : { visible: { equals: true } },
    update: isBlogAdmin,
    delete: isBlogAdmin,
  },
  fields: [
    { name: 'article', label: 'Artículo', type: 'relationship', relationTo: 'articles', required: true, index: true, maxDepth: 0, filterOptions: { _status: { equals: 'published' } } },
    { name: 'name', label: 'Nombre visible', type: 'text', required: true, maxLength: 60 },
    { name: 'message', label: 'Comentario', type: 'textarea', required: true, maxLength: 1600 },
    { name: 'visible', label: 'Visible en el blog', type: 'checkbox', index: true, defaultValue: true, access: readOnlyForPublic },
  ],
  hooks: {
    beforeValidate: [({ data }) => data && ({
      ...data,
      name: typeof data.name === 'string' ? data.name.trim() : data.name,
      message: typeof data.message === 'string' ? data.message.trim() : data.message,
    })],
    beforeChange: [async ({ data, originalDoc, req, operation }) => {
      if (operation === 'update' && data.article === undefined) return data
      const article = data.article ?? originalDoc?.article
      const result = await req.payload.find({
        collection: 'articles', req, user: req.user, overrideAccess: false, depth: 0, limit: 1, draft: false,
        where: { id: { equals: article }, _status: { equals: 'published' } },
      })
      if (!result.docs.length) throw new APIError('Solo se puede comentar en artículos publicados.', 400)
      if (operation === 'create' && req.context?.fromBlogCommentForm) data.visible = true
      return data
    }],
    afterChange: [({ doc }) => { invalidateComments(); return doc }],
    afterDelete: [({ doc }) => { invalidateComments(); return doc }],
  },
}
