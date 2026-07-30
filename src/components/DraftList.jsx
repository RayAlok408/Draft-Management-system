import DraftItem from './DraftItem.jsx'

export default function DraftList({ drafts, loading, onEdit, onDelete, deletingId }) {
  if (loading) {
    return <p className="status-text">Loading drafts...</p>
  }

  if (drafts.length === 0) {
    return <p className="status-text">No drafts yet. Create one above.</p>
  }

  return (
    <ul className="draft-list">
      {drafts.map((draft) => (
        <DraftItem
          key={draft.id}
          draft={draft}
          onEdit={onEdit}
          onDelete={onDelete}
          deletingId={deletingId}
        />
      ))}
    </ul>
  )
}
