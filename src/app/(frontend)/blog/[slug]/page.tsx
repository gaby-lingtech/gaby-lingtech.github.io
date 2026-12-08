import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getArticle, getArticles, getComments } from '@/lib/blog'
import { ArticleMeta, Cover } from '../editorial'
import { T } from '../reading'
import { CommentForm } from './comment-form'

export const dynamic = 'force-static'
export async function generateStaticParams() {
  return (await getArticles()).filter(article => article.slug).map(article => ({ slug: article.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const article = await getArticle((await params).slug)
  return article ? { title: `${article.title} · Blog de Gabriela Castelli`, description: article.summary } : {}
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = await getArticle(slug)
  if (!article) notFound()
  const comments = await getComments(article.id)
  const paragraphs = article.body.split(/\r?\n\s*\r?\n/).map(text => text.trim()).filter(Boolean)
  return (
    <div className="mx-auto max-w-[880px]">
      <nav aria-label="Blog" className="mb-5">
        <Link href="/blog" className="inline-flex min-h-11 items-center px-1 font-semibold text-[var(--secondary)] underline underline-offset-4"><T es="← Volver al blog" en="← Back to the blog" /></Link>
      </nav>
      <article className="border-2 border-[var(--rule)] bg-[var(--card)] shadow-[4px_4px_0_var(--rule)]">
        <header className="grid gap-4 p-5 sm:p-8">
          <ArticleMeta article={article} />
          <h1 lang="es" className="text-[clamp(2rem,5vw,3.35rem)] font-bold leading-[1.12] text-[var(--primary)]">{article.title}</h1>
          <p lang="es" className="max-w-[60ch] text-lg">{article.summary}</p>
        </header>
        <Cover image={article.image} wide />
        <div lang="es" className="article-text mx-auto max-w-[69ch] space-y-5 px-5 py-7 text-base sm:px-8 sm:py-9 sm:text-lg">
          {article.takeaway && <aside className="border-l-4 border-[var(--primary)] bg-[var(--surface)] px-4 py-3"><strong className="block text-[var(--primary)]">Idea clave</strong><p><mark>{article.takeaway}</mark></p></aside>}
          {paragraphs.map((paragraph, i) => <p className="whitespace-pre-line [overflow-wrap:anywhere]" key={i}>{paragraph}</p>)}
        </div>
      </article>
      <section id="comentarios" aria-labelledby="comments-title" className="mt-10">
        <h2 id="comments-title" className="mb-4 border-b-2 border-[var(--rule)] pb-3 text-2xl font-bold text-[var(--primary)]"><T es="Comentarios" en="Comments" /></h2>
        <CommentForm slug={slug} />
        <h3 className="mt-6 mb-3 text-lg font-bold"><T es="Conversación" en="Conversation" /></h3>
        {comments.length
          ? <ul className="grid gap-3">{comments.map(comment => (
            <li key={comment.id} className="border-2 border-[var(--rule)] bg-[var(--card)] p-4 [overflow-wrap:anywhere]">
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2"><strong>{comment.name}</strong><time className="text-sm" dateTime={comment.createdAt}>{comment.createdAt.slice(0, 10)}</time></div>
              <p className="whitespace-pre-wrap">{comment.message}</p>
            </li>
          ))}</ul>
          : <p><T es="Todavía no hay comentarios. Puedes iniciar la conversación." en="No comments yet. You can start the conversation." /></p>}
      </section>
    </div>
  )
}
