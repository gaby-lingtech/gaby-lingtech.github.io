import Link from 'next/link'
import { T } from './reading'

export default function BlogNotFound() {
  return <section className="border-2 border-[var(--rule)] p-6">
    <h1 className="mb-4 text-3xl font-bold text-[var(--primary)]"><T es="No encontramos este artículo" en="Article not found" /></h1>
    <Link href="/blog" className="inline-flex min-h-11 items-center text-[var(--secondary)] underline"><T es="← Volver al blog" en="← Back to the blog" /></Link>
  </section>
}
