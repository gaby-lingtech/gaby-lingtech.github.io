import type { Metadata } from 'next'
import { getArticles } from '@/lib/blog'
import { ArticleArchive, Featured, PaperArt } from './editorial'
import { T } from './reading'

export const metadata: Metadata = {
  title: 'Blog · Gabriela Castelli',
  description: 'Artículos sobre comunicación clara, accesibilidad, lectura fácil y trabajo digital.',
}

export default async function BlogPage() {
  const articles = await getArticles()
  return (
    <>
      <header className="grid gap-5 border-2 border-[var(--rule)] bg-[var(--card)] p-5 shadow-[4px_4px_0_var(--rule)] sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.55fr)] md:items-center">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[var(--secondary)]"><T es="Neuroworkers · Blog personal" en="Neuroworkers · Personal blog" /></p>
          <h1 className="mb-4 text-[clamp(2rem,5vw,3.6rem)] font-bold leading-[1.1] tracking-tight text-[var(--primary)]">Blog · Gabriela Castelli</h1>
          <p className="max-w-[58ch] text-base sm:text-lg">
            <mark><T es="Un espacio personal y gratuito" en="A free, personal space" /></mark>
            <T es=" para hablar de comunicación clara, accesibilidad, lectura fácil y trabajo digital." en=" about clear communication, accessibility, easy reading and digital work. Articles are written in Spanish." />
          </p>
          <nav aria-label="Blog" className="mt-5 flex flex-wrap gap-3">
            <a href="/" className="inline-flex min-h-11 items-center border-2 border-[var(--rule)] bg-[var(--card)] px-3 py-2 text-sm font-semibold shadow-[2px_2px_0_var(--rule)] hover:bg-[var(--surface)]"><T es="← Volver al inicio" en="← Back to home" /></a>
            <a href="#articulos" className="inline-flex min-h-11 items-center border-2 border-[var(--secondary)] bg-[var(--secondary)] px-3 py-2 text-sm font-semibold text-[var(--on-action)] shadow-[2px_2px_0_var(--rule)]"><T es="Ver todos los artículos ↓" en="Browse articles ↓" /></a>
          </nav>
        </div>
        <div className="hidden overflow-hidden border-2 border-[var(--rule)] bg-[var(--surface)] text-[var(--primary)] md:block"><PaperArt className="block w-full" /></div>
      </header>
      <Featured articles={articles.filter(article => article.featured)} />
      <ArticleArchive articles={articles} />
    </>
  )
}
