import type { Metadata } from 'next'
import { LegacyPage } from '@/legacy/legacy-page'
import services from '@/legacy/services.json'

export const metadata: Metadata = {
  title: services.title,
  description: 'Servicios profesionales de Gabriela Castelli.',
}

export default function ServicesPage() {
  return <LegacyPage name="services" source={services} />
}
