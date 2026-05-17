import { getServiceOfferings } from '@/lib/cosmic'
import ServiceCard from '@/components/ServiceCard'

export default async function ServicesPage() {
  const services = await getServiceOfferings()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">Nos Services</h1>
        <p className="text-xl text-gray-600">Solutions logistiques intégrées au départ de Tanger Med</p>
      </div>

      {services.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500">Aucun service disponible pour le moment.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      )}
    </div>
  )
}