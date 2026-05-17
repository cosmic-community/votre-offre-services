import Link from 'next/link'
import { getProspects, getServiceOfferings, getStrategicNotes } from '@/lib/cosmic'
import ProspectCard from '@/components/ProspectCard'
import ServiceCard from '@/components/ServiceCard'
import NoteCard from '@/components/NoteCard'

export default async function HomePage() {
  const [prospects, services, notes] = await Promise.all([
    getProspects(),
    getServiceOfferings(),
    getStrategicNotes(),
  ])

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-accent-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto relative">
          <div className="max-w-3xl">
            <div className="inline-block bg-accent-500/20 text-accent-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
              🚢 Tanger Med • Bientôt Nador West Med
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Votre Offre de Services Intégrée au Maroc
            </h1>
            <p className="text-xl text-navy-200 mb-8 leading-relaxed">
              Commissionnaire et facilitateur de transport pour les grands groupes logistiques belges. Solutions one-stop-shop au départ de Tanger Med.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/services" className="bg-accent-500 hover:bg-accent-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                Découvrir nos services
              </Link>
              <Link href="/prospects" className="bg-white/10 hover:bg-white/20 backdrop-blur text-white px-8 py-3 rounded-lg font-semibold transition-colors border border-white/20">
                Voir les prospects
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🛃</div>
              <h3 className="text-xl font-bold text-navy-900 mb-2">Fluidité Douanière</h3>
              <p className="text-gray-600">Expertise en transit douanier à Tanger Med pour optimiser vos temps de rotation.</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🏭</div>
              <h3 className="text-xl font-bold text-navy-900 mb-2">One-Stop-Shop</h3>
              <p className="text-gray-600">Stockage, manutention et traction routière avec un interlocuteur unique.</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🗺️</div>
              <h3 className="text-xl font-bold text-navy-900 mb-2">Couverture Élargie</h3>
              <p className="text-gray-600">Positionnement stratégique pour la future connectivité de Nador West Med.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      {services.length > 0 && (
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-2">Nos Services</h2>
                <p className="text-gray-600">Solutions logistiques intégrées pour vos opérations au Maroc</p>
              </div>
              <Link href="/services" className="text-accent-600 hover:text-accent-700 font-semibold hidden md:block">
                Voir tout →
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.slice(0, 6).map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Prospects Section */}
      {prospects.length > 0 && (
        <section className="py-16 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-2">Prospects Stratégiques</h2>
                <p className="text-gray-600">Groupes logistiques belges ciblés pour collaboration</p>
              </div>
              <Link href="/prospects" className="text-accent-600 hover:text-accent-700 font-semibold hidden md:block">
                Voir tout →
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {prospects.slice(0, 6).map((prospect) => (
                <ProspectCard key={prospect.id} prospect={prospect} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Notes Section */}
      {notes.length > 0 && (
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-2">Notes Stratégiques</h2>
                <p className="text-gray-600">Insights et analyses pour votre approche commerciale</p>
              </div>
              <Link href="/notes" className="text-accent-600 hover:text-accent-700 font-semibold hidden md:block">
                Voir tout →
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {notes.slice(0, 3).map((note) => (
                <NoteCard key={note.id} note={note} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}