import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-navy-950 text-white sticky top-0 z-40 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <span className="text-2xl">🚢</span>
            <span>Votre Offre Services</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="hover:text-accent-400 transition-colors">Accueil</Link>
            <Link href="/services" className="hover:text-accent-400 transition-colors">Services</Link>
            <Link href="/prospects" className="hover:text-accent-400 transition-colors">Prospects</Link>
            <Link href="/notes" className="hover:text-accent-400 transition-colors">Notes</Link>
          </nav>
        </div>
      </div>
    </header>
  )
}