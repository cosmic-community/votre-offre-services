import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-6xl mb-4">🚢</div>
        <h1 className="text-4xl font-bold text-navy-900 mb-4">Page introuvable</h1>
        <p className="text-gray-600 mb-8">La page que vous cherchez n'existe pas.</p>
        <Link href="/" className="bg-accent-500 hover:bg-accent-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-block">
          Retour à l'accueil
        </Link>
      </div>
    </div>
  )
}