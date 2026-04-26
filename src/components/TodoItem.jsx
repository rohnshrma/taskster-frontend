import { useState } from "react";

const TodoItem = ({ todo, onToggle, onDelete, onRename }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);

  const saveEdit = async () => {
    const trimmed = draft.trim();
    if (!trimmed || trimmed === todo.title) {
      setDraft(todo.title);
      setIsEditing(false);
      return;
    }

    await onRename(todo._id, trimmed);
    setIsEditing(false);
  };

  return (
    <li className="todo-item">
      <label className="todo-main">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo)}
        />
        {isEditing ? (
          <input
            className="edit-input"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onBlur={saveEdit}
            onKeyDown={(event) => {
              if (event.key === "Enter") saveEdit();
              if (event.key === "Escape") {
                setDraft(todo.title);
                setIsEditing(false);
              }
            }}
            autoFocus
            maxLength={120}
          />
        ) : (
          <span className={todo.completed ? "completed" : ""}>{todo.title}</span>
        )}
      </label>

      <div className="todo-actions">
        {!isEditing && (
          <button className="ghost" type="button" onClick={() => setIsEditing(true)}>
            Edit
          </button>
        )}
        <button className="danger" type="button" onClick={() => onDelete(todo._id)}>
          Delete
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
