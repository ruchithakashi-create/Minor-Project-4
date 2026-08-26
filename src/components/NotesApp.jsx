import { useEffect, useState } from "react";

function NotesApp() {
  const [notes, setNotes] = useState("");
  const [savedNote, setSavedNote] = useState("");

  // Load saved notes when the app starts
  useEffect(() => {
    const savedNotes = localStorage.getItem("dailyTaskNotes");

    if (savedNotes) {
      setNotes(savedNotes);
      setSavedNote(savedNotes);
    }
  }, []);

  // Save notes
  const saveNotes = () => {
    if (!notes.trim()) {
      alert("Please write something before saving.");
      return;
    }

    localStorage.setItem("dailyTaskNotes", notes);
    setSavedNote(notes);

    alert("Notes saved successfully!");
  };

  // Clear notes
  const clearNotes = () => {
    setNotes("");
    setSavedNote("");

    localStorage.removeItem("dailyTaskNotes");
  };

  return (
    <div className="notes-container">

      {/* Header */}
      <div className="notes-header">
        <h2>Notes</h2>
        <p>Write down your important thoughts and reminders.</p>
      </div>

      {/* Notes Input */}
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Write your notes here..."
      />

      {/* Buttons */}
      <div className="notes-actions">

        <button
          className="save-notes-btn"
          onClick={saveNotes}
        >
          Save Notes
        </button>

        <button
          className="clear-notes-btn"
          onClick={clearNotes}
        >
          Clear
        </button>

      </div>

      {/* Saved Notes */}
      {savedNote && (
        <div className="saved-notes">

          <h3>Saved Notes</h3>

          <div className="saved-note-content">
            {savedNote.split("\n").map((line, index) => (
              <p key={index}>
                {line || "\u00A0"}
              </p>
            ))}
          </div>

        </div>
      )}

    </div>
  );
}

export default NotesApp;