import { useContext, useEffect, useState } from "react";
import NoteContext from "../context/NoteContext";
import Noteitem from "./Noteitem";

function AllNotes() {
  const { notes, getAll, deleteNote, editNote } = useContext(NoteContext);
  const [userId, setUserId] = useState(null);

  // modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentNote, setCurrentNote] = useState({ _id: "", title: "", description: "", tag: "" });

  useEffect(() => {
    const fetchNotes = async () => {
      await getAll();

      const token = localStorage.getItem("token");
      if (token) {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUserId(payload.id);
      }
    };

    fetchNotes();
  }, [getAll]);

  const handleEdit = (note) => {
    setCurrentNote(note);
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    setCurrentNote({ ...currentNote, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    await editNote(currentNote._id, currentNote.title, currentNote.description, currentNote.tag);
    setIsModalOpen(false);
  };

  return (
    <div>
      <h2>All Users' Notes</h2>
      <div className="notes-container">
        {notes.length > 0 ? (
          notes.map((note) => (
            <Noteitem
              key={note._id}
              note={note}
              deleteNote={note.user === userId ? deleteNote : undefined}
              editNote={note.user === userId ? handleEdit : undefined}
            />
          ))
        ) : (
          <p>No notes available</p>
        )}
      </div>

      {/* Edit Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Edit Note</h2>
            <input
              type="text"
              name="title"
              value={currentNote.title}
              onChange={handleChange}
              placeholder="Title"
            />
            <textarea
              name="description"
              value={currentNote.description}
              onChange={handleChange}
              placeholder="Description"
            />
            <input
              type="text"
              name="tag"
              value={currentNote.tag}
              onChange={handleChange}
              placeholder="Tag"
            />

            <div className="modal-actions">
              <button onClick={() => setIsModalOpen(false)}>Cancel</button>
              <button onClick={handleSave}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AllNotes;
