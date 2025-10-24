import React from "react"; // ✅ Add this
import NotesPage from "./page/NotesPage";

function App() {
  return (
    <div className="min-h-screen flex items-center text-red-500 justify-center bg-green-100">
      <NotesPage />
    </div>
  );
}

export default App;
