import { useState } from "react";
import userContext from "./NoteContext";

const NoteState = (props) => {
  const host = "http://localhost:8000";
  const [notes, setNotes] = useState([]);


//get all users notes

const getAll = async () => {
   
    try {
      const response = await fetch(`${host}/notes/allusers`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

     

      const json = await response.json();
      setNotes(json);
      return json;
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };

  // GET  NOTES
  const getNotes = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const response = await fetch(`${host}/notes`, {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        console.error("Failed to fetch notes:", response.statusText);
        return;
      }

      const json = await response.json();
    
      setNotes(json);
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };

  // ADD NOTE
  const addNote = async (title, description, tag) => {
    const token = localStorage.getItem("token");
    if (!token) return;
    
    try {
      const response = await fetch(`${host}/notes`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, description, tag }),
      });

      const note = await response.json();
      console.log("Added note:", note);
      setNotes(notes.concat(note));
    } catch (error) {
      console.error("Error adding note:", error);
    }
  };

  // DELETE NOTE
  const deleteNote = async (id) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const response = await fetch(`${host}/notes/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        console.error("Failed to delete note:", response.statusText);
        return;
      }

      // console.log("Deleted note:", await response.json());
      setNotes(notes.filter((note) => note._id !== id));
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  // EDIT NOTE
  const editNote = async (id, title, description, tag) => {
    const token = localStorage.getItem("token");
    if (!token) return;
    try {
      const response = await fetch(`${host}/notes/${id}`, {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, description, tag }),
      });

      if (!response.ok) {
        console.error("Failed to edit note:", response.statusText);
        return;
      }

      // const updatedNote = await response.json();
      //  console.log("Edited note:", updatedNote);

      // Update state locally
      // setNotes(
      //   notes.map((note) =>
      //     note._id === id ? { ...note, title, description, tag } : note
      //   )
      // );

      const notebooks = await getAll();
      console.log(notebooks.map((note)=>(note)))
      setNotes(notes);
    } catch (error) {
      console.error("Error editing note:", error);
    }
  };

  return (
    <userContext.Provider value={{ notes, getNotes, addNote, deleteNote, editNote,getAll }}>
      {props.children}
    </userContext.Provider>
  );
};

export default NoteState;
