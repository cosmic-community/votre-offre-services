import { getStrategicNotes } from '@/lib/cosmic'
import NoteCard from '@/components/NoteCard'

export default async function NotesPage() {
  const notes = await getStrategicNotes()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">Notes Stratégiques</h1>
        <p className="text-xl text-gray-600">Insights et analyses pour votre approche commerciale</p>
      </div>

      {notes.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500">Aucune note disponible pour le moment.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      )}
    </div>
  )
}