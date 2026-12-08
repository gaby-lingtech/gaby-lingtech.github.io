import type { Metadata } from 'next'
import { LegacyPage } from '@/legacy/legacy-page'
import home from '@/legacy/home.json'

export const metadata: Metadata = {
  title: home.title,
  description: 'Perfil profesional de Gabriela Castelli y recursos abiertos de Neuroworkers.',
}

export default function HomePage() {
  return <LegacyPage name="home" source={home} />
}
