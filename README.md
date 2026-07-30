# Draft Management System

A frontend draft management system built with React. Users can create, edit,
view, and delete post drafts entirely from the frontend, with a simulated
backend (mock API + localStorage) to demonstrate asynchronous workflows.

## Aim
To implement a draft management system that allows users to save, retrieve,
and manage post drafts within the frontend, with simulated backend
interactions.

## Objectives
- Manage draft data using frontend state (`useState`)
- Implement CRUD operations for draft handling (Create, Read, Update, Delete)
- Understand asynchronous workflows in UI applications (`async/await`)
- Simulate backend communication using a mock API layer

## Features
- Create a new draft with a title and content
- View all saved drafts in a list
- Edit an existing draft
- Delete a draft
- Drafts persist across page reloads via `localStorage`
- Simulated network delay + loading/feedback states for a realistic UX

## Tech Stack
- React 18
- Vite
- Plain CSS

## Project Structure
```
draft-management-system/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── api/
│   │   └── mockApi.js       # simulated backend (localStorage + delay)
│   └── components/
│       ├── DraftForm.jsx    # create/edit form
│       ├── DraftList.jsx    # list renderer
│       └── DraftItem.jsx    # single draft card
└── README.md
```

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```
2. Run the development server:
   ```
   npm run dev
   ```
3. Open the printed local URL (usually `http://localhost:5173`) in your browser.

## How It Works
- `mockApi.js` simulates a backend: it reads/writes drafts to `localStorage`
  and adds an artificial delay before resolving, so calls behave like real
  network requests (`fetchDrafts`, `createDraft`, `updateDraft`,
  `deleteDraft`).
- `App.jsx` holds the drafts in React state and calls the mock API using
  `async/await`, showing loading and success/error feedback states.
- `DraftForm.jsx` handles both creating a new draft and editing an existing
  one (the form pre-fills when "Edit" is clicked).

## Expected Outcome
- Users can create and manage drafts within the frontend
- Drafts are displayed, editable, and removable
- Application demonstrates proper state handling
- Mock API simulation provides API-like asynchronous behavior
