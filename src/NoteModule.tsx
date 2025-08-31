/*my NoteModule file is what shows you your task to do and allow you to delete edit or toggle. */
import type { Todo } from "./types";
/*this gives the todo its id and how to use them */
interface NoteModuleProps {
  todo: Todo;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
  onEdit: (id: number) => void;
}
/*these funcs connect to the parent  funcs */
function NoteModule(props: NoteModuleProps) {
  function handleDelete() {
    props.onDelete(props.todo.id);
  }

  function handleToggle() {
    props.onToggle(props.todo.id);
  }

  function handleEdit() {
    props.onEdit(props.todo.id);
  }

  var cardClass = props.todo.done ? "card done" : "card";
 /*adds css classes to the cards if marked as done */
  return (
    <div className={cardClass}>
      <h3>{props.todo.title}</h3>
      {props.todo.notes && <p>{props.todo.notes}</p>}

      <div>
      <button className="btn-done" onClick={handleToggle}>
      {props.todo.done ? "Undo" : "Done"}
      </button>
      <button className="btn-edit" onClick={handleEdit}>Edit</button>
      <button className="btn-delete" onClick={handleDelete}>Delete</button>

      </div>
    </div>
  );
}

export default NoteModule;
