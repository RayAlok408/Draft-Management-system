import { useState, useEffect } from 'react'

export default function DraftForm({ onSave, editingDraft, onCancelEdit, saving }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  // When the user clicks "Edit" on a draft, load its data into the form
  useEffect(() => {
    if (editingDraft) {
      setTitle(editingDraft.title)
      setContent(editingDraft.content)
    } else {
      setTitle('')
      setContent('')
    }
  }, [editingDraft])

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim() || !content.trim()) return
    onSave({ title, content })
    setTitle('')
    setContent('')
  }

  return (
    <form className="draft-form" onSubmit={handleSubmit}>
      <h2>{editingDraft ? 'Edit Draft' : 'New Draft'}</h2>
      <input
        type="text"
        placeholder="Post title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Write your post content..."
        rows={5}
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <div className="form-actions">
        <button type="submit" disabled={saving}>
          {saving ? 'Saving...' : editingDraft ? 'Update Draft' : 'Save Draft'}
        </button>
        {editingDraft && (
          <button type="button" className="secondary" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
