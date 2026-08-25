function NoteCard({ note, onEdit, onDelete }) {
  return (
    <article className="note-card">
      <div className="note-card-top">
        <span className="note-category">
          {note.category}
        </span>

        <div className="note-actions">
          <button
            onClick={() => onEdit(note)}
            title="Edit note"
          >
            ✎
          </button>

          <button
            onClick={() => onDelete(note.id)}
            title="Delete note"
          >
            ×
          </button>
        </div>
      </div>

      <h3>{note.title}</h3>

      <p>{note.content}</p>

      <div className="note-footer">
        <span>
          {formatDate(note.updatedAt)}
        </span>
      </div>
    </article>
  );
}

function formatDate(date) {
  return new Date(date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default NoteCard;