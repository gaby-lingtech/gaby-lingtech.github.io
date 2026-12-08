'use client'

import { useRouter } from 'next/navigation'
import { useRef, useState, useTransition, type FormEvent } from 'react'
import { button, T, useBlogLanguage } from '../reading'
import { publishComment } from './actions'

const feedback = {
  name: ['Escribe un nombre de hasta 60 caracteres.', 'Enter a name of up to 60 characters.'],
  message: ['Escribe un comentario de hasta 1600 caracteres.', 'Enter a comment of up to 1600 characters.'],
  missing: ['Este artículo ya no está disponible.', 'This article is no longer available.'],
  failed: ['No pudimos publicar el comentario. Puedes intentarlo de nuevo.', 'We couldn’t publish the comment. Please try again.'],
  success: ['Tu comentario se publicó.', 'Your comment was published.'],
} as const

export function CommentForm({ slug }: { slug: string }) {
  const lang = useBlogLanguage()
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const [status, setStatus] = useState<keyof typeof feedback>()
  const name = useRef<HTMLInputElement>(null)
  const message = useRef<HTMLTextAreaElement>(null)
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const form = event.currentTarget
    const data = new FormData(form)
    setStatus(undefined)
    startTransition(async () => {
      try {
        const result = await publishComment(slug, data)
        if (result.ok) {
          form.reset()
          setStatus('success')
          router.refresh()
        } else {
          setStatus(result.code)
          if (result.code === 'name') name.current?.focus()
          if (result.code === 'message') message.current?.focus()
        }
      } catch { setStatus('failed') }
    })
  }
  const field = 'mt-1 block min-h-11 w-full border-2 border-[var(--rule)] bg-[var(--card)] px-3 py-2 text-base'
  return (
    <form onSubmit={submit} aria-busy={pending} className="grid gap-4 border-2 border-[var(--rule)] bg-[var(--surface)] p-4 sm:p-6">
      <div>
        <h3 className="text-xl font-bold text-[var(--primary)]"><T es="Escribe un comentario" en="Write a comment" /></h3>
        <p className="mt-1"><T es="No necesitas una cuenta. Tu nombre y tu comentario serán públicos. No compartas información privada." en="No account needed. Your name and comment will be public. Don’t share private information." /></p>
      </div>
      <label className="font-semibold"><T es="Nombre o seudónimo (obligatorio)" en="Name or nickname (required)" />
        <input ref={name} type="text" name="name" required maxLength={60} autoComplete="nickname" aria-invalid={status === 'name' || undefined} aria-describedby={status === 'name' ? 'comment-error' : undefined} className={field} />
      </label>
      <label className="font-semibold"><T es="Comentario (obligatorio)" en="Comment (required)" />
        <textarea ref={message} name="message" required rows={5} maxLength={1600} aria-invalid={status === 'message' || undefined} aria-describedby={status === 'message' ? 'comment-limit comment-error' : 'comment-limit'} className={field} />
      </label>
      <p id="comment-limit" className="-mt-2 text-sm"><T es="Máximo: 1600 caracteres." en="Maximum: 1600 characters." /></p>
      <div hidden><label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button disabled={pending} type="submit" className={`${button} justify-self-start border-[var(--secondary)]! bg-[var(--secondary)]! text-[var(--on-action)]! disabled:cursor-wait`}>
        {pending ? <T es="Publicando…" en="Publishing…" /> : <T es="Publicar comentario" en="Post comment" />}
      </button>
      <p role="status" className={status === 'success' ? 'font-semibold' : 'sr-only'}>{status === 'success' ? feedback.success[lang === 'es' ? 0 : 1] : ''}</p>
      {status && status !== 'success' && <p id="comment-error" role="alert" className="font-semibold text-[var(--primary)]">{feedback[status][lang === 'es' ? 0 : 1]}</p>}
    </form>
  )
}
