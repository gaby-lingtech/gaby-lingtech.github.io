import { revalidatePath, revalidateTag } from 'next/cache'

export async function invalidateBlog(...slugs: unknown[]) {
  try {
    revalidateTag('blog:articles', { expire: 0 })
    for (const slug of new Set(slugs)) {
      if (typeof slug === 'string' && slug) {
        revalidateTag(`blog:article:${slug}`, { expire: 0 })
        revalidatePath(`/blog/${slug}`)
      }
    }
    revalidatePath('/blog')
  } catch (error) {
    // CLI operations do not have a Next request or cache store.
    if (!(error instanceof Error) || !error.message.includes('static generation store missing')) throw error
  }
}

export function invalidateComments() {
  try {
    revalidateTag('blog:comments', { expire: 0 })
  } catch (error) {
    if (!(error instanceof Error) || !error.message.includes('static generation store missing')) throw error
  }
}
