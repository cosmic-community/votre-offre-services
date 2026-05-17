import { getProspects } from '@/lib/cosmic'
import ProspectCard from '@/components/ProspectCard'

export default async function ProspectsPage() {
  const prospects = await getProspects()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">Prospects Stratégiques</h1>
        <p className="text-xl text-gray-600">Groupes logistiques belges ciblés pour partenariat</p>
      </div>

      {prospects.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500">Aucun prospect disponible pour le moment.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {prospects.map((prospect) => (
            <ProspectCard key={prospect.id} prospect={prospect} />
          ))}
        </div>
      )}
    </div>
  )
}