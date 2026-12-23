# Notes App

A clean, Google Keep–inspired notes application built with React and Vite. Create, edit, pin, search, and organise notes with image and file attachments. Everything is stored locally in the browser, so no account or backend is required.

## Live Demo

>https://notepadapp-nine.vercel.app/

## Screenshot

> ### Notes (grid view)
![Notes in grid view](src/assets/screenshots/home.png)
![Notes in grid view](src/assets/screenshots/home1.png)

### Trash
![Trash page](src/assets/screenshots/trash.png)

## Features

- Create, edit, and delete notes
- Pin important notes to the top of the dashboard
- Trash bin with restore and permanent delete
- Attach images and files to notes
- Instant search across note titles
- Grid and list view with adjustable column count
- Persistent storage via `localStorage`
- Responsive dark Google Keep–inspired interface

## Tech Stack

- React 18
- Vite
- CSS custom properties for theming
- Browser `localStorage` for persistence
- Inline SVG icons

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm 9 or later

### Installation

```bash
git clone https://github.com/prasannakumar92046-glitch/Note_app 
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project Structure

```
notesapp/
├── public/              # Static assets
├── src/
│   ├── App.jsx          # Main app: state, storage, navigation
│   ├── App.css          # Styles
│   ├── Edit.jsx         # Edit note editor
│   ├── Icons.jsx        # Inline SVG icons
│   ├── index.css        # Root Styles
│   ├── main.jsx         # Root component
│   ├── New.jsx          # Create note editor
│   └── Trash.jsx        # Trash list with restore/delete
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## How It Works

All note data lives in lifted state inside `NotesApp.jsx`. The editor components (`New`, `Edit`) receive callbacks as props and never touch storage directly. A `useEffect` hook serialises notes and trash to `localStorage` whenever they change, and the initial state is loaded back on page reload.

Attachments are read with the browser `FileReader` API and stored as base64 data URLs.

## Notes on Storage

Because notes are kept in `localStorage` (roughly a 5 MB limit per browser), storing many large images will eventually exceed the quota. For larger projects, swap the storage layer for IndexedDB or a backend.

## Roadmap

- [ ] Note colours and labels
- [ ] Reminders
- [ ] Rich text formatting
- [ ] Export and import notes
- [ ] IndexedDB storage for larger attachments

## 👨‍💻 Author
By Prasanna

Developed as a learning project to practice frontend web development using React.

---

⭐ If you find this project useful, consider giving it a star!