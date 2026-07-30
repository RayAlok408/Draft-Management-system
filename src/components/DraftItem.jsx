export default function DraftItem({ draft, onEdit, onDelete, deletingId }) {
  const isDeleting = deletingId === draft.id

  return (
    <li className="draft-item">
      <div className="draft-item-header">
        <h3>{draft.title}</h3>
        <span className="timestamp">
          {new Date(draft.updatedAt).toLocaleString()}
        </span>
      </div>
      <p>{draft.content}</p>
      <div className="draft-item-actions">
        <button onClick={() => onEdit(draft)}>Edit</button>
        <button
          className="danger"
          onClick={() => onDelete(draft.id)}
          disabled={isDeleting}
        >
          {isDeleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </li>
  )
}
