import { unstable_cache } from 'next/cache'
import type { Article } from '@/payload-types'
import { findBySlug, getPayloadClient } from './payload'

export const getArticles = unstable_cache(async () => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'articles', overrideAccess: false, draft: false, depth: 1, pagination: false, sort: '-publishedAt',
    select: { title: true, slug: true, summary: true, image: true, category: true, featured: true, publishedAt: true, createdAt: true },
  })
  return docs
}, ['blog:list'], { tags: ['blog:articles'] })

export const getArticle = (slug: string) => unstable_cache(
  () => findBySlug('articles', slug, { depth: 1 }),
  ['blog:detail', slug],
  { tags: ['blog:articles', `blog:article:${slug}`] },
)()

export const getComments = (id: Article['id']) => unstable_cache(async () => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'comments', overrideAccess: false, depth: 0, limit: 100, sort: '-createdAt',
    where: { article: { equals: id } },
    select: { name: true, message: true, createdAt: true },
  })
  return docs
}, ['blog:comments', String(id)], { tags: ['blog:comments'] })()
