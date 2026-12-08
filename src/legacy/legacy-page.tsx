import Script from 'next/script'

type LegacySource = { title: string; fonts: string; style: string; body: string; script: string }

// These fragments are version-controlled, trusted markup from the original
// static site. Payload documents never pass through this renderer.
export function LegacyPage({ name, source }: { name: string; source: LegacySource }) {
  return (
    <>
      <link rel="stylesheet" href={source.fonts} />
      <style dangerouslySetInnerHTML={{ __html: `@layer legacy { ${source.style} }` }} />
      <div lang="es" dangerouslySetInnerHTML={{ __html: source.body }} />
      <Script id={`legacy-${name}`} strategy="afterInteractive">{source.script}</Script>
    </>
  )
}
