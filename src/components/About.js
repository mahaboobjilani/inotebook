import { useContext } from "react";
import NoteContext from "../context/NoteContext";

function About() {
  const a=useContext(NoteContext)
  // eslint-disable-next-line 
  return (
    <div>
      <h1>Hello from {a.name}About page</h1>
      <h3>His age is {a.age} old</h3>
    </div>
  )
}
export default About
