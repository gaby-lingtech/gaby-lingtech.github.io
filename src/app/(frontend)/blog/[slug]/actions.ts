'use server'

import { headers } from 'next/headers'
import { findBySlug, getPayloadClient } from '@/lib/payload'

export async function publishComment(slug: string, form: FormData) {
  const name = form.get('name')
  const message = form.get('message')
  if (typeof name !== 'string' || !name.trim() || name.trim().length > 60) return { ok: false, code: 'name' } as const
  if (typeof message !== 'string' || !message.trim() || message.trim().length > 1600) return { ok: false, code: 'message' } as const
  if (form.get('website') || typeof slug !== 'string' || !slug || slug.length > 220) return { ok: false, code: 'failed' } as const
  try {
    const article = await findBySlug('articles', slug, { depth: 0 })
    if (!article) return { ok: false, code: 'missing' } as const
    const payload = await getPayloadClient()
    const { user } = await payload.auth({ headers: await headers() })
    await payload.create({
      collection: 'comments', overrideAccess: false, user, depth: 0,
      context: { fromBlogCommentForm: true },
      data: { article: article.id, name: name.trim(), message: message.trim() },
    })
    return { ok: true } as const
  } catch {
    return { ok: false, code: 'failed' } as const
  }
}
