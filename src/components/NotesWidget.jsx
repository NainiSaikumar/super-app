import { useEffect, useState } from "react";

function NotesWidget() {
  const [notes, setNotes] = useState("");

  // Load saved notes
  useEffect(() => {
    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) {
      setNotes(savedNotes);
    }
  }, []);

  // Save automatically
  useEffect(() => {
    localStorage.setItem("notes", notes);
  }, [notes]);

  return (
    <div className="card">
      <h2>My Notes</h2>

      <textarea
        rows="10"
        placeholder="Write your notes here..."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />
    </div>
  );
}

export default NotesWidget;