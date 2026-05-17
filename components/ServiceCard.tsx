import Link from 'next/link'
import { ServiceOffering } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ServiceCard({ service }: { service: ServiceOffering }) {
  const serviceName = getMetafieldValue(service.metadata?.service_name) || service.title
  const tagline = getMetafieldValue(service.metadata?.tagline)
  const description = getMetafieldValue(service.metadata?.service_description)
  const location = getMetafieldValue(service.metadata?.location)
  const icon = service.metadata?.icon
  const benefits = service.metadata?.key_benefits

  return (
    <Link href={`/services/${service.slug}`} className="group block">
      <div className="bg-gradient-to-br from-navy-900 to-navy-800 text-white rounded-xl p-6 hover:shadow-2xl transition-all duration-300 h-full hover:scale-[1.02] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent-500 opacity-10 rounded-full -mr-16 -mt-16"></div>
        <div className="relative">
          {icon?.imgix_url ? (
            <img
              src={`${icon.imgix_url}?w=120&h=120&fit=clip&auto=format,compress`}
              alt={serviceName}
              width={60}
              height={60}
              className="w-14 h-14 mb-4"
            />
          ) : (
            <div className="w-14 h-14 bg-accent-500 rounded-lg flex items-center justify-center text-2xl mb-4">
              🎯
            </div>
          )}
          <h3 className="text-xl font-bold mb-2 group-hover:text-accent-400 transition-colors">
            {serviceName}
          </h3>
          {tagline && (
            <p className="text-accent-300 text-sm font-medium mb-3">{tagline}</p>
          )}
          {description && (
            <p className="text-navy-200 text-sm line-clamp-3 mb-4">{description}</p>
          )}
          {location && (
            <div className="inline-flex items-center gap-1 text-xs bg-navy-700 px-3 py-1 rounded-full">
              <span>📍</span>
              <span>{location}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}