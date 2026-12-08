import type { ReactNode } from 'react'
import { ReadingShell } from './reading'
import './blog.css'

export default function BlogLayout({ children }: { children: ReactNode }) {
  return <ReadingShell>{children}</ReadingShell>
}
