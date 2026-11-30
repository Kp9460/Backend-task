import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [notes, setNotes] = useState([]);

  console.log("Hello Integration");

  function fetchNotes() {
    axios.get("http://localhost:3000/api/notes")
    .then((res) => {
      setNotes(res.data.notes);
    });
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  function handleSubmit(e){
    e.preventDefault()

    const {title, description} = e.target.elements

    console.log(title.value,description.value);

    axios.post("http://localhost:3000/api/notes",{
      title:title.value,
      description:description.value
    })
    .then(res=>{
      console.log(res.data);
      fetchNotes()
    })
  }

  function handleDeleteNote(noteId){
    axios.delete("http://localhost:3000/api/notes/"+noteId)
    .then(res=> {
      console.log(res.data);
      fetchNotes()
    })
  }

  function handleUpdateNote(noteId){
    const note = notes.find((n) => n._id === noteId);

    const title = window.prompt("Enter new title", notes.title)
    const description = window.prompt("Enter new description", notes.description)

    if(title === null || description === null) return;

    axios.patch("http://localhost:3000/api/notes/"+noteId , 
      {
        title,
        description
      })
    .then(res=>{
      console.log(res.data);
      fetchNotes()
    })
    .catch((err)=> console.error(err));
  }

  return (
    <>
      <form className="note-create-form" onSubmit={handleSubmit}>
        <input name="title" type="text" placeholder="Enter title" />
        <input name="description" type="text" placeholder="Enter description" />
        <button>Create Note</button>
      </form>

      <div className="notes">
        {notes.map((note, idx) => {
          return (
            <div key={idx} className="note">
              <h1>{note.title}</h1>
              <p>{note.description}</p>
              <button onClick={()=> {handleDeleteNote(note._id)}}>Delete</button>
              <button onClick={()=> {handleUpdateNote(note._id)}}>update</button>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default App;
