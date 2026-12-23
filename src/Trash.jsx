import { RestoreIcon, DeleteIcon } from "./Icons";

function Trash({ trash, onRestore, onDeleteForever }) {
  if (trash.length === 0) {
    return <p className="empty">Trash is empty.</p>;
  }

  return (
    <ul>
      {trash.map((note) => (
        <li key={note.id}>
          <strong className="card-title">{note.title}</strong>
          <p className="card-body">{note.body}</p>
          <div className="card-actions">
            <button
              className="icon-btn"
              onClick={() => onRestore(note.id)}
              title="Restore"
              aria-label="Restore"
            >
              <RestoreIcon />
            </button>
            <button
              className="icon-btn danger"
              onClick={() => onDeleteForever(note.id)}
              title="Delete forever"
              aria-label="Delete forever"
            >
              <DeleteIcon />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default Trash;