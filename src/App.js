import { useState, useEffect } from "react";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);

  const API = 'https://ai-notes-app-1-yu5a.onrender.com';

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await fetch(`${API}/api/notes`);
        const data = await res.json();
        setNotes(data);
      } catch (err) {
        console.error('Fetch notes error:', err);
      }
    };
    fetchNotes();
  }, []);

  const addNote = async () => {
    try {
      const res = await fetch(`${API}/api/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content })
      });
      const newNote = await res.json();
      setNotes([...notes, newNote]);
      setTitle('');
      setContent('');
    } catch (err) {
      console.error('Add note error:', err);
    }
  };

  const deleteNote = async (id) => {
    try {
      await fetch(`${API}/api/notes/${id}`, { method: 'DELETE' });
      setNotes(notes.filter(note => note._id !== id));
    } catch (err) {
      console.error('Delete note error:', err);
    }
  };

  const summarize = async () => {
    if (!content) return;
    setLoading(true);
    try {
      const res = await fetch(`${API}/api/notes/summarize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content })
      });
      const data = await res.json();
      setSummary(data.summary);
    } catch (err) {
      console.error('Summarize error:', err);
      setSummary('Error while generating summary');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
      <h1>📝 AI Notes App</h1>
      <input placeholder="Title" value={title}
        onChange={e => setTitle(e.target.value)}
        style={{ width: '100%', marginBottom: '10px', padding: '8px' }} />
      <textarea placeholder="Write your note..."
        value={content} onChange={e => setContent(e.target.value)}
        style={{ width: '100%', height: '100px', padding: '8px' }} />
      <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
        <button onClick={addNote} style={{ padding: '10px 20px' }}>Add Note</button>
        <button onClick={summarize} style={{ padding: '10px 20px', background: '#4CAF50', color: 'white', border: 'none' }}>
          ✨ AI Summary
        </button>
      </div>
      {loading && <p>⏳ AI soch rahi hai...</p>}
      {summary && (
        <div style={{ background: '#f0f8ff', padding: '10px', marginTop: '10px', borderRadius: '8px' }}>
          <strong>AI Summary:</strong>
          <p>{summary}</p>
        </div>
      )}
      <hr />
      {notes.map(note => (
        <div key={note._id} style={{ border: '1px solid #ccc', padding: '10px', marginTop: '10px', borderRadius: '8px' }}>
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <button onClick={() => deleteNote(note._id)} style={{ background: 'red', color: 'white', border: 'none', padding: '5px 10px' }}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;