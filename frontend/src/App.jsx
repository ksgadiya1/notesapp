import { useEffect, useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import { get } from 'http'
import axios from 'axios'

function App() {
  const [notes, setnotes] = useState([])
  const [title, settitle] = useState("")
  const [content, setcontent] = useState("")

  // fetching nootes form backend
  const getNotes = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/notes')
      setnotes(res.data)
    } catch (error) {
      // res.status(500).json({message:error.message})
      console.log(error)
    }

  }

  // creating notes
  const createNotes = async () => {
    try {
      await axios.post('http://localhost:3000/api/notes', {
        title: title, content: content
      });
      settitle("");
      setcontent("");
      getNotes();

    }catch(error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getNotes()
  }, []);



return (
  <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-8">

    {/* Heading */}
    <h1 className="text-5xl font-bold mb-10">📝 Notes App</h1>

    {/* Add Notes Card */}
    <div className="bg-gray-800 p-6 rounded-2xl shadow-xl w-full max-w-xl mb-12">
      <h2 className="text-3xl font-semibold mb-4">Add Note</h2>

      <input
        className="w-full p-3 rounded-lg bg-gray-700 border border-gray-500 focus:outline-none focus:border-yellow-400 mb-4 text-lg"
        type="text"
        placeholder="Enter Title"
        value={title}
        onChange={(e) => settitle(e.target.value)}
      />

      <textarea
        className="w-full p-3 rounded-lg bg-gray-700 border border-gray-500 focus:outline-none focus:border-yellow-400 mb-4 text-lg h-32"
        placeholder="Enter Description"
        value={content}
        onChange={(e) => setcontent(e.target.value)}
      ></textarea>

      <button
        onClick={createNotes}
        className="w-full py-3 bg-yellow-500 text-gray-900 font-bold rounded-xl hover:bg-yellow-400 transition"
      >
        Add Note
      </button>
    </div>

    {/* Notes List */}
    <h2 className="text-4xl font-semibold mb-6">All Notes</h2>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
      {notes.map((note) => (
        <div
          key={note._id}
          className="bg-gray-800 p-5 rounded-xl shadow-lg border border-gray-700 hover:scale-105 transition"
        >
          <h3 className="text-2xl font-bold mb-2 text-yellow-400">{note.title}</h3>
          <p className="text-lg text-gray-300">{note.content}</p>
        </div>
      ))}
    </div>
  </div>
);}

export default App
