'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import type { Article } from '@/payload-types'
import { categories } from '@/lib/blog-categories'
import { T, useBlogLanguage, button, panel } from './reading'

export type ArticleCard = Pick<Article, 'id' | 'title' | 'slug' | 'summary' | 'image' | 'category' | 'featured' | 'publishedAt' | 'createdAt'>

export function PaperArt({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 360 190" className={className} fill="none">
      <defs><pattern id="editorial-dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="currentColor" opacity=".38" /></pattern></defs>
      <path d="M0 0h360v190H0z" fill="url(#editorial-dots)" />
      <path d="M56 151h250m-230 12h207" stroke="var(--rule)" strokeWidth="2" />
      <path d="M237 48l47-22 36 92-50 21z" fill="var(--secondary)" stroke="var(--rule)" strokeWidth="3" />
      <path d="M73 45h172v101H73z" fill="var(--primary)" stroke="var(--rule)" strokeWidth="3" />
      <path d="M64 36h172v101H64z" fill="var(--card)" stroke="var(--rule)" strokeWidth="3" />
      <path d="M78 51h144m-144 14h144m-70 17h70m-70 12h70m-70 12h70m-70 12h53" stroke="var(--rule)" strokeWidth="3" />
      <path d="M78 79h61v43H78z" fill="var(--surface)" stroke="var(--rule)" strokeWidth="3" />
      <path d="m87 115 13-14 7 7 10-15 13 22" stroke="var(--primary)" strokeWidth="3" />
      <path d="M253 151l4-25 52-56 15 14-53 56z" fill="var(--surface)" stroke="var(--rule)" strokeWidth="3" />
      <path d="m257 126 14 14m31-62 15 14M36 79v20m-10-10h20m278-54v20m-10-10h20" stroke="var(--rule)" strokeWidth="3" />
    </svg>
  )
}

export function Cover({ image, wide = false, eager = false }: { image: Article['image']; wide?: boolean; eager?: boolean }) {
  const media = typeof image === 'object' ? image : null
  const url = media?.url
  const [failedUrl, setFailedUrl] = useState<string>()
  return (
    <div className={`relative isolate overflow-hidden bg-[var(--surface)] ${wide ? 'aspect-[2/1] max-h-[420px]' : 'aspect-[16/10]'}`}>
      {url && failedUrl !== url
        ? <Image src={url} lang="es" alt={media?.alt || ''} fill loading={wide || eager ? 'eager' : 'lazy'} sizes={wide ? '(max-width: 900px) 100vw, 880px' : '(max-width: 1023px) 100vw, 560px'} className="object-cover" onError={() => setFailedUrl(url)} />
        : <div className="grid h-full place-items-center px-3"><span className="relative z-10 border-2 border-[var(--rule)] bg-[var(--card)] px-3 py-1 text-center text-sm font-semibold"><T es="Ilustración no disponible" en="Illustration unavailable" /></span></div>}
    </div>
  )
}

export function ArticleMeta({ article }: { article: ArticleCard }) {
  const lang = useBlogLanguage()
  const category = categories.find(item => item.value === article.category)
  const date = article.publishedAt || article.createdAt
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
      <span className="border border-[var(--rule)] bg-[var(--surface)] px-2 py-0.5 font-semibold">{category?.[lang === 'en' ? 'en' : 'label']}</span>
      <time dateTime={date}>{new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date))}</time>
    </div>
  )
}

function Card({ article, main = false, compact = false }: { article: ArticleCard; main?: boolean; compact?: boolean }) {
  return (
    <article className={`${panel} flex h-full min-w-0 flex-col ${compact ? 'sm:grid sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]' : ''}`}>
      <div className={`${compact ? 'sm:grid sm:content-center sm:border-r-2 sm:border-b-0' : ''} border-b-2 border-[var(--rule)] bg-[var(--surface)]`}>
        <Cover image={article.image} eager={main || compact} />
      </div>
      <div className={`flex flex-1 flex-col items-start gap-3 ${main ? 'p-5 sm:p-6' : 'p-4'}`}>
        <ArticleMeta article={article} />
        <h3 lang="es" className={`break-words font-bold leading-[1.25] text-[var(--primary)] ${main ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>{article.title}</h3>
        <p lang="es" className="mb-1">{article.summary}</p>
        <Link href={`/blog/${article.slug}`} aria-describedby={`title-${main ? 'lead' : compact ? 'side' : 'list'}-${article.slug}`} className={`${button} mt-auto border-[var(--secondary)]! text-[var(--secondary)]!`}>
          <T es="Leer artículo →" en="Read article →" />
          <span className="sr-only" id={`title-${main ? 'lead' : compact ? 'side' : 'list'}-${article.slug}`} lang="es">{article.title}</span>
        </Link>
      </div>
    </article>
  )
}

export function Featured({ articles }: { articles: ArticleCard[] }) {
  return (
    <section aria-labelledby="featured-heading" className="mt-9">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-y-2 border-[var(--rule)] py-3">
        <h2 id="featured-heading" className="text-2xl font-bold text-[var(--primary)] sm:text-3xl"><span aria-hidden="true" className="mr-3 text-[var(--secondary)]">✦</span><T es="En portada" en="Featured stories" /></h2>
        <span className="text-sm font-semibold uppercase tracking-wider text-[var(--secondary)]"><T es="Selección editorial" en="Editor’s picks" /></span>
      </div>
      {articles.length ? (
        <div className={`grid gap-5 ${articles.length > 1 ? 'lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]' : 'max-w-3xl'}`}>
          <Card article={articles[0]} main />
          {articles.length > 1 && <div className="grid gap-5">{articles.slice(1, 3).map(article => <Card key={article.id} article={article} compact />)}</div>}
        </div>
      ) : <p className={`${panel} p-5`}><T es="Por ahora no hay artículos destacados." en="There are no featured articles yet." /></p>}
    </section>
  )
}

export function ArticleArchive({ articles }: { articles: ArticleCard[] }) {
  const lang = useBlogLanguage()
  const [filter, setFilter] = useState('all')
  const listed = filter === 'all' ? articles : articles.filter(article => article.category === filter)
  return (
    <section id="articulos" aria-labelledby="archive-heading" className="mt-10 scroll-mt-6">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b-2 border-[var(--rule)] pb-3">
        <h2 id="archive-heading" className="text-2xl font-bold text-[var(--primary)] sm:text-3xl"><T es="Todos los artículos" en="All articles" /></h2>
        <label className="flex flex-wrap items-center gap-2 text-sm font-semibold">
          <T es="Categoría" en="Category" />
          <select className={button} value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="all">{lang === 'es' ? 'Todas' : 'All topics'}</option>
            {categories.map(cat => <option key={cat.value} value={cat.value}>{lang === 'es' ? cat.label : cat.en}</option>)}
          </select>
        </label>
      </div>
      <p role="status" className="mb-4 text-sm">{lang === 'es' ? `${listed.length} ${listed.length === 1 ? 'artículo' : 'artículos'}` : `${listed.length} ${listed.length === 1 ? 'article' : 'articles'}`}</p>
      {listed.length
        ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{listed.map(article => <Card key={article.id} article={article} />)}</div>
        : <p className={`${panel} p-5`}><T es="No hay artículos para mostrar en esta categoría." en="There are no articles to show in this category." /></p>}
    </section>
  )
}
