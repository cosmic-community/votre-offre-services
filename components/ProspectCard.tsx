import Link from 'next/link'
import { Prospect } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ProspectCard({ prospect }: { prospect: Prospect }) {
  const companyName = getMetafieldValue(prospect.metadata?.company_name) || prospect.title
  const category = getMetafieldValue(prospect.metadata?.profile_category)
  const interestLevel = getMetafieldValue(prospect.metadata?.interest_level)
  const description = getMetafieldValue(prospect.metadata?.description)
  const logo = prospect.metadata?.logo
  const hasMoroccoSub = prospect.metadata?.has_morocco_subsidiary
  const sectors = prospect.metadata?.key_sectors

  const interestColor = interestLevel?.toLowerCase().includes('high') || interestLevel?.toLowerCase().includes('élev')
    ? 'bg-green-100 text-green-800'
    : interestLevel?.toLowerCase().includes('med') || interestLevel?.toLowerCase().includes('moy')
    ? 'bg-yellow-100 text-yellow-800'
    : 'bg-gray-100 text-gray-800'

  return (
    <Link href={`/prospects/${prospect.slug}`} className="group block">
      <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 h-full flex flex-col">
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-start justify-between mb-4">
            {logo?.imgix_url ? (
              <img
                src={`${logo.imgix_url}?w=160&h=160&fit=clip&auto=format,compress`}
                alt={companyName}
                width={80}
                height={80}
                className="w-16 h-16 object-contain"
              />
            ) : (
              <div className="w-16 h-16 bg-navy-100 rounded-lg flex items-center justify-center text-2xl font-bold text-navy-700">
                {companyName.charAt(0)}
              </div>
            )}
            {interestLevel && (
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${interestColor}`}>
                {interestLevel}
              </span>
            )}
          </div>
          <h3 className="text-xl font-bold text-navy-900 mb-2 group-hover:text-accent-600 transition-colors">
            {companyName}
          </h3>
          {category && (
            <p className="text-sm text-navy-600 font-medium mb-3">{category}</p>
          )}
          {description && (
            <p className="text-gray-600 text-sm line-clamp-3 mb-4 flex-1">{description}</p>
          )}
          <div className="space-y-2 mt-auto">
            {hasMoroccoSub && (
              <div className="flex items-center gap-2 text-xs text-green-700">
                <span>🇲🇦</span>
                <span>Filiale marocaine</span>
              </div>
            )}
            {sectors && Array.isArray(sectors) && sectors.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {sectors.slice(0, 3).map((sector, idx) => (
                  <span key={idx} className="text-xs bg-navy-50 text-navy-700 px-2 py-1 rounded">
                    {sector}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}