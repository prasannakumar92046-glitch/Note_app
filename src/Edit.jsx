import { useState } from "react";

function Edit({ note, onSave, onCancel }) {
  const [title, setTitle] = useState(note.title);
  const [body, setBody] = useState(note.body);
  const [attachments, setAttachments] = useState(note.attachments || []);

  function handleFiles(e) {
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        setAttachments((prev) => [
          ...prev,
          { name: file.name, type: file.type, data: reader.result },
        ]);
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  }

  function removeAttachment(index) {
    setAttachments(attachments.filter((_, i) => i !== index));
  }

  return (
    <div className="editor">
      <h2>Edit Note</h2>

      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea value={body} onChange={(e) => setBody(e.target.value)} />

      {attachments.length > 0 && (
        <div className="attachments">
          {attachments.map((file, i) =>
            file.type.startsWith("image/") ? (
              <img key={i} src={file.data} alt={file.name} />
            ) : (
              <span key={i} className="file-chip">
                {file.name}
                <button onClick={() => removeAttachment(i)}>x</button>
              </span>
            )
          )}
        </div>
      )}

      <div className="toolbar">
        <label>
          Add image or file
          <input type="file" multiple onChange={handleFiles} />
        </label>
        <button
          className="primary"
          onClick={() => onSave(note.id, title || "Untitled", body, attachments)}
        >
          Save
        </button>
        <button onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
}

export default Edit;