import Link from 'next/link'
import { StrategicNote } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function NoteCard({ note }: { note: StrategicNote }) {
  const noteTitle = getMetafieldValue(note.metadata?.note_title) || note.title
  const category = getMetafieldValue(note.metadata?.category)
  const coverImage = note.metadata?.cover_image
  const relatedProspects = note.metadata?.related_prospects

  return (
    <Link href={`/notes/${note.slug}`} className="group block">
      <article className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 h-full flex flex-col">
        {coverImage?.imgix_url ? (
          <div className="aspect-video overflow-hidden">
            <img
              src={`${coverImage.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
              alt={noteTitle}
              width={400}
              height={225}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        ) : (
          <div className="aspect-video bg-gradient-to-br from-navy-700 to-navy-900 flex items-center justify-center">
            <span className="text-6xl">📝</span>
          </div>
        )}
        <div className="p-6 flex-1 flex flex-col">
          {category && (
            <span className="inline-block self-start text-xs font-semibold bg-accent-100 text-accent-800 px-3 py-1 rounded-full mb-3">
              {category}
            </span>
          )}
          <h3 className="text-xl font-bold text-navy-900 mb-3 group-hover:text-accent-600 transition-colors">
            {noteTitle}
          </h3>
          {relatedProspects && Array.isArray(relatedProspects) && relatedProspects.length > 0 && (
            <div className="mt-auto pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-500 mb-2">Prospects associés:</p>
              <p className="text-xs text-navy-700 font-medium">
                {relatedProspects.length} {relatedProspects.length === 1 ? 'entreprise' : 'entreprises'}
              </p>
            </div>
          )}
        </div>
      </article>
    </Link>
  )
}