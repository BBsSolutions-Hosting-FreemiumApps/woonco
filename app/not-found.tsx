import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-start gap-4 px-4 py-16">
      <p className="text-sm font-bold uppercase tracking-wide text-primary">404</p>
      <h1 className="text-balance text-3xl font-extrabold sm:text-4xl">Deze pagina bestaat niet (meer)</h1>
      <p className="leading-relaxed text-muted-foreground">
        Misschien is de advertentie verlopen of het artikel verplaatst. Bekijk het laatste nieuws of het actuele woonaanbod.
      </p>
      <div className="flex flex-wrap gap-2">
        <Button render={<Link href="/" />} nativeButton={false}>
          Naar de voorpagina
        </Button>
        <Button variant="outline" render={<Link href="/aanbod" />} nativeButton={false}>
          Bekijk woonaanbod
        </Button>
      </div>
    </main>
  )
}
