import { useState } from "react";
import { AttachIcon } from "./Icons";

function New({ onSave, onCancel }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [attachments, setAttachments] = useState([]);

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
      <h2>New Note</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Take a note..."
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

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
        <label className="attach-btn" title="Add image or file">
          <AttachIcon />
          <input
            type="file"
            multiple
            onChange={handleFiles}
            className="visually-hidden"
            aria-label="Add image or file"
          />
        </label>
        <button
          className="primary"
          onClick={() => onSave(title || "Untitled", body, attachments)}
        >
          Save
        </button>
        <button onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
}

export default New;