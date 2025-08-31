import React, { useState } from "react";
import type { Todo } from "./types";
import NoteModule from "./NoteModule";
/*this is what tells the form what to display and how */
function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
/**  state that tells you what todo is being edited */
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editNotes, setEditNotes] = useState("");

  function handleCreateSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const clean = title.trim();
    if (!clean) return;
/** adds a todo to the todo list */
    const newTodo: Todo = {
      id: Date.now(),
      title: clean,
      notes: notes.trim(),
      done: false,
    };
/** set a new todo to the top of the list */
    setTodos(function (prev) { return [newTodo, ...prev]; });
    setTitle("");
    setNotes("");
  }
/*this toggles a todo to done/undone */
  function handleToggle(id: number) {
    setTodos(function (prev) {
      return prev.map(function (t) {
        return t.id === id ? { ...t, done: !t.done } : t;
      });
    });
  }

  function handleDelete(id: number) {
    setTodos(function (prev) {
      return prev.filter(function (t) { return t.id !== id; });
    });
    if (editingId === id) {
      setEditingId(null);
      setEditTitle("");
      setEditNotes("");
    }
  }
 /*allows you to edit  */
  function handleStartEdit(id: number) {
    const t = todos.find(function (x) { return x.id === id; });
    if (!t) return;
    setEditingId(id);
    setEditTitle(t.title);
    setEditNotes(t.notes);
  }
/* resumbmits the edit todo back in to the list and saves edit  */
  function handleEditSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (editingId == null) return;

    setTodos(function (prev) {
      return prev.map(function (t) {
        return t.id === editingId ? { ...t, title: editTitle.trim(), notes: editNotes.trim() } : t;
      });
    });

    setEditingId(null);
    setEditTitle("");
    setEditNotes("");
  }
/*cancels the edit and returns the todo back to the list unedited */
  function handleCancelEdit() {
    setEditingId(null);
    setEditTitle("");
    setEditNotes("");
  }
/**these handle the create and edit inputs */
  function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setTitle(e.target.value);
  }

  function handleNotesChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setNotes(e.target.value);
  }

  function handleEditTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setEditTitle(e.target.value);
  }

  function handleEditNotesChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setEditNotes(e.target.value);
  }

  return (
    <div className="container">
      <h1>Notes / Todos</h1>

      {/** this is the form thst allows you to enter a todo and sumbit it to the list */}
      <form onSubmit={handleCreateSubmit} style={{ display: "grid", gap: 8, marginBottom: 24 }}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={handleTitleChange}
        />
        <textarea
          placeholder="Notes"
          value={notes}
          onChange={handleNotesChange}
          rows={3}
        />
        <button type="submit">Add</button>
      </form>

       {/* this is the edit form that pops up once the edit funcs called  */}
      {editingId != null && (
        <form
          onSubmit={handleEditSubmit}
          style={{ display: "grid", gap: 8, marginBottom: 24, borderTop: "1px solid #333", paddingTop: 16 }}
        >
          <strong>Edit Item</strong>
          <input type="text" value={editTitle} onChange={handleEditTitleChange} />
          <textarea rows={3} value={editNotes} onChange={handleEditNotesChange} />
          <div style={{ display: "flex", gap: 8 }}>
            <button type="submit">Save</button>
            <button type="button" onClick={handleCancelEdit}>Cancel</button>
          </div>
        </form>
      )}

      
      <div>
        {todos.length === 0 && <p>No items yet. Add one above.</p>}
        {todos.map(function (t) {
          return (
            <NoteModule
              key={t.id}
              todo={t}
              onDelete={handleDelete}
              onToggle={handleToggle}
              onEdit={handleStartEdit}
            />
          );
        })}
      </div>
    </div>
  );
}

export default App;
