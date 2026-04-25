import { useContext, useEffect, useState } from "react";
import NoteContext from "../context/NoteContext";
import "../styles/Notes.css";
import Noteitem from "./Noteitem";

function Notes() {
  const { notes, getNotes, deleteNote, editNote } = useContext(NoteContext);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentNote, setCurrentNote] = useState({ _id: "", title: "", description: "", tag: "" });

  useEffect(() => {
    getNotes();
  }, [getNotes]);

  // open modal with note data
  const handleEdit = (note) => {
    setCurrentNote(note);   // 👈 keep full note (_id included)
    setIsModalOpen(true);
  };

  // handle form input
  const handleChange = (e) => {
    setCurrentNote({ ...currentNote, [e.target.name]: e.target.value });
  };

  // save changes
  const handleSave = () => {
    // 👇 use _id to update, not create
    editNote(currentNote._id, currentNote.title, currentNote.description, currentNote.tag);
    setIsModalOpen(false);
  };

  return (
    <div>
      <h1 className="card-h">Your Notes</h1>
      <div className="three">
        {notes.map((note) => (
         <Noteitem
  key={note._id}
  note={note}
  deleteNote={deleteNote}
  editNote={handleEdit} // 👈 this opens the modal
/>
        ))}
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

export default Notes;
