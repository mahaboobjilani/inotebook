import { useContext, useState } from "react";
import NoteContext from "../context/NoteContext";
const Addnote = () => {
    const context = useContext(NoteContext);
    const { addNote } = context;
    const [note, setNote] = useState({ title: "", description: "", tag: "" });
    const handleAdd = (e) => {
        e.preventDefault();
        addNote(note.title, note.description, note.tag);
        setNote({ title: "", description: "", tag: "" });

    }
    const onChange = (e) => {
        setNote({ ...note, [e.target.name]: e.target.value });
    }
    return (
        <>
            <h1 className="card-h">Add Note</h1>
            <div className="containers">
                <form action="/" >
                    <label htmlFor="title">Title</label>
                    <input type="text" id="email" name="title" placeholder="Min 5 characters are needed" onChange={onChange} value={note.title} required />
                    <label htmlFor="description" >Description</label>
                    <input type="text" id="description" name="description" placeholder="Min 5 characters are needed" onChange={onChange} value={note.description} required />
                    <label htmlFor="tag">Tag</label>
                    <input type="text" id="tag" name="tag" placeholder="Min 3 characters are needed" onChange={onChange} value={note.tag} required />
                    <button type="submit" onClick={handleAdd}>AddNote</button>
                </form>
            </div>
        </>
    );
}

export default Addnote;
