import { Edit, Trash2, Calendar } from "lucide-react";

function NoteCard({ note, onEdit, onDelete, theme }) {
  const colors = [
    "from-rose-400 to-pink-500",
    "from-purple-400 to-indigo-500",
    "from-blue-400 to-cyan-500",
    "from-emerald-400 to-teal-500",
    "from-amber-400 to-orange-500",
  ];

  const colorIndex = parseInt(note.id) % colors.length;
  const gradient = colors[colorIndex];

  return (
    <div className="group relative bg-white dark:bg-slate-800 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
      <div className={`h-2 bg-gradient-to-r ${gradient}`}></div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white pr-4 line-clamp-2">
            {note.title}
          </h3>

          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(note)}
              className="w-9 h-9 rounded-xl flex items-center justify-center bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-all"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(note.id)}
              className="w-9 h-9 rounded-xl flex items-center justify-center bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 transition-all"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-4 mb-4">
          {note.description}
        </p>

        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
          <Calendar className="w-3.5 h-3.5" />
          {new Date(note.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </div>
      </div>
    </div>
  );
}

export default NoteCard;
