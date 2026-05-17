// app/services/[slug]/page.tsx
import { getServiceOffering } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = await getServiceOffering(slug)

  if (!service) {
    notFound()
  }

  const serviceName = getMetafieldValue(service.metadata?.service_name) || service.title
  const tagline = getMetafieldValue(service.metadata?.tagline)
  const description = getMetafieldValue(service.metadata?.service_description)
  const location = getMetafieldValue(service.metadata?.location)
  const icon = service.metadata?.icon
  const benefits = service.metadata?.key_benefits

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/services" className="text-accent-600 hover:text-accent-700 font-medium mb-8 inline-block">
        ← Tous les services
      </Link>

      <div className="bg-gradient-to-br from-navy-900 to-navy-800 text-white rounded-2xl p-8 md:p-12 mb-8">
        <div className="flex items-center gap-6 mb-6">
          {icon?.imgix_url ? (
            <img
              src={`${icon.imgix_url}?w=200&h=200&fit=clip&auto=format,compress`}
              alt={serviceName}
              width={100}
              height={100}
              className="w-20 h-20 md:w-24 md:h-24"
            />
          ) : (
            <div className="w-20 h-20 bg-accent-500 rounded-xl flex items-center justify-center text-4xl">
              🎯
            </div>
          )}
          <div>
            <h1 className="text-3xl md:text-5xl font-bold mb-2">{serviceName}</h1>
            {tagline && <p className="text-xl text-accent-300">{tagline}</p>}
          </div>
        </div>
        {location && (
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-full text-sm">
            <span>📍</span>
            <span>{location}</span>
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          {description && (
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-navy-900 mb-4">Description</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">{description}</p>
            </div>
          )}
        </div>

        <div>
          {benefits && Array.isArray(benefits) && benefits.length > 0 && (
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-navy-900 mb-4">Bénéfices clés</h3>
              <ul className="space-y-3">
                {benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-accent-500 font-bold">✓</span>
                    <span className="text-gray-700 text-sm">{benefit}</span>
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