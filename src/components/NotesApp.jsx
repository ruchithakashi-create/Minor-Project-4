import { useEffect, useState } from "react";
import NoteForm from "./NoteForm";
import NoteCard from "./NoteCard";

const categories = ["General", "Work", "Personal", "Ideas"];

function NotesApp() {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("minorProjectNotes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  useEffect(() => {
    localStorage.setItem("minorProjectNotes", JSON.stringify(notes));
  }, [notes]);

  const createNote = (noteData) => {
    const newNote = {
      id: Date.now(),
      ...noteData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setNotes((prev) => [newNote, ...prev]);
    setShowForm(false);
  };

  const updateNote = (updatedData) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === editingNote.id
          ? {
              ...note,
              ...updatedData,
              updatedAt: new Date().toISOString(),
            }
          : note
      )
    );

    setEditingNote(null);
    setShowForm(false);
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const filteredNotes = notes.filter((note) => {
    const matchesSearch =
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || note.category === category;

    return matchesSearch && matchesCategory;
  });

  const openEdit = (note) => {
    setEditingNote(note);
    setShowForm(true);
  };

  const openCreate = () => {
    setEditingNote(null);
    setShowForm(true);
  };

  return (
    <section className="page-content notes-page">

      {/* Search and New Note */}
      <div className="notes-toolbar">
        <div className="search-box">
          <span>⌕</span>

          <input
            type="text"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button
          className="primary-button"
          onClick={openCreate}
        >
          + &nbsp;New Note
        </button>
      </div>

      {/* Categories */}
      <div className="category-list">

        <button
          className={
            category === "All"
              ? "category active"
              : "category"
          }
          onClick={() => setCategory("All")}
        >
          All <small>{notes.length}</small>
        </button>

        {categories.map((item) => {
          const count = notes.filter(
            (note) => note.category === item
          ).length;

          return (
            <button
              key={item}
              className={
                category === item
                  ? "category active"
                  : "category"
              }
              onClick={() => setCategory(item)}
            >
              {item} <small>{count}</small>
            </button>
          );
        })}

      </div>

      {/* Note Form */}
      {showForm && (
        <NoteForm
          categories={categories}
          initialNote={editingNote}
          onSave={
            editingNote
              ? updateNote
              : createNote
          }
          onCancel={() => {
            setShowForm(false);
            setEditingNote(null);
          }}
        />
      )}

      {/* Notes */}
      <div className="notes-grid">

        {filteredNotes.length === 0 ? (
          <div className="notes-empty">

            <div className="empty-icon">
              ◇
            </div>

            <h3>No notes yet</h3>

            <p>
              {search
                ? "No notes match your search."
                : "Create your first note!"}
            </p>

          </div>
        ) : (
          filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={openEdit}
              onDelete={deleteNote}
            />
          ))
        )}

      </div>

    </section>
  );
}

export default NotesApp;