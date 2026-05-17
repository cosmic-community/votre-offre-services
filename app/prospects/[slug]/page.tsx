// app/prospects/[slug]/page.tsx
import { getProspect } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'

export default async function ProspectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const prospect = await getProspect(slug)

  if (!prospect) {
    notFound()
  }

  const companyName = getMetafieldValue(prospect.metadata?.company_name) || prospect.title
  const category = getMetafieldValue(prospect.metadata?.profile_category)
  const interestLevel = getMetafieldValue(prospect.metadata?.interest_level)
  const description = getMetafieldValue(prospect.metadata?.description)
  const strategicRationale = getMetafieldValue(prospect.metadata?.strategic_rationale)
  const moroccoSubName = getMetafieldValue(prospect.metadata?.morocco_subsidiary_name)
  const website = getMetafieldValue(prospect.metadata?.website)
  const logo = prospect.metadata?.logo
  const hasMoroccoSub = prospect.metadata?.has_morocco_subsidiary
  const sectors = prospect.metadata?.key_sectors
  const recommendedServices = prospect.metadata?.recommended_services

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/prospects" className="text-accent-600 hover:text-accent-700 font-medium mb-8 inline-block">
        ← Tous les prospects
      </Link>

      <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 mb-8">
        <div className="flex flex-col md:flex-row items-start gap-6 mb-6">
          {logo?.imgix_url ? (
            <img
              src={`${logo.imgix_url}?w=240&h=240&fit=clip&auto=format,compress`}
              alt={companyName}
              width={120}
              height={120}
              className="w-24 h-24 md:w-32 md:h-32 object-contain"
            />
          ) : (
            <div className="w-24 h-24 md:w-32 md:h-32 bg-navy-100 rounded-xl flex items-center justify-center text-4xl font-bold text-navy-700">
              {companyName.charAt(0)}
            </div>
          )}
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-bold text-navy-900 mb-2">{companyName}</h1>
            {category && <p className="text-lg text-navy-600 font-medium mb-3">{category}</p>}
            <div className="flex flex-wrap gap-2">
              {interestLevel && (
                <span className="bg-accent-100 text-accent-800 text-sm font-semibold px-3 py-1 rounded-full">
                  Intérêt: {interestLevel}
                </span>
              )}
              {hasMoroccoSub && (
                <span className="bg-green-100 text-green-800 text-sm font-semibold px-3 py-1 rounded-full">
                  🇲🇦 {moroccoSubName || 'Filiale marocaine'}
                </span>
              )}
              {website && (
                <a href={website} target="_blank" rel="noopener noreferrer" className="bg-navy-100 hover:bg-navy-200 text-navy-800 text-sm font-semibold px-3 py-1 rounded-full transition-colors">
                  🌐 Site web
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          {description && (
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-navy-900 mb-4">Description</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">{description}</p>
            </div>
          )}

          {strategicRationale && (
            <div className="bg-gradient-to-br from-accent-50 to-accent-100 rounded-xl p-8 border border-accent-200">
              <h2 className="text-2xl font-bold text-navy-900 mb-4">💡 Rationnel Stratégique</h2>
              <p className="text-gray-800 leading-relaxed whitespace-pre-line">{strategicRationale}</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          {sectors && Array.isArray(sectors) && sectors.length > 0 && (
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-navy-900 mb-4">Secteurs clés</h3>
              <div className="flex flex-wrap gap-2">
                {sectors.map((sector, idx) => (
                  <span key={idx} className="bg-navy-50 text-navy-700 text-sm px-3 py-1 rounded-full">
                    {sector}
                  </span>
                ))}
              </div>
            </div>
          )}

          {recommendedServices && Array.isArray(recommendedServices) && recommendedServices.length > 0 && (
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-navy-900 mb-4">Services recommandés</h3>
              <ul className="space-y-2">
                {recommendedServices.map((service) => (
                  <li key={service.id}>
                    <Link href={`/services/${service.slug}`} className="text-accent-600 hover:text-accent-700 text-sm font-medium block py-1">
                      → {getMetafieldValue(service.metadata?.service_name) || service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}