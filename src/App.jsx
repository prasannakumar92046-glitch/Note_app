import { useState, useEffect } from "react";
import New from "./New";
import Edit from "./Edit";
import Trash from "./Trash";
import { PinIcon, EditIcon, DeleteIcon, GridIcon, ListIcon } from "./Icons";
import "./App.css";
import logo from "./assets/logo/note.png";

function loadFromStorage(key) {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : [];
}

function NotesApp() {
  const [page, setPage] = useState("list");
  const [notes, setNotes] = useState(() => loadFromStorage("notes"));
  const [trash, setTrash] = useState(() => loadFromStorage("trash"));
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState("");
  const [view, setView] = useState(
    () => localStorage.getItem("view") || "grid"
  );
  const [columns, setColumns] = useState(
    () => Number(localStorage.getItem("columns")) || 0
  );

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem("trash", JSON.stringify(trash));
  }, [trash]);

  useEffect(() => {
    localStorage.setItem("view", view);
    localStorage.setItem("columns", String(columns));
  }, [view, columns]);

  function addNote(title, body, attachments) {
    setNotes([
      ...notes,
      { id: Date.now(), title, body, attachments, pinned: false },
    ]);
    setPage("list");
  }

  function updateNote(id, title, body, attachments) {
    setNotes(
      notes.map((n) =>
        n.id === id ? { ...n, title, body, attachments } : n
      )
    );
    setPage("list");
  }

  function deleteNote(id) {
    const note = notes.find((n) => n.id === id);
    setNotes(notes.filter((n) => n.id !== id));
    setTrash([...trash, note]);
  }

  function restoreNote(id) {
    const note = trash.find((n) => n.id === id);
    setTrash(trash.filter((n) => n.id !== id));
    setNotes([...notes, note]);
  }

  function deleteForever(id) {
    setTrash(trash.filter((n) => n.id !== id));
  }

  function togglePin(id) {
    setNotes(
      notes.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n))
    );
  }

  const filtered = notes.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase())
  );
  const pinned = filtered.filter((n) => n.pinned);
  const others = filtered.filter((n) => !n.pinned);
  const selected = notes.find((n) => n.id === selectedId);

  function renderNote(note) {
    const firstImage = (note.attachments || []).find((a) =>
      a.type.startsWith("image/")
    );
    return (
      <div className="card" key={note.id}>
        {firstImage && (
          <img className="card-thumb" src={firstImage.data} alt={firstImage.name} />
        )}
        <strong className="card-title">{note.title}</strong>
        <p className="card-body">{note.body}</p>
        <div className="card-actions">
          <button
            className="icon-btn"
            onClick={() => togglePin(note.id)}
            title={note.pinned ? "Unpin note" : "Pin note"}
            aria-label={note.pinned ? "Unpin note" : "Pin note"}
          >
            <PinIcon filled={note.pinned} />
          </button>
          <button
            className="icon-btn"
            title="Edit"
            onClick={() => {
              setSelectedId(note.id);
              setPage("edit");
            }}
          >
            <EditIcon />
          </button>
          <button
            className="icon-btn danger"
            title="Delete"
            onClick={() => deleteNote(note.id)}
          >
            <DeleteIcon />
          </button>
        </div>
      </div>
    );
  }

  const gridClass = `grid view-${view} cols-${columns}`;

  return (
    <div className="keep">
      <header className="topbar">
        <div className="brand">
          <span className="logo">
           <img src={logo} alt="Notes logo" />
            </span>
          Notes
        </div>
        <input
          className="search"
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </header>

      <aside className="sidebar">
        <button
          className={`nav-item ${page === "list" ? "active" : ""}`}
          onClick={() => setPage("list")}
        >
          Notes
        </button>
        <button
          className={`nav-item ${page === "trash" ? "active" : ""}`}
          onClick={() => setPage("trash")}
        >
          Trash ({trash.length})
        </button>
      </aside>

      <main className="main">
        {page === "list" && (
          <>
            <div className="view-bar">
              <button
                className={`icon-btn ${view === "grid" ? "active" : ""}`}
                title="Grid view"
                onClick={() => setView("grid")}
              >
                <GridIcon />
              </button>
              <button
                className={`icon-btn ${view === "list" ? "active" : ""}`}
                title="List view"
                onClick={() => setView("list")}
              >
                <ListIcon />
              </button>

              {view === "grid" && (
                <select
                  className="cols-select"
                  value={columns}
                  onChange={(e) => setColumns(Number(e.target.value))}
                >
                  <option value={0}>Auto columns</option>
                  <option value={2}>2 columns</option>
                  <option value={3}>3 columns</option>
                  <option value={4}>4 columns</option>
                </select>
              )}
            </div>

            {pinned.length > 0 && (
              <>
                <h2 className="section-title">Pinned</h2>
                <div className={gridClass}>{pinned.map(renderNote)}</div>
              </>
            )}

            {others.length > 0 && (
              <>
                <h2 className="section-title">Others</h2>
                <div className={gridClass}>{others.map(renderNote)}</div>
              </>
            )}

            {filtered.length === 0 && (
              <p className="empty">Notes you add appear here</p>
            )}

            <button className="fab" onClick={() => setPage("new")}>
              +
            </button>
          </>
        )}

        {page === "new" && (
          <New onSave={addNote} onCancel={() => setPage("list")} />
        )}

        {page === "edit" && selected && (
          <Edit
            note={selected}
            onSave={updateNote}
            onCancel={() => setPage("list")}
          />
        )}

        {page === "trash" && (
          <Trash
            trash={trash}
            onRestore={restoreNote}
            onDeleteForever={deleteForever}
          />
        )}
      </main>
    </div>
  );
}

export default NotesApp;