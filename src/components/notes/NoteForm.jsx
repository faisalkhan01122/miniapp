import React, { useState } from "react";
import { X } from "lucide-react";

function NoteForm({ note, onSubmit, onClose }) {
  const [title, setTitle] = useState(note?.title || "");
  const [description, setDescription] = useState(note?.description || "");

  const handleSubmit = () => {
    if (title.trim() === "" || description.trim() === "") return;
    onSubmit({ title, description });
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-lg p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {note ? "Edit Note" : "New Note"}
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            {note ? "Update your note details" : "Capture your thoughts"}
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <input
              type="text"
              placeholder="Note title..."
              className="w-full px-5 py-4 text-lg rounded-2xl bg-gray-50 dark:bg-slate-800 border-2 border-transparent text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-purple-500 focus:bg-white dark:focus:bg-slate-800 transition-all outline-none"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <textarea
              rows="6"
              placeholder="What's on your mind?"
              className="w-full px-5 py-4 text-lg rounded-2xl bg-gray-50 dark:bg-slate-800 border-2 border-transparent text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-purple-500 focus:bg-white dark:focus:bg-slate-800 transition-all outline-none resize-none"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={!title.trim() || !description.trim()}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-2xl transition-all shadow-lg hover:shadow-xl"
          >
            {note ? "Update Note" : "Create Note"}
          </button>
        </div>
      </div>
    </div>
  );
}
export default NoteForm;
