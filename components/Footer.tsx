export default function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-200 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">🚢 Votre Offre Services</h3>
            <p className="text-sm">Services logistiques intégrés au départ de Tanger Med et bientôt Nador West Med.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Présence</h4>
            <ul className="space-y-2 text-sm">
              <li>📍 Tanger Med, Maroc</li>
              <li>🔜 Nador West Med (à venir)</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Expertise</h4>
            <ul className="space-y-2 text-sm">
              <li>Commissionnaire de transport</li>
              <li>Transit douanier</li>
              <li>Stockage en zone franche</li>
              <li>Distribution last-mile</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-navy-800 mt-8 pt-8 text-center text-sm">
          © {new Date().getFullYear()} Votre Offre Services. Tous droits réservés.
        </div>
      </div>
    </footer>
  )
}