import Link from 'next/link'

export default function Page() {
  return (
    <div className="grid gap-8">
      <section className="container-card">
        <h1 className="text-2xl font-semibold mb-2">?wiczenia z j?zyka islandzkiego</h1>
        <p className="text-slate-600 mb-6">Ucz si? przez praktyk?: s?ownictwo, odmiana czasownik?w, szybkie powt?rki. Interfejs po polsku, tre?ci po islandzku.</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/quiz" className="btn btn-primary">Rozpocznij: S?ownictwo</Link>
          <Link href="/conjugation" className="btn btn-ghost">Odmiana czasownik?w</Link>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        <div className="container-card">
          <h2 className="font-semibold mb-1">S?ownictwo</h2>
          <p className="text-slate-600 mb-3">Dwukierunkowe fiszki (PL ? IS), tryb wpisywania lub wyb?r.</p>
          <Link href="/quiz" className="text-primary text-sm">Przejd? ?</Link>
        </div>
        <div className="container-card">
          <h2 className="font-semibold mb-1">Czasowniki</h2>
          <p className="text-slate-600 mb-3">Odmiana w czasie tera?niejszym i przesz?ym dla popularnych czasownik?w.</p>
          <Link href="/conjugation" className="text-primary text-sm">Przejd? ?</Link>
        </div>
        <div className="container-card">
          <h2 className="font-semibold mb-1">Post?py</h2>
          <p className="text-slate-600 mb-3">Wyniki zapisywane lokalnie. Powt?rki wg trudno?ci.</p>
          <span className="badge">Lokalnie w przegl?darce</span>
        </div>
      </section>
    </div>
  )
}
