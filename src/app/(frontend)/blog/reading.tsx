'use client'

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'

type Preferences = { language: 'es' | 'en'; easy: boolean; highlight: boolean; dark: boolean; font: string }
const defaults: Preferences = { language: 'es', easy: false, highlight: false, dark: false, font: 'lexend' }
const Language = createContext<Preferences['language']>('es')
export const useBlogLanguage = () => useContext(Language)
export function T({ es, en }: { es: string; en: string }) {
  return useBlogLanguage() === 'es' ? es : en
}

export const button = 'inline-flex min-h-11 items-center justify-center gap-2 border-2 border-[var(--rule)] bg-[var(--card)] px-3 py-2 text-sm font-semibold text-[var(--ink)] shadow-[2px_2px_0_var(--rule)] hover:bg-[var(--surface)] aria-pressed:border-[var(--primary)] aria-pressed:bg-[var(--primary)] aria-pressed:text-[var(--on-action)]'
export const panel = 'border-2 border-[var(--rule)] bg-[var(--card)] shadow-[4px_4px_0_var(--rule)]'
const fonts = [['lexend', 'Lexend'], ['atkinson', 'Atkinson Hyperlegible'], ['opensans', 'Open Sans'], ['verdana', 'Verdana'], ['arial', 'Arial']]

export function ReadingShell({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState(defaults)
  const current = useRef(defaults)
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('neuroworkers-blog-reading') || '{}')
      current.current = {
        language: saved.language === 'en' ? 'en' : 'es',
        easy: saved.easy === true, highlight: saved.highlight === true, dark: saved.dark === true,
        font: fonts.some(([key]) => key === saved.font) ? saved.font : 'lexend',
      }
      setPrefs(current.current)
    } catch { /* Keep defaults when storage is unavailable. */ }
  }, [])
  const set = <K extends keyof Preferences,>(key: K, value: Preferences[K]) => {
    const next = { ...current.current, [key]: value }
    current.current = next
    setPrefs(next)
    try { localStorage.setItem('neuroworkers-blog-reading', JSON.stringify(next)) } catch { /* Optional. */ }
  }
  const en = prefs.language === 'en'
  const toggles = [
    ['easy', 'Lectura fácil', 'Easy reading'],
    ['highlight', 'Resaltar ideas', 'Highlight ideas'],
    ['dark', 'Modo oscuro', 'Dark mode'],
  ] as const
  return (
    <Language.Provider value={prefs.language}>
      <div id="blog-top" lang={prefs.language} data-dark={prefs.dark} data-easy={prefs.easy} data-highlight={prefs.highlight} data-font={prefs.font} className="blog-theme min-h-screen bg-[var(--bg)] text-[var(--ink)]">
        <div className="mx-auto max-w-[1180px] px-4 pt-6 pb-10 sm:px-7">
          <a href="#blog-content" className={`${button} sr-only focus:not-sr-only`}>{en ? 'Skip to content' : 'Saltar al contenido'}</a>
          <section aria-label={en ? 'Reading preferences' : 'Preferencias de lectura'} className={`${panel} mb-7 flex flex-wrap items-center justify-between gap-3 bg-[var(--surface)]! px-4 py-3`}>
            <p className="font-bold">{en ? 'Customize your reading' : 'Personaliza tu lectura'}</p>
            <div className="flex flex-wrap items-center gap-2.5">
              <button type="button" className={`${button} border-[var(--secondary)]! bg-[var(--secondary)]! text-[var(--on-action)]!`} onClick={() => set('language', en ? 'es' : 'en')} aria-label={en ? 'Cambiar a español' : 'Switch to English'}>ES / EN</button>
              {toggles.map(([key, es, english]) => (
                <button key={key} type="button" className={button} aria-pressed={prefs[key]} onClick={() => set(key, !current.current[key])}>{en ? english : es}{prefs[key] && <span aria-hidden="true">✓</span>}</button>
              ))}
              <select className={`${button} max-w-full`} aria-label={en ? 'Reading font' : 'Tipo de letra'} value={prefs.font} onChange={e => set('font', e.target.value)}>
                {fonts.map(([key, label]) => <option key={key} value={key}>{en ? 'Font' : 'Letra'}: {label}</option>)}
              </select>
            </div>
          </section>
          <main id="blog-content" tabIndex={-1}>{children}</main>
          <footer className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[var(--rule)] pt-5">
            <p><strong>Gabriela Castelli · Neuroworkers</strong><br /><T es="Contenido gratuito y accesible." en="Free and accessible content." /></p>
            <a href="#blog-top" className={button}><T es="Volver arriba ↑" en="Back to top ↑" /></a>
          </footer>
        </div>
      </div>
    </Language.Provider>
  )
}
