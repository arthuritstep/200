import { useState } from "react";
import NoteForm from "./components/NoteForm";
import { useLocalStorage } from "./hooks/useLocalStorage";

type Note = {
  id: number;
  text: string;
};

export default function App() {
  const [notes, setNotes] = useLocalStorage<Note[]>("notes", []);
  const [editingId, setEditingId] = useState<number | null>(null);

  function createNote(text: string) {
    setNotes([{ id: Date.now(), text }, ...notes]);
  }

  function updateNote(id: number, text: string) {
    setNotes(notes.map((note) => (note.id === id ? { ...note, text } : note)));
    setEditingId(null);
  }

  function deleteNote(id: number) {
    setNotes(notes.filter((note) => note.id !== id));
  }

  return (
    <div className="container">
      <h1>Заметки</h1>
      <div className="card">
        <NoteForm buttonText="Добавить" onSave={createNote} />
      </div>
      {notes.length === 0 && <p>Заметок пока нет.</p>}
      {notes.map((note) => (
        <div key={note.id} className="card">
          {editingId === note.id ? (
            <NoteForm
              initialText={note.text}
              buttonText="Сохранить"
              onSave={(text) => updateNote(note.id, text)}
              onCancel={() => setEditingId(null)}
            />
          ) : (
            <>
              <p className="note">{note.text}</p>
              <button onClick={() => setEditingId(note.id)}>Изменить</button>{" "}
              <button onClick={() => deleteNote(note.id)}>Удалить</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
