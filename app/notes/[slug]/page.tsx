// app/notes/[slug]/page.tsx
import { getStrategicNote } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'

export default async function NoteDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const note = await getStrategicNote(slug)

  if (!note) {
    notFound()
  }

  const noteTitle = getMetafieldValue(note.metadata?.note_title) || note.title
  const category = getMetafieldValue(note.metadata?.category)
  const content = getMetafieldValue(note.metadata?.content)
  const coverImage = note.metadata?.cover_image
  const relatedProspects = note.metadata?.related_prospects

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/notes" className="text-accent-600 hover:text-accent-700 font-medium mb-8 inline-block">
        ← Toutes les notes
      </Link>

      {coverImage?.imgix_url && (
        <div className="aspect-video rounded-2xl overflow-hidden mb-8 shadow-lg">
          <img
            src={`${coverImage.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
            alt={noteTitle}
            width={800}
            height={450}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <article className="bg-white rounded-2xl shadow-sm p-8 md:p-12">
        {category && (
          <span className="inline-block bg-accent-100 text-accent-800 text-sm font-semibold px-4 py-1 rounded-full mb-4">
            {category}
          </span>
        )}
        <h1 className="text-3xl md:text-5xl font-bold text-navy-900 mb-8 leading-tight">{noteTitle}</h1>

        {content && (
          <div
            className="prose prose-lg prose-navy max-w-none"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        )}

        {relatedProspects && Array.isArray(relatedProspects) && relatedProspects.length > 0 && (
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h2 className="text-2xl font-bold text-navy-900 mb-6">Prospects associés</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {relatedProspects.map((prospect) => {
                const pName = getMetafieldValue(prospect.metadata?.company_name) || prospect.title
                const pCategory = getMetafieldValue(prospect.metadata?.profile_category)
                return (
                  <Link
                    key={prospect.id}
                    href={`/prospects/${prospect.slug}`}
                    className="bg-navy-50 hover:bg-navy-100 rounded-xl p-4 transition-colors flex items-center gap-3"
                  >
                    {prospect.metadata?.logo?.imgix_url ? (
                      <img
                        src={`${prospect.metadata.logo.imgix_url}?w=120&h=120&fit=clip&auto=format,compress`}
                        alt={pName}
                        width={48}
                        height={48}
                        className="w-12 h-12 object-contain"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-navy-200 rounded-lg flex items-center justify-center font-bold text-navy-700">
                        {pName.charAt(0)}
                      </div>
                    )}
                    <div>
                      <div className="font-semibold text-navy-900">{pName}</div>
                      {pCategory && <div className="text-xs text-navy-600">{pCategory}</div>}
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </article>
    </div>
  )
}