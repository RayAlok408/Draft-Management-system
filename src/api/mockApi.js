// mockApi.js
// Simulates backend communication for draft management using localStorage
// as the persistence layer, with artificial network delay so the UI can
// demonstrate real loading/feedback states (as required by the experiment).

const STORAGE_KEY = 'draft-management-drafts'
const SIMULATED_DELAY = 600 // ms

function readFromStorage() {
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : []
}

function writeToStorage(drafts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts))
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// GET all drafts
export async function fetchDrafts() {
  await delay(SIMULATED_DELAY)
  return readFromStorage()
}

// POST a new draft
export async function createDraft(draft) {
  await delay(SIMULATED_DELAY)
  const drafts = readFromStorage()
  const newDraft = {
    id: Date.now().toString(),
    title: draft.title,
    content: draft.content,
    updatedAt: new Date().toISOString(),
  }
  const updated = [newDraft, ...drafts]
  writeToStorage(updated)
  return newDraft
}

// PUT / update an existing draft
export async function updateDraft(id, changes) {
  await delay(SIMULATED_DELAY)
  const drafts = readFromStorage()
  const updated = drafts.map((d) =>
    d.id === id
      ? { ...d, ...changes, updatedAt: new Date().toISOString() }
      : d
  )
  writeToStorage(updated)
  return updated.find((d) => d.id === id)
}

// DELETE a draft
export async function deleteDraft(id) {
  await delay(SIMULATED_DELAY)
  const drafts = readFromStorage()
  const updated = drafts.filter((d) => d.id !== id)
  writeToStorage(updated)
  return { success: true }
}
