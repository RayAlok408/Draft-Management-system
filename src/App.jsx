import { useState, useEffect } from 'react'
import DraftForm from './components/DraftForm.jsx'
import DraftList from './components/DraftList.jsx'
import { fetchDrafts, createDraft, updateDraft, deleteDraft } from './api/mockApi.js'

export default function App() {
  const [drafts, setDrafts] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [editingDraft, setEditingDraft] = useState(null)
  const [feedback, setFeedback] = useState(null)

  // Load drafts once on mount (simulated async fetch)
  useEffect(() => {
    loadDrafts()
  }, [])

  async function loadDrafts() {
    setLoading(true)
    try {
      const data = await fetchDrafts()
      setDrafts(data)
    } catch (err) {
      showFeedback('Failed to load drafts.', 'error')
    } finally {
      setLoading(false)
    }
  }

  function showFeedback(message, type = 'success') {
    setFeedback({ message, type })
    setTimeout(() => setFeedback(null), 2500)
  }

  async function handleSave({ title, content }) {
    setSaving(true)
    try {
      if (editingDraft) {
        const updated = await updateDraft(editingDraft.id, { title, content })
        setDrafts((prev) =>
          prev.map((d) => (d.id === updated.id ? updated : d))
        )
        showFeedback('Draft updated.')
        setEditingDraft(null)
      } else {
        const created = await createDraft({ title, content })
        setDrafts((prev) => [created, ...prev])
        showFeedback('Draft saved.')
      }
    } catch (err) {
      showFeedback('Something went wrong while saving.', 'error')
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id) {
    setDeletingId(id)
    try {
      await deleteDraft(id)
      setDrafts((prev) => prev.filter((d) => d.id !== id))
      showFeedback('Draft deleted.')
      if (editingDraft?.id === id) setEditingDraft(null)
    } catch (err) {
      showFeedback('Failed to delete draft.', 'error')
    } finally {
      setDeletingId(null)
    }
  }

  function handleEdit(draft) {
    setEditingDraft(draft)
  }

  function handleCancelEdit() {
    setEditingDraft(null)
  }

  return (
    <div className="app">
      <header>
        <h1>Draft Management System</h1>
        <p>Save, edit, and manage post drafts before publishing.</p>
      </header>

      {feedback && (
        <div className={`feedback ${feedback.type}`}>{feedback.message}</div>
      )}

      <DraftForm
        onSave={handleSave}
        editingDraft={editingDraft}
        onCancelEdit={handleCancelEdit}
        saving={saving}
      />

      <DraftList
        drafts={drafts}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
        deletingId={deletingId}
      />
    </div>
  )
}
