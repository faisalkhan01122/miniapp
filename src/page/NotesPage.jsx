import React, { useState } from "react";
import { Plus, Search, Sparkles } from "lucide-react";
import ThemeToggle from "../components/notes/ThemeToggle";
import NoteCard from "../components/notes/NoteCard";
import NoteForm from "../components/notes/NoteForm";

export default function NotesApp() {
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [theme, setTheme] = useState("light");

  const handleAddNote = (noteData) => {
    const newNote = {
      id: Date.now().toString(),
      ...noteData,
      createdAt: new Date().toISOString(),
    };
    setNotes([newNote, ...notes]);
    setShowForm(false);
  };

  const handleEditNote = (noteData) => {
    setNotes(
      notes.map((note) =>
        note.id === editingNote.id
          ? { ...note, ...noteData, updatedAt: new Date().toISOString() }
          : note
      )
    );
    setShowForm(false);
    setEditingNote(null);
  };

  const handleDeleteNote = (id) => {
    if (window.confirm("Delete this note?")) {
      setNotes(notes.filter((note) => note.id !== id));
    }
  };

  const openEditForm = (note) => {
    setEditingNote(note);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingNote(null);
  };

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <div
      className={` transition-all duration-300 ${
        theme === "dark"
          ? "bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"
          : "bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10">
          <div>
            <h1
              className={`text-4xl font-black mb-2 ${
                theme === "dark"
                  ? "text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400"
                  : "text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600"
              }`}
            >
              MiniApp Notes
            </h1>
            <p
              className={`text-lg ${
                theme === "dark" ? "text-gray-300" : "text-gray-600"
              }`}
            >
              Your digital notebook
            </p>
          </div>

          <div className="flex items-center gap-4">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />

            <button
              onClick={() => {
                setEditingNote(null);
                setShowForm(true);
              }}
              className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-3.5 rounded-2xl shadow-lg hover:shadow-xl transition-all font-semibold"
            >
              <Plus className="w-5 h-5" />
              New Note
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-10">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`pl-14 pr-6 h-16 w-full rounded-2xl text-lg border-2 border-transparent focus:border-purple-500 transition-all outline-none shadow-md ${
                theme === "dark"
                  ? "bg-slate-800 text-white placeholder-gray-400"
                  : "bg-white text-gray-900 placeholder-gray-400"
              }`}
            />
          </div>
        </div>

        {/* Notes Grid */}
        {filteredNotes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={openEditForm}
                onDelete={handleDeleteNote}
                theme={theme}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div
              className={`w-32 h-32 mx-auto mb-6 rounded-3xl flex items-center justify-center ${
                theme === "dark"
                  ? "bg-gradient-to-br from-purple-900/50 to-blue-900/50"
                  : "bg-gradient-to-br from-purple-100 to-blue-100"
              }`}
            >
              <Sparkles
                className={`w-16 h-16 ${
                  theme === "dark" ? "text-purple-400" : "text-purple-500"
                }`}
              />
            </div>
            <h3
              className={`text-3xl font-bold mb-3 ${
                theme === "dark" ? "text-white" : "text-gray-800"
              }`}
            >
              {searchQuery ? "No notes found" : "No notes yet"}
            </h3>
            <p
              className={`text-lg mb-8 ${
                theme === "dark" ? "text-gray-400" : "text-gray-600"
              }`}
            >
              {searchQuery
                ? "Try a different search term"
                : "Create your first note to get started"}
            </p>
            {!searchQuery && (
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-2xl hover:shadow-lg transition-all font-semibold"
              >
                <Plus className="w-5 h-5" />
                Create Note
              </button>
            )}
          </div>
        )}
      </div>

      {/* Note Form Modal */}
      {showForm && (
        <NoteForm
          note={editingNote}
          onSubmit={editingNote ? handleEditNote : handleAddNote}
          onClose={closeForm}
        />
      )}
    </div>
  );
}
