import '../styles/Noteitem.css';

function Noteitem({ note, deleteNote, editNote }) {
  const handleDelete = () => {
    if (deleteNote) deleteNote(note._id);
  };

  const handleEdit = () => {
    if (editNote) editNote(note);  }

  return (
    <div className="cards-row">
      <div className="card-head">
        <h3 className="title">{note.title}</h3>
        <p className="description">{note.description}</p>
        <h4 className="tag">{note.tag}</h4>

        {deleteNote && (
          <i
            className="fa-solid fa-trash"
            onClick={handleDelete}
            style={{ cursor: "pointer" }}
          ></i>
        )}
        {editNote && (
          <i
            className="fa-solid fa-pen-to-square"
            onClick={handleEdit}
            style={{ cursor: "pointer" }}
          ></i>
        )}
      </div>
    </div>
  );
}


export default Noteitem;
